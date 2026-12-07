import { type CSSProperties, useMemo, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ExternalLink, FileDown, FileText, Mail } from 'lucide-react';
import profile from './content/profile.yaml';
import projectsData from './content/projects.yaml';
import timelineData from './content/timeline.yaml';
import newsData from './content/news.yaml';
import publications from './content/publications.bib';
import theme from './content/theme.yaml';
import { MediaEmbed } from './components/MediaEmbed';
import { PublicationItem } from './components/PublicationItem';
import type { TabId } from './types/content';

const CURRENT_YEAR = new Date().getFullYear();

const TAB_LABELS: Record<TabId, string> = {
  about: 'About',
  projects: 'Projects',
  publications: 'Publications',
  timeline: 'Timeline',
  news: 'News',
  cv: 'CV',
  funFacts: 'Fun Facts',
};

export function App() {
  const enabledTabs = useMemo(
    () =>
      (Object.keys(TAB_LABELS) as TabId[]).filter((tab) => profile.tabs[tab]),
    []
  );

  const [activeTab, setActiveTab] = useState<TabId>(enabledTabs[0] ?? 'about');
  const [pubFilter, setPubFilter] = useState<'all' | 'selected'>('all');

  const sortedPublications = useMemo(() => {
    const sorted = [...publications].sort((a, b) => b.year - a.year);
    if (pubFilter === 'selected') {
      return sorted.filter((pub) => pub.selected);
    }
    return sorted;
  }, [pubFilter]);

  const experienceEntries = useMemo(
    () =>
      timelineData.entries.filter(
        (e) => e.category === 'research' || e.category === 'industry'
      ),
    []
  );

  const educationEntries = useMemo(
    () => timelineData.entries.filter((e) => e.category === 'education'),
    []
  );

  const awardEntries = useMemo(
    () => timelineData.entries.filter((e) => e.category === 'award'),
    []
  );

  const cvPublications = useMemo(() => {
    const sorted = [...publications].sort((a, b) => b.year - a.year);
    const selected = sorted.filter((p) => p.selected);
    return selected.length > 0 ? selected : sorted;
  }, []);

  const themeVars = {
    '--bg': theme.background,
    '--surface': theme.surface,
    '--text': theme.text,
    '--muted': theme.mutedText,
    '--border': theme.border,
    '--accent': theme.accent,
    '--accent-text': theme.accentText,
  } as CSSProperties;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen"
        style={{
          ...themeVars,
          backgroundColor: 'var(--bg)',
          color: 'var(--text)',
        }}
      >
        {/* Header */}
        <header
          className="border-b"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {profile.name}
                </h1>
                <p className="mt-1 text-base font-medium" style={{ color: 'var(--muted)' }}>
                  {profile.role}
                </p>
                <p className="text-sm" style={{ color: 'var(--muted)' }}>
                  {profile.affiliation}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {profile.tabs.cv ? (
                  <button
                    type="button"
                    onClick={() => setActiveTab('cv')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    <FileText className="h-4 w-4" />
                    View CV
                  </button>
                ) : (
                  profile.cvPath && (
                    <a
                      href={profile.cvPath}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-text)',
                      }}
                    >
                      <FileDown className="h-4 w-4" />
                      CV (PDF)
                    </a>
                  )
                )}
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium transition-opacity hover:opacity-80"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                )}
              </div>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {profile.tagline}
            </p>

            {/* External Profile Links */}
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              {profile.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-80"
                  style={{ color: 'var(--muted)' }}
                >
                  {link.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>

            {/* Navigation Tabs */}
            <nav
              aria-label="Primary sections"
              className="mt-6 flex flex-wrap gap-1 border-t pt-4"
              style={{ borderColor: 'var(--border)' }}
            >
              {enabledTabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className="cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-opacity hover:opacity-85"
                    style={
                      isActive
                        ? {
                            backgroundColor: 'var(--accent)',
                            color: 'var(--accent-text)',
                          }
                        : {
                            color: 'var(--muted)',
                          }
                    }
                  >
                    {TAB_LABELS[tab]}
                  </button>
                );
              })}
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            {activeTab === 'about' && (
              <section className="space-y-6">
                <div
                  className="space-y-3 rounded-lg border p-6"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <h2 className="text-lg font-semibold">About</h2>
                  {profile.bio.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm leading-relaxed sm:text-base"
                      style={{ color: 'var(--muted)' }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {profile.researchInterests.length > 0 && (
                  <div
                    className="rounded-lg border p-6"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <h3
                      className="text-sm font-semibold uppercase tracking-wide"
                      style={{ color: 'var(--muted)' }}
                    >
                      Focus Areas
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {profile.researchInterests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-full border px-3 py-1 text-xs font-medium"
                          style={{
                            backgroundColor: 'var(--bg)',
                            borderColor: 'var(--border)',
                          }}
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {activeTab === 'projects' && (
              <section className="space-y-6">
                <h2 className="text-lg font-semibold">Projects</h2>
                <div className="grid gap-6 md:grid-cols-2">
                  {projectsData.projects.map((project) => (
                    <article
                      key={project.id}
                      className="flex flex-col justify-between rounded-lg border p-5 shadow-xs"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <div>
                        {project.media && (
                          <MediaEmbed media={project.media} className="mb-4" />
                        )}
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-base font-semibold">
                            {project.title}
                          </h3>
                          {project.year && (
                            <span
                              className="shrink-0 text-xs"
                              style={{ color: 'var(--muted)' }}
                            >
                              {project.year}
                            </span>
                          )}
                        </div>
                        {project.subtitle && (
                          <p
                            className="mt-0.5 text-xs font-medium"
                            style={{ color: 'var(--muted)' }}
                          >
                            {project.subtitle}
                          </p>
                        )}
                        <p
                          className="mt-2 text-sm leading-relaxed"
                          style={{ color: 'var(--muted)' }}
                        >
                          {project.summary}
                        </p>
                        {project.impact && (
                          <p
                            className="mt-2 rounded border px-2.5 py-1.5 text-xs font-medium"
                            style={{
                              backgroundColor: 'var(--bg)',
                              borderColor: 'var(--border)',
                            }}
                          >
                            Impact: {project.impact}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 space-y-3">
                        {project.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded border px-2 py-0.5 text-xs"
                                style={{
                                  backgroundColor: 'var(--bg)',
                                  borderColor: 'var(--border)',
                                  color: 'var(--muted)',
                                }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        {project.links && project.links.length > 0 && (
                          <div
                            className="flex flex-wrap gap-3 border-t pt-3 text-xs font-medium"
                            style={{ borderColor: 'var(--border)' }}
                          >
                            {project.links.map((link) => (
                              <a
                                key={link.label}
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 hover:underline"
                              >
                                {link.label}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'publications' && (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold">Publications</h2>
                  <div
                    className="flex gap-1 rounded-md border p-1 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setPubFilter('all')}
                      className="cursor-pointer rounded px-2.5 py-1"
                      style={
                        pubFilter === 'all'
                          ? {
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-text)',
                            }
                          : { color: 'var(--muted)' }
                      }
                    >
                      All ({publications.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPubFilter('selected')}
                      className="cursor-pointer rounded px-2.5 py-1"
                      style={
                        pubFilter === 'selected'
                          ? {
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-text)',
                            }
                          : { color: 'var(--muted)' }
                      }
                    >
                      Selected (
                      {publications.filter((p) => p.selected).length})
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {sortedPublications.map((entry) => (
                    <PublicationItem
                      key={entry.key}
                      entry={entry}
                      ownerNameVariants={profile.authorNameVariants ?? [profile.name]}
                    />
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'timeline' && (
              <section className="space-y-4">
                <h2 className="text-lg font-semibold">
                  Education &amp; Experience
                </h2>
                <div className="space-y-3">
                  {timelineData.entries.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-lg border p-4"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-semibold">
                          {item.title}
                        </h3>
                        <span
                          className="text-xs font-medium"
                          style={{ color: 'var(--muted)' }}
                        >
                          {item.dateRange}
                        </span>
                      </div>
                      <p className="text-sm" style={{ color: 'var(--muted)' }}>
                        {item.organization}
                        {item.location ? ` · ${item.location}` : ''}
                      </p>
                      {item.description && (
                        <p
                          className="mt-2 text-sm"
                          style={{ color: 'var(--muted)' }}
                        >
                          {item.description}
                        </p>
                      )}
                      {item.highlights && item.highlights.length > 0 && (
                        <ul
                          className="mt-2 list-disc space-y-1 pl-5 text-xs"
                          style={{ color: 'var(--muted)' }}
                        >
                          {item.highlights.map((hl, i) => (
                            <li key={i}>{hl}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'news' && (
              <section className="space-y-4">
                <h2 className="text-lg font-semibold">News</h2>
                <div className="space-y-3">
                  {newsData.items.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-lg border p-4"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <span
                        className="font-mono text-xs"
                        style={{ color: 'var(--muted)' }}
                      >
                        {item.date}
                      </span>
                      <h3 className="mt-1 text-base font-semibold">
                        {item.link ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:underline"
                          >
                            {item.title}
                          </a>
                        ) : (
                          item.title
                        )}
                      </h3>
                      {item.summary && (
                        <p
                          className="mt-1 text-sm"
                          style={{ color: 'var(--muted)' }}
                        >
                          {item.summary}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {activeTab === 'cv' && (
              <section className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold">Curriculum Vitae</h2>
                    <p className="text-sm" style={{ color: 'var(--muted)' }}>
                      {profile.name} · {profile.role}
                    </p>
                  </div>
                  {profile.cvPath && (
                    <a
                      href={profile.cvPath}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-text)',
                      }}
                    >
                      <FileDown className="h-4 w-4" />
                      Download PDF
                    </a>
                  )}
                </div>

                {/* Experience */}
                {experienceEntries.length > 0 && (
                  <div
                    className="rounded-lg border p-6"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <h3
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--muted)' }}
                    >
                      Experience
                    </h3>
                    <div className="mt-4 space-y-5">
                      {experienceEntries.map((item) => (
                        <div
                          key={item.id}
                          className="border-l-2 pl-4"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-base font-semibold">
                              {item.title}
                            </h4>
                            <span
                              className="text-xs font-medium"
                              style={{ color: 'var(--muted)' }}
                            >
                              {item.dateRange}
                            </span>
                          </div>
                          <p
                            className="text-sm font-medium"
                            style={{ color: 'var(--muted)' }}
                          >
                            {item.organization}
                            {item.location ? ` · ${item.location}` : ''}
                          </p>
                          {item.description && (
                            <p
                              className="mt-1.5 text-sm leading-relaxed"
                              style={{ color: 'var(--muted)' }}
                            >
                              {item.description}
                            </p>
                          )}
                          {item.highlights && item.highlights.length > 0 && (
                            <ul
                              className="mt-2 list-disc space-y-1 pl-5 text-xs"
                              style={{ color: 'var(--muted)' }}
                            >
                              {item.highlights.map((hl, i) => (
                                <li key={i}>{hl}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {educationEntries.length > 0 && (
                  <div
                    className="rounded-lg border p-6"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <h3
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--muted)' }}
                    >
                      Education
                    </h3>
                    <div className="mt-4 space-y-5">
                      {educationEntries.map((item) => (
                        <div
                          key={item.id}
                          className="border-l-2 pl-4"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-base font-semibold">
                              {item.title}
                            </h4>
                            <span
                              className="text-xs font-medium"
                              style={{ color: 'var(--muted)' }}
                            >
                              {item.dateRange}
                            </span>
                          </div>
                          <p
                            className="text-sm font-medium"
                            style={{ color: 'var(--muted)' }}
                          >
                            {item.organization}
                            {item.location ? ` · ${item.location}` : ''}
                          </p>
                          {item.description && (
                            <p
                              className="mt-1.5 text-sm"
                              style={{ color: 'var(--muted)' }}
                            >
                              {item.description}
                            </p>
                          )}
                          {item.highlights && item.highlights.length > 0 && (
                            <ul
                              className="mt-2 list-disc space-y-1 pl-5 text-xs"
                              style={{ color: 'var(--muted)' }}
                            >
                              {item.highlights.map((hl, i) => (
                                <li key={i}>{hl}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Selected Publications */}
                {cvPublications.length > 0 && (
                  <div
                    className="rounded-lg border p-6"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className="text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--muted)' }}
                      >
                        Selected Publications
                      </h3>
                      {profile.tabs.publications && (
                        <button
                          type="button"
                          onClick={() => setActiveTab('publications')}
                          className="cursor-pointer text-xs font-medium underline underline-offset-4 hover:opacity-80"
                          style={{ color: 'var(--muted)' }}
                        >
                          View all ({publications.length})
                        </button>
                      )}
                    </div>
                    <ul className="mt-4 space-y-3">
                      {cvPublications.map((pub) => (
                        <li key={pub.key} className="text-sm">
                          <span className="font-medium">{pub.title}</span>
                          <div
                            className="text-xs"
                            style={{ color: 'var(--muted)' }}
                          >
                            {pub.authors.join(', ')} ·{' '}
                            <span className="italic">{pub.venue}</span> (
                            {pub.year})
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Focus Areas & Awards */}
                {(profile.researchInterests.length > 0 ||
                  awardEntries.length > 0) && (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {profile.researchInterests.length > 0 && (
                      <div
                        className="rounded-lg border p-6"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <h3
                          className="text-xs font-semibold uppercase tracking-wider"
                          style={{ color: 'var(--muted)' }}
                        >
                          Skills &amp; Focus Areas
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {profile.researchInterests.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border px-3 py-1 text-xs font-medium"
                              style={{
                                backgroundColor: 'var(--bg)',
                                borderColor: 'var(--border)',
                              }}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {awardEntries.length > 0 && (
                      <div
                        className="rounded-lg border p-6"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <h3
                          className="text-xs font-semibold uppercase tracking-wider"
                          style={{ color: 'var(--muted)' }}
                        >
                          Awards &amp; Honors
                        </h3>
                        <ul
                          className="mt-3 space-y-2 text-sm"
                          style={{ color: 'var(--muted)' }}
                        >
                          {awardEntries.map((award) => (
                            <li key={award.id}>
                              <span
                                className="font-medium"
                                style={{ color: 'var(--text)' }}
                              >
                                {award.title}
                              </span>{' '}
                              · {award.organization} ({award.dateRange})
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}

            {activeTab === 'funFacts' && (
              <section className="space-y-4">
                <h2 className="text-lg font-semibold">Fun Facts</h2>
                <ul
                  className="list-disc space-y-2 rounded-lg border p-6 pl-10 text-sm"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    color: 'var(--muted)',
                  }}
                >
                  {(profile.funFacts ?? []).map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </section>
            )}
          </motion.div>
        </main>

        <footer
          className="mx-auto max-w-4xl border-t px-4 py-6 text-xs sm:px-6"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          © {CURRENT_YEAR} {profile.name}
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
