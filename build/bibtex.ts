import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initSync, parse, type Entry, type Name } from '@retorquere/bibtex-parser';
import type { BibtexEntry } from '../src/types/content.ts';

let wasmInitialized = false;

function ensureWasmInitialized() {
  if (wasmInitialized) return;
  const entryPath = fileURLToPath(import.meta.resolve('@retorquere/bibtex-parser'));
  const wasmPath = path.join(path.dirname(entryPath), 'bibtex_parser_bg.wasm');
  initSync({ module: fs.readFileSync(wasmPath) });
  wasmInitialized = true;
}

function formatName(author: Name): string {
  if (author.name) return author.name;
  return [author.firstName, author.prefix, author.lastName, author.suffix]
    .filter((part): part is string => Boolean(part && part.trim()))
    .join(' ');
}

function toStringField(value: unknown): string | undefined {
  if (typeof value === 'string') return value.trim() || undefined;
  if (Array.isArray(value)) {
    const joined = value.filter((v): v is string => typeof v === 'string').join(', ').trim();
    return joined || undefined;
  }
  return undefined;
}

function mapEntry(entry: Entry, filePath?: string): BibtexEntry {
  const fields = entry.fields as Record<string, unknown>;
  const verbatim = entry.verbatim as Record<string, string>;

  const title = toStringField(verbatim.title) ?? toStringField(fields.title);
  if (!title) {
    throw new Error(`[${filePath ?? 'BibTeX'}] Entry "${entry.key}" is missing a required "title" field.`);
  }

  const yearRaw = toStringField(fields.year) ?? toStringField(verbatim.year) ?? '';
  const year = Number.parseInt(yearRaw, 10);
  if (Number.isNaN(year)) {
    throw new Error(`[${filePath ?? 'BibTeX'}] Entry "${entry.key}" is missing a valid numeric "year" field.`);
  }

  const authors = Array.isArray(fields.author)
    ? (fields.author as Name[]).map(formatName).filter(Boolean)
    : [];

  const venue =
    toStringField(fields.journal) ??
    toStringField(fields.booktitle) ??
    toStringField(fields.school) ??
    toStringField(fields.publisher) ??
    toStringField(fields.howpublished) ??
    (entry.type === 'phdthesis' ? 'Ph.D. Thesis' : undefined) ??
    'Preprint / Manuscript';

  const selectedRaw = (toStringField(fields.selected) ?? '').toLowerCase();
  const selected = selectedRaw === 'true' || selectedRaw === 'yes' || selectedRaw === '1';

  const tagSource = toStringField(fields.tags) ?? toStringField(fields.keywords) ?? '';
  const tags = tagSource
    ? tagSource
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : undefined;

  return {
    key: entry.key,
    entryType: entry.type,
    title,
    authors,
    venue,
    year,
    doi: toStringField(fields.doi),
    url: toStringField(fields.url),
    pdf: toStringField(fields.pdf) ?? toStringField(verbatim.pdf),
    code: toStringField(fields.code) ?? toStringField(verbatim.code),
    video: toStringField(fields.video) ?? toStringField(verbatim.video),
    selected,
    note: toStringField(fields.note),
    abstract: toStringField(fields.abstract),
    tags,
    fields: verbatim,
    raw: entry.input.trim(),
  };
}

export function parseBibtexFile(source: string, filePath?: string): BibtexEntry[] {
  ensureWasmInitialized();
  const library = parse(source, {
    sentenceCase: { guess: false },
    caseProtection: 'off',
  });

  if (library.errors.length > 0) {
    const details = library.errors
      .map((err) => (err.input ? `${err.error} (${err.input})` : err.error))
      .join('; ');
    throw new Error(`[${filePath ?? 'BibTeX'}] Invalid BibTeX: ${details}`);
  }

  const seenKeys = new Set<string>();
  return library.entries.map((entry) => {
    if (seenKeys.has(entry.key)) {
      throw new Error(`[${filePath ?? 'BibTeX'}] Duplicate citation key "${entry.key}".`);
    }
    seenKeys.add(entry.key);
    return mapEntry(entry, filePath);
  });
}
