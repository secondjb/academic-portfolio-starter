import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { load as loadYaml } from 'js-yaml';
import { defineConfig, type Plugin } from 'vite';
import { parseBibtexFile } from './build/bibtex.ts';

function assertRecord(value: unknown, label: string, filePath: string): asserts value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`[${filePath}] Expected ${label} to be a YAML mapping/object.`);
  }
}

function assertString(value: unknown, field: string, filePath: string) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`[${filePath}] Missing or invalid required string field "${field}".`);
  }
}

function assertArray(value: unknown, field: string, filePath: string): asserts value is unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`[${filePath}] Expected "${field}" to be a YAML list.`);
  }
}

function validateContentYaml(data: unknown, filePath: string) {
  const baseName = path.basename(filePath);
  assertRecord(data, baseName, filePath);

  if (baseName === 'profile.yaml') {
    assertString(data.name, 'name', filePath);
    assertString(data.role, 'role', filePath);
    assertString(data.affiliation, 'affiliation', filePath);
    assertArray(data.bio, 'bio', filePath);
    assertArray(data.links, 'links', filePath);
    assertRecord(data.tabs, 'tabs', filePath);
  } else if (baseName === 'projects.yaml') {
    assertArray(data.projects, 'projects', filePath);
    for (const [idx, item] of data.projects.entries()) {
      assertRecord(item, `projects[${idx}]`, filePath);
      assertString(item.id, `projects[${idx}].id`, filePath);
      assertString(item.title, `projects[${idx}].title`, filePath);
      assertString(item.summary, `projects[${idx}].summary`, filePath);
    }
  } else if (baseName === 'timeline.yaml') {
    assertArray(data.entries, 'entries', filePath);
    for (const [idx, item] of data.entries.entries()) {
      assertRecord(item, `entries[${idx}]`, filePath);
      assertString(item.id, `entries[${idx}].id`, filePath);
      assertString(item.title, `entries[${idx}].title`, filePath);
      assertString(item.organization, `entries[${idx}].organization`, filePath);
      assertString(item.dateRange, `entries[${idx}].dateRange`, filePath);
    }
  } else if (baseName === 'news.yaml') {
    assertArray(data.items, 'items', filePath);
    for (const [idx, item] of data.items.entries()) {
      assertRecord(item, `items[${idx}]`, filePath);
      assertString(item.id, `items[${idx}].id`, filePath);
      assertString(item.date, `items[${idx}].date`, filePath);
      assertString(item.title, `items[${idx}].title`, filePath);
    }
  } else if (baseName === 'theme.yaml') {
    assertString(data.defaultMode, 'defaultMode', filePath);
    if (!['system', 'light', 'dark'].includes(String(data.defaultMode))) {
      throw new Error(`[${filePath}] "defaultMode" must be "system", "light", or "dark".`);
    }
    for (const mode of ['light', 'dark'] as const) {
      assertRecord(data[mode], mode, filePath);
      const palette = data[mode] as Record<string, unknown>;
      for (const field of ['background', 'surface', 'text', 'mutedText', 'border', 'accent', 'accentText']) {
        assertString(palette[field], `${mode}.${field}`, filePath);
      }
    }
  }
}

function contentYamlPlugin(): Plugin {
  return {
    name: 'content-yaml-loader',
    transform(code, id) {
      if (!id.endsWith('.yaml') && !id.endsWith('.yml')) return null;
      const parsed = loadYaml(code, { filename: id });
      validateContentYaml(parsed, id);
      return {
        code: `export default ${JSON.stringify(parsed)};`,
        map: null,
      };
    },
  };
}

function contentBibtexPlugin(): Plugin {
  return {
    name: 'content-bibtex-loader',
    transform(code, id) {
      if (!id.endsWith('.bib')) return null;
      const entries = parseBibtexFile(code, id);
      return {
        code: `export default ${JSON.stringify(entries)};`,
        map: null,
      };
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), contentYamlPlugin(), contentBibtexPlugin()],
});
