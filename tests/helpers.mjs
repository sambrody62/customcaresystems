// File discovery shared by the site tests.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

export const ROOT = new URL('../', import.meta.url).pathname;

// Not part of the published site: tooling, docs and plans.
const SKIP_DIRS = new Set(['.git', '.netlify', '_site', '.claude', 'node_modules', 'tasks', 'img']);
const SOURCE_EXT = /\.(html|css|js|mjs)$/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return SKIP_DIRS.has(name) ? [] : walk(full);
    return name.startsWith('_') ? [] : [relative(ROOT, full)];
  });
}

export const sourceFiles = () => walk(ROOT).filter((f) => SOURCE_EXT.test(f));

export const sitePages = () => sourceFiles()
  .filter((f) => f.endsWith('.html') && f !== 'page-template.html');

export const read = (file) => readFileSync(join(ROOT, file), 'utf8');

// Returns the text from the first `start` marker through the next `end` marker.
export function block(html, start, end) {
  const from = html.indexOf(start);
  if (from === -1) return '';
  return html.slice(from, html.indexOf(end, from) + end.length);
}
