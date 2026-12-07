import { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { ProjectMedia } from '../types/content';

interface MediaEmbedProps {
  media: ProjectMedia;
  className?: string;
}

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    if (url.hostname === 'youtu.be') {
      const id = url.pathname.replace(/^\/+/, '').split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (
      url.hostname.endsWith('youtube.com') ||
      url.hostname.endsWith('youtube-nocookie.com')
    ) {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;

      const match = url.pathname.match(/\/(?:embed|shorts|v)\/([a-zA-Z0-9_-]{11})/);
      if (match) return match[1];
    }
  } catch {
    return null;
  }

  return null;
}

export function MediaEmbed({ media, className = '' }: MediaEmbedProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  if (media.type === 'youtube') {
    const videoId = extractYouTubeId(media.src);
    if (!videoId) {
      return (
        <div
          className={`flex aspect-video w-full items-center justify-center rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 ${className}`}
        >
          Invalid YouTube URL: <code className="ml-1 font-mono">{media.src}</code>
        </div>
      );
    }

    return (
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-950 ${className}`}
      >
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
          title={media.alt ?? 'YouTube video embed'}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  if (media.type === 'video') {
    const handleMouseEnter = () => {
      if (prefersReducedMotion) return;
      void videoRef.current?.play().catch(() => {});
    };

    const handleMouseLeave = () => {
      if (!videoRef.current) return;
      videoRef.current.pause();
    };

    return (
      <div
        className={`overflow-hidden rounded-lg border border-slate-200 bg-slate-950 ${className}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster}
          aria-label={media.alt ?? 'Project demonstration video'}
          controls
          muted
          loop
          playsInline
          preload="metadata"
          className="aspect-video w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-lg border border-slate-200 bg-slate-100 ${className}`}
    >
      <img
        src={media.src}
        alt={media.alt ?? 'Project visual'}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />
    </div>
  );
}
