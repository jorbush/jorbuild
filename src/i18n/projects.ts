import type { ProjectEntry } from '../lib/projects';
import { DEFAULT_LOCALE, type Locale } from './ui';

export interface LocalizedNoteSection {
  heading: string;
  intro?: string;
  bullets: Array<{ label: string; text: string }>;
}

export interface ProjectTranslation {
  title?: string;
  summary?: string;
  specs?: Partial<ProjectEntry['data']['specs']>;
  captions?: string[];
  videoCaption?: string;
  notes?: LocalizedNoteSection[];
}

export type NonDefaultLocale = Exclude<Locale, typeof DEFAULT_LOCALE>;

const PROJECT_TRANSLATIONS: Record<
  string,
  Partial<Record<NonDefaultLocale, ProjectTranslation>>
> = {
  'moka-pot-handle': {
    es: {
      title: 'Mango de cafetera moka',
      summary:
        'Mango de repuesto en PETG de espiga completa en 3 piezas sin soportes para cafetera moka octogonal de 9 tazas, calibrado con galgas de prueba de 10 minutos',
      specs: {
        dimensions: 'Cafetera 103 mm · espiga 4,20 mm · 10,5° inclinación',
        weight: '~26,7 g PETG',
        colors: '1 color (negro)',
        swaps: '0 cambios de AMS',
        material: 'PETG Basic negro',
        hardware: 'Pasador original de acero Ø 2,4 mm',
        supports: 'Ninguno (0% voladizos)',
      },
      captions: [
        'Cafetera moka octogonal de 9 tazas de vuelta en servicio diario con su mango de PETG negro mate perfectamente nivelado',
        'Primer plano lateral con la compensación de 10,5°, el cuello ventilado con rotura térmica y el pasador en diamante de 45° a ras',
        'Vista trasera en tres cuartos — la funda de 8 facetas repite la geometría octogonal del cuerpo de aluminio y el pomo de la tapa',
        'Núcleo de espiga completa fijado con el pasador en el soporte antes de deslizar la funda octogonal impresa en vertical',
      ],
    },
    ca: {
      title: 'Mànec de cafetera moka',
      summary:
        'Mànec de recanvi en PETG d’espiga completa en 3 peces sense suports per a cafetera moka octogonal de 9 tasses, calibrat amb galgues de prova de 10 minuts',
      specs: {
        dimensions: 'Cafetera 103 mm · espiga 4,20 mm · 10,5° inclinació',
        weight: '~26,7 g PETG',
        colors: '1 color (negre)',
        swaps: '0 canvis d’AMS',
        material: 'PETG Basic negre',
        hardware: 'Passador original d’acer Ø 2,4 mm',
        supports: 'Cap (0% voladissos)',
      },
      captions: [
        'Cafetera moka octogonal de 9 tasses de nou en servei diari amb el seu mànec de PETG negre mat perfectament anivellat',
        'Primer pla lateral amb la compensació de 10,5°, el coll ventilat amb trencament tèrmic i el passador en diamant de 45° arran',
        'Vista posterior en tres quarts — la funda de 8 facetes repeteix la geometria octogonal del cos d’alumini i el pom de la tapa',
        'Nucli d’espiga completa fixat amb el passador al suport abans de fer lliscar la funda octogonal impresa en vertical',
      ],
    },
  },
  trophy: {
    es: {
      title: 'Trofeo Jorbites',
      summary:
        'Trofeo modular para concursos de cocina con peana de PETG negro lastrada con monedas, escultura en PLA Silk Gold brillante y placa frontal boca abajo',
      specs: {
        weight: '~110 g (~157 g lastrado)',
        colors: 'Peana PETG negro · busto PLA Silk Gold · placa 3 colores',
        swaps: '0 cambios (peana y busto) · ~6 cambios (placa)',
        material: 'PETG negro, blanco y aguacate + PLA Silk Gold',
        hardware: 'Monedas de céntimos de euro (lastre) + cianoacrilato',
        supports: 'Ninguno (0% voladizos)',
      },
      captions: [
        'Trofeo terminado en la mesa — escultura PLA Silk Gold con brillo espejo encajada en la peana escalonada de PETG negro mate',
        'Vista frontal con el biselado multinivel del hueso central y la placa frontal Jorbites de 3 colores sobre PEI texturizado',
        'Despiece modular en 4 partes impresas en placas separadas para evitar delaminación PLA/PETG y reducir cambios de AMS',
        'Dos cavidades ocultas de Ø 22,4 mm rellenas con monedas de céntimos para bajar el centro de gravedad y dar peso real en mano',
      ],
      notes: [
        {
          heading: 'Diseño mecánico',
          intro:
            'Un trofeo de 104 × 58 × 133 mm pensado con arquitectura modular multimaterial para imprimir el PLA Silk Gold y el PETG negro en placas independientes, logrando brillo metálico sin delaminación y con 0% soportes.',
          bullets: [
            {
              label: 'Escultura monolítica en seda',
              text: 'La figura de 104 × 91,6 × 11,8 mm se imprime plana por la espalda con ventana calada y relieve biselado multinivel, sin voladizos ni cambios de AMS.',
            },
            {
              label: 'Lastre oculto con monedas',
              text: 'Dos huecos inferiores de Ø 22,4 × 11,0 mm con techo cónico a 45° alojan monedas de céntimos selladas con tapones enrasados, elevando el peso total hasta ~157 g.',
            },
            {
              label: 'Placa frontal intercambiable',
              text: 'Un bisel empotrado de 64,0 × 17,6 mm admite tanto la placa de marca Jorbites en 3 colores PETG como una placa metálica en relieve.',
            },
          ],
        },
        {
          heading: 'Notas de impresión',
          bullets: [
            {
              label: 'Placa 1 (Peana y tapones — PETG negro)',
              text: 'Capas de 0,20 mm, 3 perímetros, 15% relleno Gyroid, 0 cambios AMS y sin soportes.',
            },
            {
              label: 'Placa 2 (Escultura — PLA Silk Gold)',
              text: 'Capas de 0,16 mm, superficie superior concéntrica, boquilla a 225 °C y velocidad de pared exterior y techo a 45 mm/s para brillo metálico uniforme.',
            },
            {
              label: 'Placa 3 (Placa frontal — PETG 3 colores)',
              text: 'Impresión boca abajo sobre PEI texturizado (orden Blanco → Verde → Negro, compensación de pata de elefante a 0,0 mm y relleno inferior Hilbert Curve). Montaje definitivo con cianoacrilato.',
            },
          ],
        },
      ],
    },
    ca: {
      title: 'Trofeu Jorbites',
      summary:
        'Trofeu modular per a concursos de cuina amb peanya de PETG negre llastrada amb monedes, escultura en PLA Silk Gold brillant i placa frontal cap per avall',
      specs: {
        weight: '~110 g (~157 g llastrat)',
        colors: 'Peanya PETG negre · bust PLA Silk Gold · placa 3 colors',
        swaps: '0 canvis (peanya i bust) · ~6 canvis (placa)',
        material: 'PETG negre, blanc i alvocat + PLA Silk Gold',
        hardware: 'Monedes de cèntims d’euro (llast) + cianoacrilat',
        supports: 'Cap (0% voladissos)',
      },
      captions: [
        'Trofeu acabat a la taula — escultura PLA Silk Gold amb brillantor mirall encaixada a la peanya esglaonada de PETG negre mat',
        'Vista frontal amb el bisellat multinivell de l’os central i la placa frontal Jorbites de 3 colors sobre PEI texturitzat',
        'Despeçament modular en 4 parts impreses en plaques separades per evitar delaminació PLA/PETG i minimitzar canvis d’AMS',
        'Dues cavitats ocultes de Ø 22,4 mm farcides amb monedes de cèntims per abaixar el centre de gravetat i donar pes real a la mà',
      ],
      notes: [
        {
          heading: 'Disseny mecànic',
          intro:
            'Un trofeu de 104 × 58 × 133 mm concebut amb arquitectura modular multimaterial per imprimir el PLA Silk Gold i el PETG negre en plaques separades, aconseguint lluïssor metàl·lica sense delaminació i amb 0% suports.',
          bullets: [
            {
              label: 'Escultura monolítica en seda',
              text: 'La figura de 104 × 91,6 × 11,8 mm s’imprimeix plana per l’esquena amb finestra calada i relleu bisellat multinivell, sense voladissos ni canvis d’AMS.',
            },
            {
              label: 'Llast ocult amb monedes',
              text: 'Dos buits inferiors de Ø 22,4 × 11,0 mm amb sostre cònic a 45° allotgen monedes de cèntims segellades amb taps enrasats, portant el pes total fins a ~157 g.',
            },
            {
              label: 'Placa frontal intercanviable',
              text: 'Un bisell encastat de 64,0 × 17,6 mm admet tant la placa de marca Jorbites en 3 colors PETG com una placa metàl·lica en relleu.',
            },
          ],
        },
        {
          heading: 'Notes d’impressió',
          bullets: [
            {
              label: 'Placa 1 (Peanya i taps — PETG negre)',
              text: 'Capes de 0,20 mm, 3 perímetres, 15% farcit Gyroid, 0 canvis AMS i sense suports.',
            },
            {
              label: 'Placa 2 (Escultura — PLA Silk Gold)',
              text: 'Capes de 0,16 mm, superfície superior concèntrica, broquet a 225 °C i velocitat de paret exterior i sostre a 45 mm/s per a una brillantor uniforme.',
            },
            {
              label: 'Placa 3 (Placa frontal — PETG 3 colors)',
              text: 'Impressió cap per avall sobre PEI texturitzat (ordre Blanc → Verd → Negre, compensació de peu d’elefant a 0,0 mm i patró inferior Hilbert Curve). Muntatge definitiu amb cianoacrilat.',
            },
          ],
        },
      ],
    },
  },
  'bottle-opener': {
    es: {
      title: 'Abridor Jorbites',
      summary:
        'Abridor magnético con filo de acero usando una moneda real de 0,05 € sellada en la capa 23 y alojamientos traseros para imanes de nevera',
      specs: {
        colors: '2 colores (negro, verde aguacate)',
        swaps: '3 cambios AMS + 1 pausa',
        material: 'PETG negro básico + PETG verde aguacate mate',
        hardware: '1 moneda de 0,05 € + 2 imanes Ø 8×3 mm (opcional)',
        supports: 'Ninguno (0% voladizos exteriores)',
      },
      captions: [
        'Abridor terminado con cara frontal en PEI texturizado Hilbert Curve y borde metálico expuesto de la moneda de 0,05 €',
        'Pausa automática en la capa 23 sobre la Bambu A1 — moneda de 0,05 € colocada antes de cerrar el puente superior',
      ],
      notes: [
        {
          heading: 'Diseño mecánico',
          intro:
            'Abridor estilo barra diseñado para chapas estándar DIN 6099 con ~5,5× de palanca. En lugar de desgastar el plástico contra la chapa, una moneda real de 0,05 € con núcleo de acero queda encapsulada en un bolsillo de 260° y absorbe todo el desgaste.',
          bullets: [
            {
              label: 'Captura de moneda en impresión',
              text: 'El alojamiento (Ø 21,75 × 2,00 mm) deja 0,33 mm de holgura respecto a la boquilla en la capa 23 (Z = 4,40 mm) para insertar la moneda en seco y sellarla definitivamente.',
            },
            {
              label: 'Listo para la nevera',
              text: 'Dos huecos traseros de Ø 8,20 × 3,20 mm permiten encajar a presión dos imanes de neodimio Ø 8 × 3 mm tras la impresión, sin pausas adicionales.',
            },
            {
              label: 'Mínimo desperdicio de AMS',
              text: 'Al usar solo negro y verde aguacate, toda la impresión requiere únicamente 3 cambios de filamento tanto en 1 unidad como en lotes de 4.',
            },
          ],
        },
        {
          heading: 'Notas de impresión',
          bullets: [
            {
              label: 'Estructura',
              text: 'Altura de capa de 0,20 mm (necesaria para que el cierre caiga en la capa 23), 4 perímetros y 25% relleno Gyroid.',
            },
            {
              label: 'Primera capa',
              text: 'Verde aguacate primero y después negro sobre placa PEI texturizada a 75–80 °C, compensación de pata de elefante a 0,0 mm y patrón Hilbert Curve.',
            },
          ],
        },
      ],
    },
    ca: {
      title: 'Obridor Jorbites',
      summary:
        'Obridor magnètic amb fulla d’acer mitjançant una moneda real de 0,05 € segellada a la capa 23 i cavitats posteriors per a imants de nevera',
      specs: {
        colors: '2 colors (negre, verd alvocat)',
        swaps: '3 canvis AMS + 1 pausa',
        material: 'PETG negre bàsic + PETG verd alvocat mat',
        hardware: '1 moneda de 0,05 € + 2 imants Ø 8×3 mm (opcional)',
        supports: 'Cap (0% voladissos exteriors)',
      },
      captions: [
        'Obridor acabat amb cara frontal sobre PEI texturitzat Hilbert Curve i vora metàl·lica exposada de la moneda de 0,05 €',
        'Pausa automàtica a la capa 23 a la Bambu A1 — moneda de 0,05 € col·locada abans que el sostre la segelli per sempre',
      ],
      notes: [
        {
          heading: 'Disseny mecànic',
          intro:
            'Obridor d’estil barra dimensionat per a xapes estàndard DIN 6099 amb ~5,5× de palanca. En comptes de marcar el plàstic contra la xapa, una moneda real de 0,05 € amb nucli d’acer queda tancada dins una butxaca de 260° i assumeix tot el desgast.',
          bullets: [
            {
              label: 'Captura de moneda durant la impressió',
              text: 'El buit (Ø 21,75 × 2,00 mm) deixa 0,33 mm de marge sota el broquet a la capa 23 (Z = 4,40 mm) per deixar-hi caure la moneda en sec i tancar-la definitivament.',
            },
            {
              label: 'Preparat per a la nevera',
              text: 'Dues cavitats posteriors de Ø 8,20 × 3,20 mm accepten imants de neodimi Ø 8 × 3 mm a pressió un cop imprès, sense pauses extra.',
            },
            {
              label: 'Mínima purga d’AMS',
              text: 'Amb només negre i verd alvocat, tota la placa fa únicament 3 canvis de filament tant per a 1 peça com per a un lot de 4.',
            },
          ],
        },
        {
          heading: 'Notes d’impressió',
          bullets: [
            {
              label: 'Estructura',
              text: 'Alçada de capa de 0,20 mm (imprescindible perquè el pont coincideixi amb la capa 23), 4 perímetres i 25% farcit Gyroid.',
            },
            {
              label: 'Primera capa',
              text: 'Verd alvocat primer i després negre sobre PEI texturitzat a 75–80 °C, compensació de peu d’elefant a 0,0 mm i patró Hilbert Curve.',
            },
          ],
        },
      ],
    },
  },
  'bag-clips': {
    es: {
      title: 'Pinzas Jorbites',
      summary:
        'Pinzas de PETG impresas de una pieza con bisagra flexible, mordazas onduladas, cierre de un pulgar e insignia frontal deslizable',
      specs: {
        colors: '3 colores (placa de insignias aparte)',
        swaps: '0 cambios (cuerpos) · ~8 cambios (4 insignias)',
        material: 'PETG negro, blanco mate y verde aguacate mate',
        hardware: 'Ninguno (insignia en cola de milano sin herramientas)',
        supports: 'Ninguno (impresas abiertas a 26°)',
      },
      captions: [
        'Pinza cerrada mostrando la insignia deslizable en cola de milano a 45° y el perfil ondulado de sellado',
        'Vista abierta destacando las 7,2 ondas de sujeción y la bisagra flexible de perímetros continuos en XY',
      ],
      videoCaption: 'Demostración del cierre con una mano y la bisagra flexible de PETG en YouTube',
      notes: [
        {
          heading: 'Diseño mecánico',
          intro:
            'Pensadas específicamente para aprovechar la flexibilidad elástica del PETG. Al imprimir la pinza de canto y abierta a 26°, los perímetros continuos en XY recorren toda la bisagra y el pestillo evitando que la flexión abra las capas.',
          bullets: [
            {
              label: 'Bisagra flexible duradera',
              text: 'La pared de 1,25 mm mantiene la deformación máxima en ~1,3%, muy por debajo del límite elástico del PETG (~4%) para miles de ciclos.',
            },
            {
              label: 'Mordazas onduladas',
              text: '7,2 ondas sinusoidales suaves sujetan tanto bolsas finas de pasta como bolsas gruesas de café sin deslizarse.',
            },
            {
              label: 'Insignia en placa separada',
              text: 'En lugar de ~150 cambios verticales, la placa frontal Jorbites se imprime plana boca abajo y se desliza en una guía de cola de milano a 45°.',
            },
          ],
        },
        {
          heading: 'Notas de impresión',
          bullets: [
            {
              label: 'Cuerpos de las pinzas',
              text: 'Generador Arachne con 4 perímetros para que la bisagra y el cuello del cierre sean 100% perímetros continuos (20–25% Gyroid, costura alineada).',
            },
            {
              label: 'Insignias boca abajo',
              text: 'Orden de primera capa Blanco → Verde → Negro, ancho de línea inicial 0,38 mm, 20 mm/s y compensación de pata de elefante a 0,0 mm.',
            },
          ],
        },
      ],
    },
    ca: {
      title: 'Pinces Jorbites',
      summary:
        'Pinces de PETG impreses d’una sola peça amb frontissa flexible, mordasses ondulades, tancament d’un polze i placa frontal lliscant',
      specs: {
        colors: '3 colors (placa de xapes a part)',
        swaps: '0 canvis (cossos) · ~8 canvis (4 xapes)',
        material: 'PETG negre, blanc mat i verd alvocat mat',
        hardware: 'Cap (placa en cua d’oreneta sense eines)',
        supports: 'Cap (impreses obertes a 26°)',
      },
      captions: [
        'Pinça tancada mostrant la placa lliscant en cua d’oreneta a 45° i el perfil ondulat de segellat',
        'Vista oberta destacant les 7,2 ones de subjecció i la frontissa flexible de perímetres continus en XY',
      ],
      videoCaption:
        'Demostració del tancament amb una mà i la frontissa flexible de PETG a YouTube',
      notes: [
        {
          heading: 'Disseny mecànic',
          intro:
            'Pensades expressament per aprofitar la flexibilitat elàstica del PETG. En imprimir la pinça de cantell i oberta a 26°, els perímetres continus en XY travessen tota la frontissa i el pestell sense que la flexió separi capes.',
          bullets: [
            {
              label: 'Frontissa flexible duradora',
              text: 'La paret d’1,25 mm manté la deformació màxima al voltant de l’1,3%, molt per sota del límit elàstic del PETG (~4%) per a milers de cicles.',
            },
            {
              label: 'Mordasses ondulades',
              text: '7,2 ones sinusoïdals suaus agafen tant bosses fines de pasta com bosses gruixudes de cafè sense relliscar.',
            },
            {
              label: 'Placa en una segona safata',
              text: 'En lloc de ~150 canvis verticals, la placa frontal Jorbites s’imprimeix plana cap per avall i llisca dins una guia en cua d’oreneta a 45°.',
            },
          ],
        },
        {
          heading: 'Notes d’impressió',
          bullets: [
            {
              label: 'Cossos de les pinces',
              text: 'Generador Arachne amb 4 perímetres perquè la frontissa i el coll del tancament siguin 100% perímetres continus (20–25% Gyroid, costura alineada).',
            },
            {
              label: 'Plaques cap per avall',
              text: 'Ordre de primera capa Blanc → Verd → Negre, amplada inicial 0,38 mm, 20 mm/s i compensació de peu d’elefant a 0,0 mm.',
            },
          ],
        },
      ],
    },
  },
  'spaghetti-measurer': {
    es: {
      title: 'Medidor de espaguetis Jorbites',
      summary:
        'Pala cónica con orificios calibrados de 1 a 4 raciones de espagueti seco, números en verde aguacate y acabado mate en PEI texturizado',
      specs: {
        colors: '2 colores (negro, verde aguacate)',
        swaps: '3 cambios AMS (hasta 3× en lote)',
        material: 'PETG negro básico + PETG verde aguacate mate',
        hardware: 'Ninguno (ojal Ø 6,5 mm para colgar)',
        supports: 'Ninguno (0% voladizos)',
      },
      captions: [
        'Pala terminada con los orificios calibrados de 1 a 4 raciones (Ø 21,0 a 42,0 mm) e incrustaciones enrasadas en verde aguacate',
      ],
      notes: [
        {
          heading: 'Diseño mecánico',
          intro:
            'Una pala de cocina estilizada de 3,6 mm calibrada por área transversal (1× / 2× / 3× / 4×) para medir espagueti seco sin sacar la báscula.',
          bullets: [
            {
              label: 'Orificios calibrados',
              text: 'Ø 21,0 mm (~85–95 g, 1 ración), Ø 30,0 mm (~170–190 g, 2 raciones), Ø 36,5 mm (~255–285 g, 3 raciones) y Ø 42,0 mm (~340–380 g, 4 raciones).',
            },
            {
              label: 'Geometría rígida sin enganches',
              text: 'Puentes estructurales de 7,0 mm, borde perimetral de 6,5 mm y chaflanes traseros a 45° de 0,55 mm para introducir la pasta suavemente.',
            },
            {
              label: 'Lote de bajo desperdicio',
              text: 'Tanto el icono como los números 1 2 3 4 comparten una incrustación de 0,60 mm (3 capas) en verde aguacate, manteniendo toda la placa en 3 cambios AMS incluso con 3 unidades.',
            },
          ],
        },
        {
          heading: 'Notas de impresión',
          bullets: [
            {
              label: 'Secuencia de primera capa',
              text: 'Verde aguacate primero y después negro sobre placa PEI a 75–80 °C con ventilación apagada en las 3 primeras capas.',
            },
            {
              label: 'Números nítidos',
              text: 'Capas de 0,20 mm, paredes Arachne, una sola pared en primera capa, compensación de pata de elefante a 0,0 mm, fondo Hilbert Curve, 3 perímetros y 20% Gyroid.',
            },
          ],
        },
      ],
    },
    ca: {
      title: 'Mesurador d’espaguetis Jorbites',
      summary:
        'Pala cònica amb forats calibrats d’1 a 4 racions d’espaguetis secs, números en verd alvocat i acabat mat sobre PEI texturitzat',
      specs: {
        colors: '2 colors (negre, verd alvocat)',
        swaps: '3 canvis AMS (fins a 3× en lot)',
        material: 'PETG negre bàsic + PETG verd alvocat mat',
        hardware: 'Cap (ullet Ø 6,5 mm per penjar)',
        supports: 'Cap (0% voladissos)',
      },
      captions: [
        'Pala acabada amb els forats calibrats d’1 a 4 racions (Ø 21,0 a 42,0 mm) i incrustacions enrasades en verd alvocat',
      ],
      notes: [
        {
          heading: 'Disseny mecànic',
          intro:
            'Una pala de cuina prima de 3,6 mm calibrada per àrea transversal (1× / 2× / 3× / 4×) per mesurar espaguetis secs sense treure la bàscula.',
          bullets: [
            {
              label: 'Forats calibrats',
              text: 'Ø 21,0 mm (~85–95 g, 1 ració), Ø 30,0 mm (~170–190 g, 2 racions), Ø 36,5 mm (~255–285 g, 3 racions) i Ø 42,0 mm (~340–380 g, 4 racions).',
            },
            {
              label: 'Geometria rígida sense enganxalls',
              text: 'Ponts estructurals de 7,0 mm, vora perimetral de 6,5 mm i xamfrans posteriors a 45° de 0,55 mm perquè la pasta hi entri suaument.',
            },
            {
              label: 'Lot amb mínima purga',
              text: 'Tant la icona com els números 1 2 3 4 comparteixen una incrustació de 0,60 mm (3 capes) en verd alvocat, mantenint tota la placa en 3 canvis AMS fins i tot amb 3 unitats.',
            },
          ],
        },
        {
          heading: 'Notes d’impressió',
          bullets: [
            {
              label: 'Seqüència de primera capa',
              text: 'Verd alvocat primer i després negre sobre placa PEI a 75–80 °C amb la ventilació aturada durant les 3 primeres capes.',
            },
            {
              label: 'Números nítids',
              text: 'Capes de 0,20 mm, parets Arachne, una sola paret a la primera capa, compensació de peu d’elefant a 0,0 mm, fons Hilbert Curve, 3 perímetres i 20% Gyroid.',
            },
          ],
        },
      ],
    },
  },
  'coaster-set': {
    es: {
      title: 'Posavasos Jorbites',
      summary:
        'Cuatro posavasos cuadrados de PETG con canal antigoteo, acompañados de un soporte minimalista e insignia frontal deslizable',
      specs: {
        dimensions: '92 × 92 × 5 mm (posavasos) · 101,6 × 103,2 × 25 mm (soporte)',
        colors: '2 colores (posavasos) · 3 colores (insignia)',
        swaps: '4 cambios (4 posavasos) · ~8 cambios (insignia)',
        material: 'PETG negro, blanco mate y verde aguacate mate',
        hardware: 'Topes de silicona Ø 8 mm opcionales',
        supports: 'Ninguno',
      },
      captions: [
        'Juego completo de 4 posavasos apilados dentro del soporte con la insignia frontal Jorbites boca abajo',
        'Prueba diaria en escritorio — el borde elevado y el canal de condensación evitan que vasos o tazas se queden pegados',
      ],
      notes: [
        {
          heading: 'Diseño mecánico',
          intro:
            'Un conjunto completo de 4 posavasos diseñado tanto para tazas calientes como para vasos fríos. El PETG soporta mucho mejor el calor que el PLA manteniendo un acabado mate limpio.',
          bullets: [
            {
              label: 'Canal antigoteo antisucción',
              text: 'Cada posavasos de 92 × 92 × 5 mm rodea la base central de 78 × 78 mm con un canal hundido de 3,0 mm y borde exterior de 1,0 mm que rompe el vacío de la condensación.',
            },
            {
              label: 'Soporte fácil de agarrar',
              text: 'Muescas laterales en U de 40 mm y holgura de 0,80 mm por lado permiten coger un posavasos o toda la pila con una sola mano.',
            },
            {
              label: 'Insignia frontal deslizable',
              text: 'Separar la placa frontal de 64 × 20 mm en una pieza boca abajo reduce los cambios AMS de ~140 a ~8 y transfiere la textura del PEI a las letras.',
            },
          ],
        },
        {
          heading: 'Notas de impresión',
          bullets: [
            {
              label: 'Placa 1 (4 posavasos)',
              text: 'Impresos boca arriba a 0,20 mm (incrustación de 0,80 mm / 4 capas) para compartir solo 4 cambios AMS entre las cuatro piezas.',
            },
            {
              label: 'Placa 2 (Soporte + insignia)',
              text: 'Soporte en PETG negro sólido junto a la insignia boca abajo (Blanco → Verde → Negro). Dejar enfriar la placa por debajo de 35 °C antes de despegar.',
            },
          ],
        },
      ],
    },
    ca: {
      title: 'Sotagots Jorbites',
      summary:
        'Quatre sotagots quadrats de PETG amb canal antidegoteig, acompanyats d’un suport minimalista i una placa frontal lliscant',
      specs: {
        dimensions: '92 × 92 × 5 mm (sotagot) · 101,6 × 103,2 × 25 mm (suport)',
        colors: '2 colors (sotagots) · 3 colors (placa)',
        swaps: '4 canvis (4 sotagots) · ~8 canvis (placa)',
        material: 'PETG negre, blanc mat i verd alvocat mat',
        hardware: 'Taps de silicona Ø 8 mm opcionals',
        supports: 'Cap',
      },
      captions: [
        'Joc complet de 4 sotagots apilats dins el suport amb la placa frontal Jorbites cap per avall',
        'Prova diària a l’escriptori — la vora elevada i el canal de condensació eviten que gots o tasses s’hi enganxin',
      ],
      notes: [
        {
          heading: 'Disseny mecànic',
          intro:
            'Un joc complet de 4 sotagots pensat tant per a tasses calentes com per a gots freds. El PETG aguanta molt millor la temperatura que el PLA mantenint un acabat mat net.',
          bullets: [
            {
              label: 'Canal antidegoteig antisucció',
              text: 'Cada sotagot de 92 × 92 × 5 mm envolta la base central de 78 × 78 mm amb un canal enfonsat de 3,0 mm i una vora exterior d’1,0 mm que trenca el buit de la condensació.',
            },
            {
              label: 'Suport fàcil d’agafar',
              text: 'Oscats laterals en U de 40 mm i una folgança de 0,80 mm per costat permeten agafar un sol sotagot o tota la pila amb una mà.',
            },
            {
              label: 'Placa frontal lliscant',
              text: 'Separar la placa frontal de 64 × 20 mm en una peça cap per avall redueix els canvis AMS de ~140 a ~8 i transfereix la textura PEI a les lletres.',
            },
          ],
        },
        {
          heading: 'Notes d’impressió',
          bullets: [
            {
              label: 'Placa 1 (4 sotagots)',
              text: 'Impresos cap per amunt a 0,20 mm (incrustació de 0,80 mm / 4 capes) per compartir només 4 canvis AMS entre totes quatre peces.',
            },
            {
              label: 'Placa 2 (Suport + placa)',
              text: 'Suport en PETG negre sòlid al costat de la placa cap per avall (Blanc → Verd → Negre). Deixar refredar la base per sota de 35 °C abans de retirar-los.',
            },
          ],
        },
      ],
    },
  },
  keychain: {
    es: {
      title: 'Llavero Jorbites',
      summary:
        'Llavero de PETG de tres colores enrasados impreso boca abajo sobre PEI texturizado para un acabado mate y sin enganches',
      specs: {
        colors: '3 colores (negro, blanco, verde aguacate)',
        swaps: '~8 cambios AMS',
        material: 'PETG negro, blanco mate y verde aguacate mate',
        hardware: 'Anilla partida de 25–30 mm',
        supports: 'Ninguno',
      },
      captions: [
        'Dos llaveros terminados con anillas partidas — incrustación enrasada de 3 colores con bordes traseros achaflanados a 45°',
        'Detalle macro de la textura PEI transferida en la capa 1 y el anillo separador negro de 0,55 mm',
      ],
      notes: [
        {
          heading: 'Diseño mecánico',
          intro:
            'La primera pieza que estableció la receta Jorbites en PETG boca abajo. El logotipo está vectorizado en 13 sólidos OpenCASCADE sin solapes ni huecos para fundirse en una única pieza monolítica de 3,6 mm.',
          bullets: [
            {
              label: 'Detalle en dos zonas con un solo verde',
              text: 'Un aro separador interior de 0,55 mm en PETG negro define el hueso del aguacate sin necesitar un cuarto filamento.',
            },
            {
              label: 'Incrustación opaca de 4 capas',
              text: 'Profundidad de 0,80 mm en blanco y verde que elimina transparencias sobre el cuerpo negro limitando los cambios a las cuatro primeras capas.',
            },
            {
              label: 'Ergonomía de bolsillo',
              text: 'Esquinas redondeadas de 6,5 mm, ojal de Ø 4,6 mm con 3,9 mm de pared sólida y chaflán trasero autoportante de 0,80 mm.',
            },
          ],
        },
        {
          heading: 'Notas de impresión',
          bullets: [
            {
              label: 'Orden de filamentos',
              text: 'Blanco → Verde → Negro en la primera capa para que los colores claros anclen sobre el PEI limpio antes del negro.',
            },
            {
              label: 'Letras pequeñas definidas',
              text: 'Arachne, una sola pared en primera capa, ancho inicial de 0,38 mm, compensación de pata de elefante a 0,0 mm, 25% solape y fondo Hilbert Curve.',
            },
          ],
        },
      ],
    },
    ca: {
      title: 'Clauer Jorbites',
      summary:
        'Clauer de PETG de tres colors enrasats imprès cap per avall sobre PEI texturitzat per a un acabat mat i sense relleus',
      specs: {
        colors: '3 colors (negre, blanc, verd alvocat)',
        swaps: '~8 canvis AMS',
        material: 'PETG negre, blanc mat i verd alvocat mat',
        hardware: 'Anella partida de 25–30 mm',
        supports: 'Cap',
      },
      captions: [
        'Dos clauers acabats amb anelles partides — incrustació enrasada de 3 colors amb vores posteriors xamfranades a 45°',
        'Detall macro de la textura PEI transferida a la capa 1 i l’anell separador negre de 0,55 mm',
      ],
      notes: [
        {
          heading: 'Disseny mecànic',
          intro:
            'La peça base que va establir el flux de treball Jorbites en PETG cap per avall. El logotip està modelat en 13 sòlids OpenCASCADE sense solapaments ni escletxes per fondre’s en una peça monolítica de 3,6 mm.',
          bullets: [
            {
              label: 'Detall en dues zones amb un sol verd',
              text: 'Un anell separador interior de 0,55 mm en PETG negre perfila l’os de l’alvocat sense necessitar un quart filament.',
            },
            {
              label: 'Incrustació opaca de 4 capes',
              text: 'Profunditat de 0,80 mm en blanc i verd que evita transparències sobre el cos negre limitant els canvis a les quatre primeres capes.',
            },
            {
              label: 'Ergonomia de butxaca',
              text: 'Cantonades arrodonides de 6,5 mm, ullet de Ø 4,6 mm amb 3,9 mm de paret sòlida i xamfrà posterior autoportant de 0,80 mm.',
            },
          ],
        },
        {
          heading: 'Notes d’impressió',
          bullets: [
            {
              label: 'Ordre de filaments',
              text: 'Blanc → Verd → Negre a la primera capa perquè els colors clars s’ancorin sobre el PEI net abans del negre.',
            },
            {
              label: 'Lletres petites definides',
              text: 'Arachne, una sola paret a la primera capa, amplada inicial de 0,38 mm, compensació de peu d’elefant a 0,0 mm, 25% solapament i fons Hilbert Curve.',
            },
          ],
        },
      ],
    },
  },
  'trolley-coin': {
    es: {
      title: 'Ficha de carro Jorbites',
      summary:
        'Ficha reutilizable de 1 € de solo 2,5 g con soporte flexible en C para llavero que bloquea en Z sin soportes',
      specs: {
        dimensions: 'Ø 23,15 × 2,30 mm (ficha) · 27,9 × 30,5 × 4,5 mm (soporte)',
        colors: '2 colores (negro, verde aguacate)',
        swaps: '3 cambios AMS (hasta 6× en lote)',
        material: 'PETG negro básico + PETG verde aguacate mate',
        hardware: 'Anilla partida',
        supports: 'Ninguno (labio autoportante a 45°)',
      },
      captions: [
        'Ficha bloqueada dentro del soporte flexible — la ventana de Ø 19 mm enmarca el icono y permite empujarla con un pulgar',
        'Despiece de dos piezas mostrando la ficha de 1 € junto a la ranura de retención biselada a 45°',
      ],
      notes: [
        {
          heading: 'Diseño mecánico',
          intro:
            'Un accesorio ultraligero (~2,5 g completo) dimensionado 0,10 mm por debajo de la moneda oficial de 1 € (Ø 23,25 × 2,33 mm) para deslizarse suavemente en carros de supermercado sin atascarse.',
          bullets: [
            {
              label: 'Retención flexible en C',
              text: 'La boca de 19,8 mm flexiona sobre brazos de PETG de 2,2 mm con ~9 N (~1,7% deformación máxima) logrando un clic firme y seguro en el bolsillo.',
            },
            {
              label: 'Bloqueo axial sin soportes',
              text: 'Una base inferior de 1,0 mm junto con un bisel superior interior a 45° retiene la ficha en ambas caras sin requerir soportes.',
            },
            {
              label: 'Eficiencia en lote de 6',
              text: 'Un lote completo de 6 juegos consume apenas ~15 g de PETG y solo 3 cambios de AMS.',
            },
          ],
        },
        {
          heading: 'Notas de impresión',
          bullets: [
            {
              label: 'Resistencia de los brazos',
              text: 'Laminar con Arachne y 4 perímetros para que los brazos de 2,2 mm sean lazos continuos de PETG.',
            },
            {
              label: 'Precisión dimensional',
              text: 'Compensación de pata de elefante a 0,0 mm y ancho inicial de 0,42–0,45 mm para respetar el diámetro exacto de la ficha.',
            },
          ],
        },
      ],
    },
    ca: {
      title: 'Fitxa de carro Jorbites',
      summary:
        'Fitxa reutilitzable d’1 € de només 2,5 g amb suport flexible en C per a clauer que bloqueja en Z sense suports',
      specs: {
        dimensions: 'Ø 23,15 × 2,30 mm (fitxa) · 27,9 × 30,5 × 4,5 mm (suport)',
        colors: '2 colors (negre, verd alvocat)',
        swaps: '3 canvis AMS (fins a 6× en lot)',
        material: 'PETG negre bàsic + PETG verd alvocat mat',
        hardware: 'Anella partida',
        supports: 'Cap (llavi autoportant a 45°)',
      },
      captions: [
        'Fitxa bloquejada dins el suport flexible — la finestra de Ø 19 mm emmarca la icona i permet empènyer-la amb un polze',
        'Despeçament de dues peces mostrant la fitxa d’1 € al costat de la ranura de retenció bisellada a 45°',
      ],
      notes: [
        {
          heading: 'Disseny mecànic',
          intro:
            'Un accessori ultralleuger (~2,5 g complet) dimensionat 0,10 mm per sota de la moneda oficial d’1 € (Ø 23,25 × 2,33 mm) perquè funcioni suaument en carros de supermercat sense encallar-se.',
          bullets: [
            {
              label: 'Retenció flexible en C',
              text: 'La boca de 19,8 mm flexiona sobre braços de PETG de 2,2 mm amb ~9 N (~1,7% deformació màxima), oferint un clic ferm i segur a la butxaca.',
            },
            {
              label: 'Bloqueig axial sense suports',
              text: 'Una base inferior d’1,0 mm juntament amb un bisell superior interior a 45° reté la fitxa per totes dues cares sense necessitar suports.',
            },
            {
              label: 'Eficiència en lot de 6',
              text: 'Un lot complet de 6 conjunts gasta només ~15 g de PETG i 3 canvis d’AMS.',
            },
          ],
        },
        {
          heading: 'Notes d’impressió',
          bullets: [
            {
              label: 'Resistència dels braços',
              text: 'Laminar amb Arachne i 4 perímetres perquè els braços de 2,2 mm siguin llaços continus de PETG.',
            },
            {
              label: 'Precisió dimensional',
              text: 'Compensació de peu d’elefant a 0,0 mm i amplada inicial de 0,42–0,45 mm per mantenir el diàmetre exacte de la fitxa.',
            },
          ],
        },
      ],
    },
  },
  'phone-stand': {
    es: {
      title: 'Soporte de móvil Jorbites',
      summary:
        'Soporte desmontable de 3 piezas encajables a 60° con elevación antisalpicaduras, paso libre para USB-C y marca visible bajo el teléfono',
      specs: {
        colors: '3 colores (flujo en 2 placas)',
        swaps: '0 cambios (patas) · ~8 cambios (respaldo)',
        material: 'PETG negro, blanco mate y verde aguacate mate',
        hardware: 'Ninguno (encaje plano sin herramientas)',
        supports: 'Ninguno (0% voladizos)',
      },
      captions: [
        'Soporte v1 montado — las dos patas laterales se bloquean a través del respaldo con marca a un ángulo de 60°',
      ],
      notes: [
        {
          heading: 'Diseño mecánico',
          intro:
            'Pensado para seguir recetas en la encimera sin salpicaduras ni cables doblados. Tres paneles planos que se imprimen sin soportes y se montan en segundos sin pegamento.',
          bullets: [
            {
              label: 'Ergonomía en cocina',
              text: 'Inclina móviles y tablets a 60° elevando el dispositivo 31,5 mm sobre la encimera, con un túnel central de 52 mm para cables USB-C trenzados.',
            },
            {
              label: 'Marca siempre visible',
              text: 'El icono verde aguacate ocupa la parte superior y el logotipo blanco Jorbites queda en la base inferior para seguir viéndose con el móvil colocado.',
            },
            {
              label: 'Encaje por gravedad',
              text: 'Dos patas de 4,60 mm atraviesan las ranuras del respaldo y descienden 6,5 mm en un bloqueo sin pegamento.',
            },
          ],
        },
        {
          heading: 'Nota de iteración',
          intro:
            'El uso real de esta v1 inspiró el rediseño v2 monolítico en U (phone-stand-v2 en jorbites/3d-models), que sustituye las dos patas por una base única sin holguras.',
          bullets: [],
        },
        {
          heading: 'Notas de impresión',
          bullets: [
            {
              label: 'Placa 1 (2 patas laterales)',
              text: '100% PETG negro, 3–4 perímetros, 25% relleno Gyroid y 0 cambios AMS.',
            },
            {
              label: 'Placa 2 (Respaldo boca abajo)',
              text: 'Orden Blanco → Verde → Negro a 0,20 mm (incrustación de 0,80 mm), Arachne, fondo Hilbert Curve y compensación de pata de elefante a 0,0 mm.',
            },
          ],
        },
      ],
    },
    ca: {
      title: 'Suport de mòbil Jorbites',
      summary:
        'Suport desmuntable de 3 peces encaixables a 60° amb elevació antiesquitxades, pas lliure per a USB-C i marca visible sota el telèfon',
      specs: {
        colors: '3 colors (flux en 2 plaques)',
        swaps: '0 canvis (potes) · ~8 canvis (respatller)',
        material: 'PETG negre, blanc mat i verd alvocat mat',
        hardware: 'Cap (encaix pla sense eines)',
        supports: 'Cap (0% voladissos)',
      },
      captions: [
        'Suport v1 muntat — les dues potes laterals es bloquegen a través del respatller a un angle de 60°',
      ],
      notes: [
        {
          heading: 'Disseny mecànic',
          intro:
            'Pensat per seguir receptes al taulell de la cuina sense esquitxades ni cables pinçats. Tres panells plans que s’imprimeixen sense suports i es munten en segons sense cola.',
          bullets: [
            {
              label: 'Ergonomia a la cuina',
              text: 'Inclina mòbils i tauletes a 60° elevant el dispositiu 31,5 mm sobre el taulell, amb un túnel central de 52 mm per a cables USB-C trenats.',
            },
            {
              label: 'Marca sempre visible',
              text: 'La icona verd alvocat ocupa la part superior i la marca blanca Jorbites queda a la base inferior perquè continuï visible amb el mòbil posat.',
            },
            {
              label: 'Encaix per gravetat',
              text: 'Dues potes de 4,60 mm travessen les ranures del respatller i baixen 6,5 mm en un bloqueig ferm sense cola.',
            },
          ],
        },
        {
          heading: 'Nota d’iteració',
          intro:
            'L’ús real d’aquesta v1 va inspirar el redisseny v2 monolític en U (phone-stand-v2 a jorbites/3d-models), que substitueix les dues potes per una base única sense joc lateral.',
          bullets: [],
        },
        {
          heading: 'Notes d’impressió',
          bullets: [
            {
              label: 'Placa 1 (2 potes laterals)',
              text: '100% PETG negre, 3–4 perímetres, 25% farcit Gyroid i 0 canvis AMS.',
            },
            {
              label: 'Placa 2 (Respatller cap per avall)',
              text: 'Ordre Blanc → Verd → Negre a 0,20 mm (incrustació de 0,80 mm), Arachne, fons Hilbert Curve i compensació de peu d’elefant a 0,0 mm.',
            },
          ],
        },
      ],
    },
  },
};

export interface LocalizedProjectData {
  title: string;
  summary: string;
  specs: ProjectEntry['data']['specs'];
  images: ProjectEntry['data']['images'];
  video?: ProjectEntry['data']['video'];
  notes?: LocalizedNoteSection[];
}

export function getLocalizedProject(project: ProjectEntry, locale: Locale): LocalizedProjectData {
  const { data, id } = project;
  if (locale === DEFAULT_LOCALE) {
    return {
      title: data.title,
      summary: data.summary,
      specs: data.specs,
      images: data.images,
      video: data.video,
    };
  }

  const override = PROJECT_TRANSLATIONS[id]?.[locale];
  if (!override) {
    return {
      title: data.title,
      summary: data.summary,
      specs: data.specs,
      images: data.images,
      video: data.video,
    };
  }

  return {
    title: override.title ?? data.title,
    summary: override.summary ?? data.summary,
    specs: {
      ...data.specs,
      ...override.specs,
    },
    images: data.images.map((img, idx) => ({
      ...img,
      caption: override.captions?.[idx] ?? img.caption,
    })),
    video: data.video
      ? {
          ...data.video,
          caption: override.videoCaption ?? data.video.caption,
        }
      : undefined,
    notes: override.notes,
  };
}
