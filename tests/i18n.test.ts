import { describe, expect, it } from 'vitest';

import {
  getHomePath,
  getProjectPath,
  isLocale,
  localizePath,
  stripLocalePrefix,
  translateCategory,
} from '../src/i18n/ui';

describe('i18n route helpers', () => {
  it('validates supported locales', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('es')).toBe(true);
    expect(isLocale('ca')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  it('strips locale prefixes cleanly', () => {
    expect(stripLocalePrefix('/')).toBe('/');
    expect(stripLocalePrefix('/es')).toBe('/');
    expect(stripLocalePrefix('/es/')).toBe('/');
    expect(stripLocalePrefix('/ca/projects/trophy')).toBe('/projects/trophy');
    expect(stripLocalePrefix('/projects/trophy')).toBe('/projects/trophy');
  });

  it('localizes paths across en, es, and ca', () => {
    expect(localizePath('/', 'en')).toBe('/');
    expect(localizePath('/', 'es')).toBe('/es/');
    expect(localizePath('/', 'ca')).toBe('/ca/');

    expect(localizePath('/es/projects/trophy', 'en')).toBe('/projects/trophy');
    expect(localizePath('/projects/trophy', 'es')).toBe('/es/projects/trophy');
    expect(localizePath('/es/projects/trophy', 'ca')).toBe('/ca/projects/trophy');
  });

  it('builds home and project paths for each locale', () => {
    expect(getHomePath('en')).toBe('/');
    expect(getHomePath('es')).toBe('/es/');
    expect(getHomePath('ca')).toBe('/ca/');

    expect(getProjectPath('bag-clips', 'en')).toBe('/projects/bag-clips');
    expect(getProjectPath('bag-clips', 'es')).toBe('/es/projects/bag-clips');
    expect(getProjectPath('bag-clips', 'ca')).toBe('/ca/projects/bag-clips');
  });

  it('translates known categories and falls back cleanly for new ones', () => {
    expect(translateCategory('Kitchen & cooking', 'es')).toBe('Cocina');
    expect(translateCategory('Everyday carry', 'ca')).toBe('Ús diari');
    expect(translateCategory('Workshop jigs', 'ca')).toBe('Workshop jigs');
  });
});
