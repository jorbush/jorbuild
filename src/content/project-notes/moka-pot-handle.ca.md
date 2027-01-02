---
---

> Com el mànec trencat d’una cafetera italiana va esdevenir un projecte iteratiu de CAD obert — amb galgues de prova de 10 minuts, metrologia òptica sobre l’espiga trencada, enginyeria tèrmica per a fogó de gas i un recanvi octogonal en PETG imprès sense suports en una Bambu Lab A1.

## El problema: una cafetera clàssica amb el mànec partit

Les cafeteres italianes d’alumini duren dècades, just fins que el mànec de baquelita es trenca arran del suport fos. Això mateix va passar amb aquesta cafetera octogonal blau cobalt de 9 tasses: continuava fent un cafè boníssim mentre el tros trencat del mànec original quedava encaixat dins el canal en U sota la frontissa de la tapa.

| Vista superior i frontissa de la tapa                                                                    | Tros trencat encaixat dins el canal en U                                                                          |
| :------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| ![Vista superior de la frontissa de la cafetera](../../assets/projects/moka-pot-handle/01-lid-hinge.jpg) | ![Resta de baquelita trencada dins el suport d’alumini](../../assets/projects/moka-pot-handle/03-broken-stub.jpg) |

L’objectiu era pràctic i condicionat per l’ús real:

- **Reparar-la amb el filament disponible a casa:** **PETG** negre en una **Bambu Lab A1** (`0.4 mm`, placa PEI texturitzada), sense comprar filaments exòtics d’alta temperatura per a una sola peça.
- **Resistir l’ús diari en fogó de gas:** El PETG estàndard s’estova al voltant dels `75–85 °C`, mentre el dipòsit superior d’alumini s’acosta als `~95–100 °C` i els gasos que pugen per la base són molt més calents.
- **CAD paramètric i obert:** Programat en Python amb **Build123d / OpenCASCADE**, exportant `.step`, `.stl` estancs i plaques `.3mf` llestes per laminar a Bambu Studio.

---

## Fase 1: mides inicials i restriccions d’enginyeria

Abans d’extreure el tros trencat es van prendre les primeres mides per l’exterior del suport d’alumini:

- **Alçada de la cambra octogonal superior:** `103 mm` (cafetera de 9 tasses)
- **Alçada del canal en U:** `21 mm`
- **Amplada interior de la ranura:** `~4–5 mm` (`4.5 mm` a l’esbós inicial)
- **Passador de frontissa:** `~Ø 2 mm`, mesurat `~4 mm` des de la vora superior exterior i `~5 mm` cap endins

| Esbós inicial de la ranura                                                                    | Esbós inicial de la posició del passador                                                  |
| :-------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| ![Esbós de dimensions de la ranura](../../assets/projects/moka-pot-handle/04-sketch-slot.png) | ![Esbós de posició del passador](../../assets/projects/moka-pot-handle/05-sketch-pin.png) |

### Per què una sola peça hauria fallat

Dissenyar un mànec de cafetera per a FDM en PETG planteja de seguida un dilema clàssic d’orientació:

1. **Imprimir en vertical** deixa les unions febles entre capes Z horitzontalment a través del coll i del forat del passador, just al pla de màxima flexió en aixecar `~1.2 kg` de cafè bullent.
2. **Imprimir de costat un mànec massís de `15 mm`** alinea les fibres XY amb la càrrega, però deixa l’espiga central de `4.2 mm` flotant `~5 mm` a l’aire, obligant a posar suports just a la superfície d’ajust més crítica.

### L’arquitectura: 3 peces encaixades, `0.0%` voladissos i fibres XY contínues

En lloc de lluitar contra l’orientació d’impressió, el disseny es va dividir en **tres peces sense suports**:

1. **`01_core_tang` (Nucli estructural d’espiga completa):** S’imprimeix **100% pla sobre la base** (`6` perímetres = fibres XY contínues sense talls envoltant el forat del passador, el coll i `74.5 mm` cap avall).
2. **`02_grip_sleeve` (Funda octogonal de 8 cares):** S’imprimeix **dreta sobre la base plana eixamplada** (`0.0%` voladissos), replicant les 8 facetes del cos i del pom de la tapa. Una osca frontal en U fa topall mecànic directe sota el coll del nucli per treballar a compressió en aixecar la cafetera.
3. **`03_lock_pin` (Passador transversal en rombe de `4.0 mm` a 45°):** S’imprimeix pla i entra per un forat romboïdal girat `45°` prop de l’extrem inferior fred (`~75 mm` lluny del suport metàl·lic). Com que les parets superiors estan a `45°`, el forat horitzontal s’imprimeix autoportant i bloqueja la funda a doble tallant.

Per protegir el PETG davant el **fogó de gas**, la geometria inclou tres mesures tèrmiques:

- **Distància elevada sobre la caldera:** El pom inferior acaba **`~18–19 mm` per sobre de la cintura de `103 mm`**, fora del flux ascendent d’aire calent.
- **Coll ventilat amb trencament tèrmic:** Una finestra arrodonida de `15.5 × 5.6 mm` redueix un ~34% la secció directa de conducció tèrmica mantenint cordons superior i inferior de `~5.0 mm`.
- **Doble paret d’aïllament:** La unió entre el nucli intern i la funda octogonal afegeix una barrera tèrmica extra per mantenir la mà freda en servir.

---

## Fase 2: CAD v1 i el truc de les galgues de 10 minuts

En comptes d’arriscar ~30 g de PETG i una hora d’impressió amb mesures externes prèvies a l’extracció, `generate_moka_pot_handle.py` va generar una petita **placa de galgues de prova de 10 minuts** (`4.2 mm`, `4.4 mm` i `4.6 mm` marcades amb 1, 2 o 3 punts).

### Per què les galgues de 10 minuts van salvar tot el projecte

Un cop tret el passador d’acer original (`Ø 2.4 mm`) i extret el tros de baquelita trencada, provar les galgues v1 va revelar **cinc realitats ocultes** impossibles de veure des de fora:

| Desmuntatge i espiga original                                                                             | Canal net (esglaó intern)                                                                         | Prova amb galga v1 de 4.2 mm                                                                                 |
| :-------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------- |
| ![Espiga original extreta i passador d’acer](../../assets/projects/moka-pot-handle/06-extracted-tang.jpg) | ![Canal buit d’alumini vist per darrere](../../assets/projects/moka-pot-handle/08-empty-slot.jpg) | ![Galga v1 de 4.2 mm inserida al suport inclinat](../../assets/projects/moka-pot-handle/12-v1-gauge-fit.jpg) |

1. **Gruix exacte de la ranura (`4.20 mm`):** Ni la galga de `4.40 mm` ni la de `4.60 mm` hi van entrar — **només va encaixar la de `4.20 mm` (1 punt).**
2. **Esglaó intern d’alumini fos (`21 mm` vs `18 mm`):** L’interior del canal té un rebaix superior de `3 mm` (`10 mm` de profunditat a dalt i `11 mm` als `18 mm` inferiors). El morro recte de la v1 feia topall abans d’arribar al fons.
3. **Sostre d’alumini de `~2.0 mm`:** Mesurar `4 mm` des de la vora superior exterior amagava un pont de `~2.0 mm`, deixant el centre del passador a `3.45 mm` de la vora superior de l’espiga (`1.55 mm` més amunt del que estimava la v1).
4. **Diàmetre real del forat:** El forat CAD de `Ø 2.25 mm` es va encongir fins a `~1.95 mm` amb broquet de `0.4 mm`, mentre la peça original feia `~2.50 mm` reals — calia **`Ø 2.85 mm`** en CAD per a un pas suau.
5. **Inclinació del suport de `10.5°`:** El canal en U és perpendicular a la paret cònica octogonal de la cafetera, inclinant-se `~10.5°` respecte a la vertical. Sense compensar-ho en CAD, tot el coll hauria caigut `10.5°` cap avall.

| Cotes sobre l’espiga original                                                                           | Comparació òptica al costat de la galga v1                                                                              |
| :------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------- |
| ![Mesures de l’espiga original extreta](../../assets/projects/moka-pot-handle/07-tang-measurements.jpg) | ![Espiga de baquelita comparada amb la galga v1 impresa](../../assets/projects/moka-pot-handle/13-tang-vs-v1-gauge.jpg) |

Fotografiar l’espiga trencada al costat de la galga v1 acabada d’imprimir (`20.50 × 23.20 mm` exactes en CAD) va convertir la càmera del mòbil en un comparador òptic (`0.02705 mm/px`, `0.6%` de precisió), fixant l’esglaó frontal (`9.6 / 10.8 mm`), l’angle d’`11°`, el diàmetre original de `Ø 2.50 mm` i el centre del passador `(3.45 mm↓, 4.85 mm←)` dins de `±0.15 mm`.

---

## Fase 3: calibratge v2 i galga enrasada al primer intent

Cada troballa va passar directament a les constants paramètriques de `generate_moka_pot_handle.py`:

- `TANG_THICK = 4.20 mm` (21 capes exactes a `0.20 mm`)
- `TANG_DEPTH_TOP = 9.60 mm` (`3.5 mm` esglaó) → `TANG_DEPTH_BOT = 10.80 mm` (`17.1 mm` morro inferior)
- `PIN_HOLE_DIAM = 2.85 mm` a `3.45 mm` sota la vora superior de l’espiga i `4.85 mm` des de la boca
- `BRACKET_TILT_DEG = 10.5°` integrat a l’espiga perquè el coll ventilat surti **100% horitzontal**, amb `GRIP_ANGLE_DEG = 6.0°` i **`19.0 mm` de marge sobre la cintura de la caldera**
- Validat amb B-Rep OpenCASCADE, escombrat lineal de muntatge i DFM FDM: **`3/3` sòlids vàlids, `0.0 mm³` interferència, `0.0%` voladissos, `> 115°` d’obertura de tapa**.

| Verificació tècnica i tèrmica v2 (4 panells)                                                      | Previsualització 3D B-Rep v2                                                                            |
| :------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------ |
| ![Render tècnic v2 de 4 panells](../../assets/projects/moka-pot-handle/cad-inspection-render.png) | ![Vista prèvia 3D B-Rep sobre cafetera blava](../../assets/projects/moka-pot-handle/cad-3d-preview.png) |

Una galga de verificació v2 de 7 minuts (`4.2 g` de PETG) va confirmar l’ajust a la primera:

![Galga esglaonada v2 de 4.2 mm encaixada arran amb el passador d’acer posat](../../assets/projects/moka-pot-handle/14-v2-gauge-flush.jpg)

Completament arran a dalt i a baix, zero joc i el passador original entrant sense esforç.

---

## Fase 4: impressió final, muntatge i retorn al cafè diari

Amb l’encaix verificat a la dècima de mil·límetre, la placa completa v2 (`moka_pot_handle_v2_bambu_A1.3mf`, `~26.7 g` de PETG negre, `0` suports, `6` perímetres, `40%` farcit Gyroid) va sortir de la Bambu Lab A1 llesta per muntar.

| 1. Nucli d’espiga completa fixat a la cafetera                                                                           | 2. Funda octogonal i passador romboïdal enrasat                                                                 |
| :----------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| ![Nucli PETG fixat amb passador abans de posar la funda](../../assets/projects/moka-pot-handle/moka-pot-core-pinned.jpg) | ![Detall lateral del mànec negre mat muntat](../../assets/projects/moka-pot-handle/moka-pot-handle-closeup.jpg) |

| 3. Vista posterior 3/4 a joc amb la cafetera i el pom                                                                   | 4. Acabada i fent cafè de nou                                                                                           |
| :---------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| ![Vista posterior 3/4 mostrant les 8 facetes del mànec](../../assets/projects/moka-pot-handle/moka-pot-handle-rear.jpg) | ![Foto completa de la cafetera de 9 tasses rescatada](../../assets/projects/moka-pot-handle/moka-pot-finished-hero.jpg) |

En comparar la foto acabada amb la previsualització CAD de la Fase 3:

- La **compensació de `10.5°`** deixa el coll ventilat totalment horitzontal.
- La **funda octogonal de 8 cares** replica les arestes de l’alumini blau i del pom negre com una millora de fàbrica.
- El **passador romboïdal a 45°** queda enrasat prop del topall inferior sense cola ni cargols.
- Com que és modular, si després de mesos d’ús amb gas el nucli de `4.2 mm` arribés a fatigar-se, n’hi ha prou amb reimprimir els `~6.2 g` de l’espiga conservant la mateixa funda octogonal.

---

## Aprenentatges per a futures reparacions impreses en 3D

1. **Imprimir sempre una galga de 10 minuts abans de la peça definitiva.** Gastar `~5–6 g` de filament va destapar un esglaó intern ocult, un sostre de `2.0 mm`, un angle de `10.5°` i `0.6 mm` de diferència al forat abans d’imprimir el mànec sencer.
2. **Fer servir la galga fallida com a referència òptica.** Fotografiar la peça trencada al costat d’una peça impresa amb cotes CAD conegudes converteix el mòbil en un comparador submil·limètric.
3. **Dissenyar l’orientació dins l’arquitectura.** Dividir un voladís estructural en nucli pla + funda vertical + passador a 45° dona fibres XY contínues on la tensió és màxima i `0.0%` de suports.
4. **Respectar els límits tèrmics del material.** El PETG no iguala els `200 °C` de la baquelita, de manera que la clau és elevar l’empunyadura sobre la caldera, ventilar el coll, maximitzar els perímetres sòlids i mantenir la flama estrictament sota la base.
