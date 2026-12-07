/// <reference types="vite/client" />

declare module '*/profile.yaml' {
  const data: import('./types/content').ProfileData;
  export default data;
}

declare module '*/projects.yaml' {
  const data: import('./types/content').ProjectsData;
  export default data;
}

declare module '*/timeline.yaml' {
  const data: import('./types/content').TimelineData;
  export default data;
}

declare module '*/news.yaml' {
  const data: import('./types/content').NewsData;
  export default data;
}

declare module '*/theme.yaml' {
  const data: import('./types/content').ThemeConfig;
  export default data;
}

declare module '*.bib' {
  const entries: import('./types/content').BibtexEntry[];
  export default entries;
}
