export const FILAMENT_KEYS = ['black', 'white', 'avocado', 'silk-gold', 'silk-silver'] as const;

export type FilamentKey = (typeof FILAMENT_KEYS)[number];

export interface FilamentInfo {
  label: string;
  swatch: string;
  ring: string;
}

export const FILAMENT_META: Record<FilamentKey, FilamentInfo> = {
  black: {
    label: 'Black PETG',
    swatch: '#1c1c1a',
    ring: '#3f3e39',
  },
  white: {
    label: 'White PETG Matte',
    swatch: '#f7f6f1',
    ring: '#cbc5b8',
  },
  avocado: {
    label: 'Avocado Green PETG Matte',
    swatch: '#96b874',
    ring: '#6d8d4e',
  },
  'silk-gold': {
    label: 'PLA Silk Gold',
    swatch: '#d6b050',
    ring: '#a6822b',
  },
  'silk-silver': {
    label: 'PLA Silk Silver',
    swatch: '#c8cbd0',
    ring: '#93979f',
  },
};

export const SETUP_FILAMENTS: readonly FilamentKey[] = ['black', 'white', 'avocado', 'silk-gold'];
