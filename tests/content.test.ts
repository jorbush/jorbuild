import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

const PROJECTS_DIR = path.resolve(import.meta.dirname, '../src/content/projects');

describe('project markdown entries', () => {
  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith('.md'))
    .toSorted();

  it('has at least one published project entry', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  for (const file of files) {
    it(`${file} references existing local image files`, () => {
      const fullPath = path.join(PROJECTS_DIR, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const frontmatterMatch = raw.match(/^---\n([\s\S]*?)\n---/);
      expect(frontmatterMatch).not.toBeNull();

      const frontmatter = frontmatterMatch?.[1] ?? '';
      const imageMatches = Array.from(frontmatter.matchAll(/^\s*-\s*src:\s*(.+)$/gm));
      expect(imageMatches.length).toBeGreaterThan(0);

      for (const match of imageMatches) {
        const relativeImgPath = match[1]?.trim() ?? '';
        const resolvedImgPath = path.resolve(PROJECTS_DIR, relativeImgPath);
        expect(fs.existsSync(resolvedImgPath)).toBe(true);
      }
    });
  }
});
