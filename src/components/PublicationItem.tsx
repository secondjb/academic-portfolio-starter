import { useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Code2, Video } from 'lucide-react';
import type { BibtexEntry } from '../types/content';

interface PublicationItemProps {
  entry: BibtexEntry;
  ownerNameVariants: string[];
}

function normalizeName(name: string): string {
  return name.toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();
}

function isOwnerName(author: string, variants: string[]): boolean {
  const target = normalizeName(author);
  return variants.some((v) => normalizeName(v) === target);
}

export function PublicationItem({
  entry,
  ownerNameVariants,
}: PublicationItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(entry.raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = entry.raw;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const doiUrl = entry.doi
    ? entry.doi.startsWith('http')
      ? entry.doi
      : `https://doi.org/${entry.doi}`
    : entry.url;

  return (
    <article
      className="rounded-lg border p-4 shadow-xs"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div
          className="flex flex-wrap items-center gap-2 text-xs font-medium"
          style={{ color: 'var(--muted)' }}
        >
          <span
            className="rounded border px-2 py-0.5 uppercase tracking-wide"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            {entry.entryType}
          </span>
          <span>{entry.year}</span>
          {entry.selected && (
            <span
              className="rounded px-2 py-0.5 font-medium"
              style={{
                backgroundColor: 'var(--badge-selected-bg)',
                color: 'var(--badge-selected-text)',
              }}
            >
              Selected
            </span>
          )}
          {entry.note && (
            <span
              className="rounded px-2 py-0.5 font-medium"
              style={{
                backgroundColor: 'var(--badge-note-bg)',
                color: 'var(--badge-note-text)',
              }}
            >
              {entry.note}
            </span>
          )}
        </div>
      </div>

      <h3 className="mt-2 text-base font-semibold" style={{ color: 'var(--text)' }}>
        {entry.title}
      </h3>

      {entry.authors.length > 0 && (
        <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
          {entry.authors.map((author, idx) => {
            const isOwner = isOwnerName(author, ownerNameVariants);
            return (
              <span key={`${entry.key}-author-${idx}`}>
                {idx > 0 && ', '}
                {isOwner ? (
                  <strong
                    className="font-semibold underline underline-offset-2"
                    style={{ color: 'var(--text)' }}
                  >
                    {author}
                  </strong>
                ) : (
                  author
                )}
              </span>
            );
          })}
        </p>
      )}

      <p className="mt-1 text-sm italic" style={{ color: 'var(--muted)' }}>
        {entry.venue}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {entry.pdf && (
          <a
            href={entry.pdf}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-80"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <FileText className="h-3.5 w-3.5" />
            PDF
          </a>
        )}
        {doiUrl && (
          <a
            href={doiUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-80"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            DOI / Link
          </a>
        )}
        {entry.code && (
          <a
            href={entry.code}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-80"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <Code2 className="h-3.5 w-3.5" />
            Code
          </a>
        )}
        {entry.video && (
          <a
            href={entry.video}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-80"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <Video className="h-3.5 w-3.5" />
            Video
          </a>
        )}
        <button
          type="button"
          onClick={handleCopyBibtex}
          className="inline-flex cursor-pointer items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-80"
          style={{
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          {copied ? (
            <>
              <Check
                className="h-3.5 w-3.5"
                style={{ color: 'var(--badge-success-text)' }}
              />
              Copied BibTeX
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy BibTeX
            </>
          )}
        </button>
      </div>
    </article>
  );
}
