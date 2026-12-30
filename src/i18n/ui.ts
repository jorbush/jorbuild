export const LOCALES = ['en', 'es', 'ca'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE = 'en' as const;

export const LOCALE_META: Record<Locale, { code: string; label: string; ogLocale: string }> = {
  en: { code: 'EN', label: 'English', ogLocale: 'en_US' },
  es: { code: 'ES', label: 'Español', ogLocale: 'es_ES' },
  ca: { code: 'CA', label: 'Català', ogLocale: 'ca_ES' },
};

export interface UiDictionary {
  nav: {
    projects: string;
    setup: string;
    primaryLabel: string;
    languageLabel: string;
    externalLabel: string;
  };
  theme: {
    toggleLabel: string;
    switchToDark: string;
    switchToLight: string;
  };
  hero: {
    title: string;
    description: string;
    projectsRegionLabel: string;
    ogAlt: string;
  };
  filter: {
    all: string;
    groupLabel: string;
    singular: string;
    plural: string;
  };
  card: {
    viewProject: string;
    photoSingular: string;
    photoPlural: string;
    videoSuffix: string;
    filamentColorsLabel: string;
  };
  setup: {
    eyebrow: string;
    heading: string;
    description: string;
    printerLabel: string;
    printerMeta: string;
    cadLabel: string;
    cadMeta: string;
    filamentsLabel: string;
    illustrationAlt: string;
  };
  specs: {
    heading: string;
    dimensions: string;
    weight: string;
    colors: string;
    swaps: string;
    material: string;
    hardware: string;
    supports: string;
    cad: string;
    downloadCta: string;
    watchYoutube: string;
  };
  gallery: {
    regionLabel: string;
    selectLabel: string;
    viewPhotoPrefix: string;
    playVideoLabel: string;
    videoTabLabel: string;
    watchVideoDemo: string;
    watchOnYoutube: string;
    defaultVideoCaption: string;
    defaultVideoTitle: string;
  };
  detail: {
    allProjects: string;
    adjacentLabel: string;
    previousProject: string;
    nextProject: string;
  };
  footer: {
    makerworld: string;
    github: string;
    repo: string;
  };
  categories: Record<string, string>;
}

export const UI_COPY: Record<Locale, UiDictionary> = {
  en: {
    nav: {
      projects: 'Projects',
      setup: 'Setup',
      primaryLabel: 'Primary',
      languageLabel: 'Language',
      externalLabel: 'External links',
    },
    theme: {
      toggleLabel: 'Toggle color theme',
      switchToDark: 'Switch to dark theme',
      switchToLight: 'Switch to light theme',
    },
    hero: {
      title: 'My 3D printed projects',
      description: 'Things that I have built with my 3D printer',
      projectsRegionLabel: '3D printed projects',
      ogAlt: 'Jorbuild — My 3D printed projects',
    },
    filter: {
      all: 'All',
      groupLabel: 'Filter by category',
      singular: 'project',
      plural: 'projects',
    },
    card: {
      viewProject: 'View project',
      photoSingular: '1 photo',
      photoPlural: 'photos',
      videoSuffix: 'video',
      filamentColorsLabel: 'Filament colors',
    },
    setup: {
      eyebrow: 'Setup',
      heading: 'On the workbench',
      description:
        'Everything here is modeled parametrically in code and printed at home on a single desktop rig',
      printerLabel: 'Printer',
      printerMeta: '0.4 mm nozzle · Textured PEI plate',
      cadLabel: 'CAD',
      cadMeta: 'Python scripts → STEP, STL and .3MF',
      filamentsLabel: 'Filaments',
      illustrationAlt:
        'Minimalist technical illustration of a Bambu Lab A1 3D printer with an AMS Lite stand loaded with black, white, avocado green and silk gold filament spools',
    },
    specs: {
      heading: 'Print specifications',
      dimensions: 'Dimensions',
      weight: 'Filament weight',
      colors: 'Color palette',
      swaps: 'AMS swaps',
      material: 'Material',
      hardware: 'Extra hardware',
      supports: 'Supports',
      cad: 'CAD source',
      downloadCta: 'Download .3MF, STEP and CAD',
      watchYoutube: 'Watch demo on YouTube',
    },
    gallery: {
      regionLabel: 'Project media gallery',
      selectLabel: 'Select media',
      viewPhotoPrefix: 'View photo',
      playVideoLabel: 'Play YouTube demo video',
      videoTabLabel: 'Video',
      watchVideoDemo: 'Watch video demo',
      watchOnYoutube: 'Watch demo on YouTube',
      defaultVideoCaption: 'Print demo video on YouTube',
      defaultVideoTitle: 'Project demo video',
    },
    detail: {
      allProjects: 'All projects',
      adjacentLabel: 'Adjacent projects',
      previousProject: 'Previous project',
      nextProject: 'Next project',
    },
    footer: {
      makerworld: 'MakerWorld',
      github: 'GitHub',
      repo: 'Repo',
    },
    categories: {
      'Awards & display': 'Awards & display',
      'Kitchen & cooking': 'Kitchen & cooking',
      'Everyday carry': 'Everyday carry',
    },
  },
  es: {
    nav: {
      projects: 'Proyectos',
      setup: 'Equipo',
      primaryLabel: 'Navegación principal',
      languageLabel: 'Idioma',
      externalLabel: 'Enlaces externos',
    },
    theme: {
      toggleLabel: 'Cambiar tema de color',
      switchToDark: 'Cambiar a tema oscuro',
      switchToLight: 'Cambiar a tema claro',
    },
    hero: {
      title: 'Mis proyectos impresos en 3D',
      description: 'Cosas que he construido con mi impresora 3D',
      projectsRegionLabel: 'Proyectos impresos en 3D',
      ogAlt: 'Jorbuild — Mis proyectos impresos en 3D',
    },
    filter: {
      all: 'Todos',
      groupLabel: 'Filtrar por categoría',
      singular: 'proyecto',
      plural: 'proyectos',
    },
    card: {
      viewProject: 'Ver proyecto',
      photoSingular: '1 foto',
      photoPlural: 'fotos',
      videoSuffix: 'vídeo',
      filamentColorsLabel: 'Colores de filamento',
    },
    setup: {
      eyebrow: 'Equipo',
      heading: 'En el escritorio',
      description:
        'Todo está modelado paramétricamente en código e impreso en casa con un único equipo de escritorio',
      printerLabel: 'Impresora',
      printerMeta: 'Boquilla 0.4 mm · Placa PEI texturizada',
      cadLabel: 'CAD',
      cadMeta: 'Scripts en Python → STEP, STL y .3MF',
      filamentsLabel: 'Filamentos',
      illustrationAlt:
        'Ilustración técnica minimalista de una impresora 3D Bambu Lab A1 con soporte AMS Lite y bobinas de filamento negro, blanco, verde aguacate y oro seda',
    },
    specs: {
      heading: 'Especificaciones de impresión',
      dimensions: 'Dimensiones',
      weight: 'Peso de filamento',
      colors: 'Paleta de colores',
      swaps: 'Cambios AMS',
      material: 'Material',
      hardware: 'Herrajes extra',
      supports: 'Soportes',
      cad: 'Origen CAD',
      downloadCta: 'Descargar .3MF, STEP y CAD',
      watchYoutube: 'Ver demo en YouTube',
    },
    gallery: {
      regionLabel: 'Galería multimedia del proyecto',
      selectLabel: 'Seleccionar imagen o vídeo',
      viewPhotoPrefix: 'Ver foto',
      playVideoLabel: 'Reproducir vídeo demo en YouTube',
      videoTabLabel: 'Vídeo',
      watchVideoDemo: 'Ver vídeo demo',
      watchOnYoutube: 'Ver demo en YouTube',
      defaultVideoCaption: 'Vídeo demo de la impresión en YouTube',
      defaultVideoTitle: 'Vídeo demo del proyecto',
    },
    detail: {
      allProjects: 'Todos los proyectos',
      adjacentLabel: 'Proyectos adyacentes',
      previousProject: 'Proyecto anterior',
      nextProject: 'Siguiente proyecto',
    },
    footer: {
      makerworld: 'MakerWorld',
      github: 'GitHub',
      repo: 'Repo',
    },
    categories: {
      'Awards & display': 'Premios y exposición',
      'Kitchen & cooking': 'Cocina',
      'Everyday carry': 'Uso diario',
    },
  },
  ca: {
    nav: {
      projects: 'Projectes',
      setup: 'Equip',
      primaryLabel: 'Navegació principal',
      languageLabel: 'Idioma',
      externalLabel: 'Enllaços externs',
    },
    theme: {
      toggleLabel: 'Canviar el tema de color',
      switchToDark: 'Canviar al tema fosc',
      switchToLight: 'Canviar al tema clar',
    },
    hero: {
      title: 'Els meus projectes impresos en 3D',
      description: 'Coses que he construït amb la meva impressora 3D',
      projectsRegionLabel: 'Projectes impresos en 3D',
      ogAlt: 'Jorbuild — Els meus projectes impresos en 3D',
    },
    filter: {
      all: 'Tots',
      groupLabel: 'Filtrar per categoria',
      singular: 'projecte',
      plural: 'projectes',
    },
    card: {
      viewProject: 'Veure projecte',
      photoSingular: '1 foto',
      photoPlural: 'fotos',
      videoSuffix: 'vídeo',
      filamentColorsLabel: 'Colors de filament',
    },
    setup: {
      eyebrow: 'Equip',
      heading: 'A la taula de treball',
      description:
        'Tot està modelat paramètricament en codi i imprès a casa amb un únic equip d’escriptori',
      printerLabel: 'Impressora',
      printerMeta: 'Broquet 0.4 mm · Placa PEI texturitzada',
      cadLabel: 'CAD',
      cadMeta: 'Scripts en Python → STEP, STL i .3MF',
      filamentsLabel: 'Filaments',
      illustrationAlt:
        'Il·lustració tècnica minimalista d’una impressora 3D Bambu Lab A1 amb suport AMS Lite i bobines de filament negre, blanc, verd alvocat i or seda',
    },
    specs: {
      heading: 'Especificacions d’impressió',
      dimensions: 'Dimensions',
      weight: 'Pes de filament',
      colors: 'Paleta de colors',
      swaps: 'Canvis AMS',
      material: 'Material',
      hardware: 'Ferratges extra',
      supports: 'Suports',
      cad: 'Origen CAD',
      downloadCta: 'Descarregar .3MF, STEP i CAD',
      watchYoutube: 'Veure demo a YouTube',
    },
    gallery: {
      regionLabel: 'Galeria multimèdia del projecte',
      selectLabel: 'Seleccionar imatge o vídeo',
      viewPhotoPrefix: 'Veure foto',
      playVideoLabel: 'Reproduir vídeo demo a YouTube',
      videoTabLabel: 'Vídeo',
      watchVideoDemo: 'Veure vídeo demo',
      watchOnYoutube: 'Veure demo a YouTube',
      defaultVideoCaption: 'Vídeo demo de la impressió a YouTube',
      defaultVideoTitle: 'Vídeo demo del projecte',
    },
    detail: {
      allProjects: 'Tots els projectes',
      adjacentLabel: 'Projectes adjacents',
      previousProject: 'Projecte anterior',
      nextProject: 'Projecte següent',
    },
    footer: {
      makerworld: 'MakerWorld',
      github: 'GitHub',
      repo: 'Repo',
    },
    categories: {
      'Awards & display': 'Premis i exposició',
      'Kitchen & cooking': 'Cuina',
      'Everyday carry': 'Ús diari',
    },
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'es' || value === 'ca';
}

export function getUiCopy(locale: Locale): UiDictionary {
  return UI_COPY[locale];
}

export function translateCategory(category: string, locale: Locale): string {
  return UI_COPY[locale].categories[category] ?? category;
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const stripped = normalized.replace(/^\/(?:es|ca)(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

export function localizePath(pathname: string, locale: Locale): string {
  const basePath = stripLocalePrefix(pathname);
  if (locale === DEFAULT_LOCALE) {
    return basePath;
  }
  return basePath === '/' ? `/${locale}/` : `/${locale}${basePath}`;
}

export function getHomePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
}

export function getProjectPath(slug: string, locale: Locale): string {
  return localizePath(`/projects/${slug}`, locale);
}
