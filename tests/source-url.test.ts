import { describe, expect, it } from 'vitest';

import { getSourceLabel } from '../src/lib/source-url';

describe('getSourceLabel', () => {
  it('prefers an explicit label when provided', () => {
    expect(getSourceLabel('https://github.com/jorbites/3d-models', 'Custom CAD Repo')).toBe(
      'Custom CAD Repo',
    );
  });

  it('formats GitHub repository subdirectory URLs cleanly', () => {
    expect(getSourceLabel('https://github.com/jorbites/3d-models/tree/main/bag-clips')).toBe(
      'jorbites/3d-models/bag-clips',
    );
    expect(
      getSourceLabel('https://github.com/jorbush/workshop/blob/main/jigs/drill-guide.py'),
    ).toBe('jorbush/workshop/jigs/drill-guide.py');
  });

  it('formats GitHub repository root URLs cleanly', () => {
    expect(getSourceLabel('https://github.com/jorbites/3d-models')).toBe('jorbites/3d-models');
  });

  it('formats non-GitHub hosts without trailing slashes', () => {
    expect(getSourceLabel('https://makerworld.com/en/models/12345/')).toBe(
      'makerworld.com/en/models/12345',
    );
  });

  it('falls back to raw input for invalid URLs', () => {
    expect(getSourceLabel('local/cad/folder')).toBe('local/cad/folder');
  });
});
