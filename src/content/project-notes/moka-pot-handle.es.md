---
---

> Cómo el mango roto de una cafetera italiana se convirtió en un proyecto iterativo de CAD open-source — con galgas de prueba de 10 minutos, metrología óptica sobre la espiga rota, ingeniería térmica para fuego de gas y un repuesto octogonal en PETG impreso sin soportes en una Bambu Lab A1.

## El problema: una cafetera clásica con el mango partido

Las cafeteras italianas de aluminio duran décadas, justo hasta que el mango de baquelita se parte a ras del soporte fundido. Eso mismo ocurrió con esta cafetera octogonal azul cobalto de 9 tazas: seguía haciendo un café estupendo, mientras el trozo roto del mango original quedaba atrapado dentro del canal en U bajo la bisagra de la tapa.

| Vista superior y bisagra de la tapa                                                                    | Trozo roto atrapado dentro del canal en U                                                                           |
| :----------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------ |
| ![Vista superior de la bisagra de la cafetera](../../assets/projects/moka-pot-handle/01-lid-hinge.jpg) | ![Resto de baquelita rota dentro del soporte de aluminio](../../assets/projects/moka-pot-handle/03-broken-stub.jpg) |

El objetivo era práctico y estaba acotado por el entorno real:

- **Repararla con el filamento que ya había en casa:** **PETG** negro en una **Bambu Lab A1** (`0.4 mm`, placa PEI texturizada), sin comprar filamentos exóticos de alta temperatura para una sola pieza.
- **Resistir el uso diario en fogón de gas:** El PETG estándar empieza a ablandarse en torno a `75–85 °C`, mientras el depósito superior de aluminio ronda `~95–100 °C` y los gases que suben por la base son mucho más calientes.
- **CAD paramétrico y abierto:** Escrito en Python con **Build123d / OpenCASCADE**, exportando `.step`, `.stl` estancos y placas `.3mf` listas para laminar en Bambu Studio.

---

## Fase 1: medidas iniciales y restricciones de ingeniería

Antes de extraer el trozo partido se tomaron las primeras medidas por el exterior del soporte de aluminio:

- **Altura de la cámara octogonal superior:** `103 mm` (cafetera de 9 tazas)
- **Altura del canal en U:** `21 mm`
- **Anchura interior de la ranura:** `~4–5 mm` (`4.5 mm` en el boceto inicial)
- **Pasador de bisagra:** `~Ø 2 mm`, medido `~4 mm` desde el borde superior exterior y `~5 mm` hacia el interior

| Boceto inicial de la ranura                                                                     | Boceto inicial de la posición del pasador                                                  |
| :---------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| ![Boceto de dimensiones de la ranura](../../assets/projects/moka-pot-handle/04-sketch-slot.png) | ![Boceto de posición del pasador](../../assets/projects/moka-pot-handle/05-sketch-pin.png) |

### Por qué una pieza única habría fallado

Diseñar un mango de cafetera para FDM en PETG plantea enseguida un dilema clásico de orientación:

1. **Imprimir en vertical** coloca las uniones débiles entre capas Z horizontalmente a través del cuello y el taladro del pasador, justo en el plano de máxima flexión al levantar `~1.2 kg` de café hirviendo.
2. **Imprimir de costado un mango macizo de `15 mm`** alinea las fibras XY con la carga, pero deja la espiga central de `4.2 mm` flotando `~5 mm` en el aire, obligando a usar soportes justo en la superficie de ajuste más crítica.

### La arquitectura: 3 piezas encajadas, `0.0%` voladizos y fibras XY continuas

En lugar de pelear contra la orientación de impresión, el mango se dividió en **tres piezas sin soportes**:

1. **`01_core_tang` (Núcleo estructural de espiga completa):** Se imprime **100% plano sobre la cama** (`6` perímetros = fibras XY continuas sin cortes alrededor del taladro del pasador, el cuello y `74.5 mm` hacia abajo).
2. **`02_grip_sleeve` (Funda octogonal de 8 caras):** Se imprime **de pie sobre su base plana ensanchada** (`0.0%` voladizos), replicando las 8 facetas del cuerpo y del pomo de la tapa. Una muesca frontal en U hace tope mecánico directo bajo el cuello del núcleo para trabajar a compresión al levantar la cafetera.
3. **`03_lock_pin` (Pasador transversal en rombo de `4.0 mm` a 45°):** Se imprime plano y entra en un orificio romboidal girado `45°` cerca del extremo inferior frío (`~75 mm` lejos del soporte metálico). Al estar las paredes superiores a `45°`, el taladro horizontal se imprime autoportante sin descolgarse y bloquea la funda a doble cortadura.

Para proteger el PETG frente al **fuego de gas**, la geometría incorpora tres medidas térmicas:

- **Holgura elevada sobre la caldera:** El pomo inferior termina **`~18–19 mm` por encima de la costura de `103 mm`**, fuera de la columna de calor ascendente.
- **Cuello ventilado con rotura térmica:** Una ventana redondeada de `15.5 × 5.6 mm` recorta un ~34% la sección directa de conducción térmica manteniendo cordones superior e inferior de `~5.0 mm`.
- **Doble pared de aislamiento:** La interfaz entre el núcleo interno y la funda octogonal añade una barrera térmica extra para mantener la mano fría al servir.

---

## Fase 2: CAD v1 y el truco de las galgas de 10 minutos

En lugar de arriesgar ~30 g de PETG y una hora de impresión con medidas externas previas a la extracción, `generate_moka_pot_handle.py` generó una pequeña **placa de galgas de prueba de 10 minutos** (`4.2 mm`, `4.4 mm` y `4.6 mm` marcadas con 1, 2 o 3 puntos).

### Por qué las galgas de 10 minutos salvaron todo el proyecto

Una vez extraído el pasador de acero original (`Ø 2.4 mm`) y liberado el trozo de baquelita rota, probar las galgas v1 destapó **cinco detalles ocultos** imposibles de ver desde fuera:

| Desmontaje y espiga original                                                                                | Canal limpio (escalón interno)                                                                       | Prueba con galga v1 de 4.2 mm                                                                                      |
| :---------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| ![Espiga original extraída y pasador de acero](../../assets/projects/moka-pot-handle/06-extracted-tang.jpg) | ![Canal vacío de aluminio visto por detrás](../../assets/projects/moka-pot-handle/08-empty-slot.jpg) | ![Galga v1 de 4.2 mm insertada en el soporte inclinado](../../assets/projects/moka-pot-handle/12-v1-gauge-fit.jpg) |

1. **Espesor exacto de la ranura (`4.20 mm`):** Ni la galga de `4.40 mm` ni la de `4.60 mm` entraron — **solo encajó la de `4.20 mm` (1 punto).**
2. **Escalón interno de aluminio fundido (`21 mm` frente a `18 mm`):** El interior del canal tiene un rebaje superior de `3 mm` (`10 mm` de profundidad arriba y `11 mm` en los `18 mm` inferiores). La nariz recta de la v1 hacía tope antes de llegar al fondo.
3. **Techo de aluminio de `~2.0 mm`:** Medir `4 mm` desde el borde superior exterior ocultaba un puente de `~2.0 mm`, dejando el centro del pasador a `3.45 mm` del borde superior de la espiga (`1.55 mm` más arriba de lo estimado en v1).
4. **Diámetro real del taladro:** El taladro CAD de `Ø 2.25 mm` encogió hasta `~1.95 mm` con boquilla de `0.4 mm`, mientras la pieza original medía `~2.50 mm` reales — así que en CAD hacía falta **`Ø 2.85 mm`** para un paso limpio.
5. **Inclinación del soporte de `10.5°`:** El canal en U es perpendicular a la pared cónica octogonal de la cafetera, inclinándose `~10.5°` respecto a la vertical. Sin compensarlo en CAD, todo el cuello habría caído hacia abajo `10.5°`.

| Medidas sobre la espiga original                                                                        | Comparación óptica junto a la galga v1                                                                                  |
| :------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------- |
| ![Cotas de la espiga original extraída](../../assets/projects/moka-pot-handle/07-tang-measurements.jpg) | ![Espiga de baquelita comparada con la galga v1 impresa](../../assets/projects/moka-pot-handle/13-tang-vs-v1-gauge.jpg) |

Fotografiar la espiga rota junto a la galga v1 recién impresa (`20.50 × 23.20 mm` exactos en CAD) convirtió la cámara del móvil en un comparador óptico (`0.02705 mm/px`, `0.6%` de precisión), fijando el escalón frontal (`9.6 / 10.8 mm`), el ángulo de `11°`, el diámetro original de `Ø 2.50 mm` y el centro del pasador `(3.45 mm↓, 4.85 mm←)` dentro de `±0.15 mm`.

---

## Fase 3: calibración v2 y galga enrasada al primer intento

Cada hallazgo pasó directamente a las constantes paramétricas de `generate_moka_pot_handle.py`:

- `TANG_THICK = 4.20 mm` (21 capas exactas a `0.20 mm`)
- `TANG_DEPTH_TOP = 9.60 mm` (`3.5 mm` escalón) → `TANG_DEPTH_BOT = 10.80 mm` (`17.1 mm` nariz inferior)
- `PIN_HOLE_DIAM = 2.85 mm` a `3.45 mm` bajo el borde superior de la espiga y `4.85 mm` desde la boca
- `BRACKET_TILT_DEG = 10.5°` integrado en la espiga para que el cuello ventilado salga **100% horizontal**, con `GRIP_ANGLE_DEG = 6.0°` y **`19.0 mm` de despeje sobre la cintura de la caldera**
- Validado con B-Rep OpenCASCADE, barrido lineal de montaje y DFM FDM: **`3/3` sólidos válidos, `0.0 mm³` interferencia, `0.0%` voladizos, `> 115°` de apertura de tapa**.

| Verificación técnica y térmica v2 (4 paneles)                                                      | Previsualización 3D B-Rep v2                                                                           |
| :------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| ![Render técnico v2 de 4 paneles](../../assets/projects/moka-pot-handle/cad-inspection-render.png) | ![Vista previa 3D B-Rep sobre cafetera azul](../../assets/projects/moka-pot-handle/cad-3d-preview.png) |

Una galga de verificación v2 de 7 minutos (`4.2 g` de PETG) confirmó el ajuste a la primera:

![Galga escalonada v2 de 4.2 mm encajada al ras con el pasador de acero puesto](../../assets/projects/moka-pot-handle/14-v2-gauge-flush.jpg)

Completamente a ras arriba y abajo, cero holgura y el pasador original entrando sin esfuerzo.

---

## Fase 4: impresión final, montaje y vuelta al café diario

Con el ajuste verificado a la décima de milímetro, la placa completa v2 (`moka_pot_handle_v2_bambu_A1.3mf`, `~26.7 g` de PETG negro, `0` soportes, `6` perímetros, `40%` relleno Gyroid) salió de la Bambu Lab A1 lista para montar.

| 1. Núcleo de espiga completa fijado a la cafetera                                                                           | 2. Funda octogonal y pasador romboidal enrasado                                                                    |
| :-------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| ![Núcleo PETG fijado con pasador antes de colocar la funda](../../assets/projects/moka-pot-handle/moka-pot-core-pinned.jpg) | ![Detalle lateral del mango negro mate montado](../../assets/projects/moka-pot-handle/moka-pot-handle-closeup.jpg) |

| 3. Vista trasera 3/4 a juego con la cafetera y el pomo                                                                 | 4. Terminada y preparando café de nuevo                                                                                |
| :--------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| ![Vista trasera 3/4 mostrando las 8 facetas del mango](../../assets/projects/moka-pot-handle/moka-pot-handle-rear.jpg) | ![Foto completa de la cafetera de 9 tazas rescatada](../../assets/projects/moka-pot-handle/moka-pot-finished-hero.jpg) |

Al comparar la foto terminada con la previsualización CAD de la Fase 3:

- La **compensación de `10.5°`** deja el cuello ventilado perfectamente horizontal.
- La **funda octogonal de 8 caras** replica las aristas del aluminio azul y del pomo negro como si fuera una mejora de fábrica.
- El **pasador romboidal a 45°** queda enrasado junto al tope inferior sin necesidad de pegamento ni tornillería.
- Al ser modular, si tras meses de uso en gas el núcleo de `4.2 mm` llega a fatigarse, basta reimprimir los `~6.2 g` de la espiga conservando la misma funda octogonal.

---

## Aprendizajes para futuras reparaciones impresas en 3D

1. **Imprimir siempre una galga de 10 minutos antes de la pieza definitiva.** Gastar `~5–6 g` de filamento destapó un escalón interior oculto, un techo de `2.0 mm`, un ángulo de `10.5°` y `0.6 mm` de diferencia en el taladro antes de imprimir el mango completo.
2. **Usar la galga fallida como referencia óptica.** Fotografiar la pieza rota junto a una pieza impresa de cotas CAD conocidas convierte el móvil en un comparador submilimétrico.
3. **Diseñar la orientación dentro de la arquitectura.** Dividir un voladizo estructural en núcleo plano + funda vertical + pasador a 45° aporta fibras XY continuas donde la tensión es máxima y `0.0%` de soportes.
4. **Respetar los límites térmicos del material.** El PETG no iguala los `200 °C` de la baquelita, así que la clave está en elevar el agarre sobre la caldera, ventilar el cuello, maximizar los perímetros sólidos y mantener la llama estrictamente bajo la base.
