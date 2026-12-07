export type TabId =
  | 'about'
  | 'projects'
  | 'publications'
  | 'timeline'
  | 'news'
  | 'cv'
  | 'funFacts';

export type ThemeMode = 'light' | 'dark';

export interface ThemePalette {
  /** Page background color (hex, e.g. "#f8fafc") */
  background: string;
  /** Card and header surface color (hex, e.g. "#ffffff") */
  surface: string;
  /** Primary text color (hex, e.g. "#0f172a") */
  text: string;
  /** Secondary / muted text color (hex, e.g. "#475569") */
  mutedText: string;
  /** Subtle border color (hex, e.g. "#e2e8f0") */
  border: string;
  /** Primary accent color for active tabs, buttons, and highlights */
  accent: string;
  /** Text color placed on top of the accent color */
  accentText: string;
}

export interface ThemeConfig {
  /** Default mode on first visit: "system" | "light" | "dark" */
  defaultMode: 'system' | ThemeMode;
  light: ThemePalette;
  dark: ThemePalette;
}

export interface ProfileLink {
  label: string;
  url: string;
  icon?: string;
}

export interface ProfileData {
  /** Browser tab title (defaults to "<name> — <role>" if omitted) */
  siteTitle?: string;
  /** Path to browser tab icon / logo in public/, e.g. "/favicon.svg" */
  favicon?: string;
  /** Full display name, e.g. "Jordan Taylor" */
  name: string;
  /** Variations of your name to auto-bold in publication author lists */
  authorNameVariants: string[];
  /** Current role / title, e.g. "Researcher & Systems Engineer" */
  role: string;
  /** Institution / Organization */
  affiliation: string;
  /** Short 1-2 sentence tagline for quick scanning */
  tagline: string;
  /** Longer bio paragraphs for the About section */
  bio: string[];
  /** Focus areas / keywords */
  researchInterests: string[];
  /** Path to CV PDF in public/, e.g. "/cv.pdf" */
  cvPath: string;
  /** Path to headshot image in public/media/ (optional) */
  avatar?: string;
  /** Email address */
  email?: string;
  /** External profile links (Google Scholar, ORCID, GitHub, LinkedIn, etc.) */
  links: ProfileLink[];
  /** Toggle visibility of navigation tabs */
  tabs: Record<TabId, boolean>;
  /** Optional fun facts / outside-the-lab items */
  funFacts?: string[];
}

export type MediaType = 'youtube' | 'video' | 'image';

export interface ProjectMedia {
  type: MediaType;
  /** YouTube URL/ID or path under public/media/ (e.g. "/media/demo.mp4") */
  src: string;
  /** Accessible alt text or caption */
  alt?: string;
  /** Optional poster image for local videos */
  poster?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  year?: string | number;
  summary: string;
  impact?: string;
  tags: string[];
  featured?: boolean;
  media?: ProjectMedia;
  links?: ProjectLink[];
}

export interface ProjectsData {
  projects: ProjectItem[];
}

export type TimelineCategory = 'education' | 'research' | 'industry' | 'award';

export interface TimelineEntry {
  id: string;
  category: TimelineCategory;
  title: string;
  organization: string;
  location?: string;
  dateRange: string;
  description?: string;
  highlights?: string[];
}

export interface TimelineData {
  entries: TimelineEntry[];
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary?: string;
  link?: string;
}

export interface NewsData {
  items: NewsItem[];
}

export interface BibtexEntry {
  key: string;
  entryType: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  doi?: string;
  url?: string;
  pdf?: string;
  code?: string;
  video?: string;
  selected?: boolean;
  note?: string;
  abstract?: string;
  tags?: string[];
  fields: Record<string, string>;
  raw: string;
}
