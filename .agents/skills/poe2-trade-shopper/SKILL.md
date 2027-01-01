---
name: poe2-trade-shopper
description: >-
  Use this skill when the user wants to convert Path of Exile 2 currency at live exchange
  rates, price-check items, or search pathofexile2.com/trade for upgrades within a budget
  and platform rules (such as Instant Buyout on PS5/Xbox).
---

# PoE2 Trade Shopper

Convierte la currency en vivo y encuentra compras concretas en el Trade oficial sin malgastar reservas.

## Pasos

1. **Cargar perfil y reglas de presupuesto**:
   - Lee `profiles/active.yaml` y el YAML del perfil activo.
   - Toma `player.platform`, `character.league`, `character.level`, `currency.balances`, `currency.budget_rules`, `build.key_rules_and_traps` y `equipment.pending_replacements`.

2. **Obtener tasas en vivo y calcular presupuesto líquido**:
   - Consulta el MCP pasando siempre `league = character.league`:
     - `poe2_currency_prices` y `poe2_currency_check` para tasas `Divine ↔ Exalted ↔ Chaos`, además de `Artificer's Orb` y las Runas / Soul Cores necesarias si evalúas abrir sockets.
     - `poe2_item_price` para referencias de únicos.
   - Si el MCP no está disponible o falla para la liga activa, consulta `poe2scout.com` o `poe.ninja/poe2` como respaldo.
   - Convierte el saldo **líquido** a Exalted Orbs respetando estrictamente las reservas protegidas (por ejemplo, Divines reservados para fases de nivel superior).

3. **Aplicar filtros obligatorios antes de buscar**:
   - **Liga**: usar exactamente `character.league`.
   - **Plataforma consola (`PS5` / `Xbox`)**: exigir siempre **Instant Buyout / Merchant Tabs** (`Trade` asíncrono/compra directa) y evitar listados manuales por whisper salvo petición explícita.
   - **Nivel**: filtrar `Required Level <= character.level` (salvo que el usuario pida pre-compra para futuros niveles).
   - **Trampas de sinergia**: excluir bases, únicos o corrupciones prohibidas por `build.key_rules_and_traps`.
   - **Estado `Corrupted` (ignorar por defecto)**: no repliques si un ítem de ejemplo en la guía aparece como `Corrupted` o no; deja el filtro `Corrupted` **sin restringir** por defecto. Prioriza siempre características, mods, atributos, sockets actuales y precio. Solo filtra `Corrupted: No` cuando vayas a **modificar** el ítem después de comprarlo (abrir sockets con `Artificer's Orb`, subir calidad, craftear o aplicar anoint/enchant) porque esa vía salga más barata o mejor en total.
   - **Prioridad defensiva**: consulta `verified_in_game.resistances` y atributos confirmados en el perfil para priorizar los mods que realmente faltan al buscar ítems raros.
   - **Precio máximo**: respetar el presupuesto líquido disponible (y el tope por slot si se define).

4. **Buscar y curar opciones en `pathofexile2.com/trade` (redirige a `pathofexile.com/trade2`)**:
   - **Regla de subagentes**: puedes consultar las tasas de mercado (`poe2_currency_prices` / `poe2_currency_check` o un subagente `research`) en paralelo mientras `browser` prepara los filtros, pero usa máximo **1 instancia simultánea** de `browser` en Trade (búsquedas secuenciales ordenadas) para evitar rate-limits (HTTP 429) y CAPTCHAs.
   - Evalúa las mejores opciones por relación calidad/precio, verificando atributos requeridos, sockets/corrupciones y resistencias.
   - **Captura de enlaces exactos**: después de aplicar todos los filtros en cada búsqueda, copia siempre la **URL exacta de la barra de direcciones** (ej. `https://www.pathofexile.com/trade2/search/poe2/<League>/<query_id>`), junto con el nombre exacto del ítem y el usuario vendedor (handle), para poder localizar la publicación sin ambigüedad.
   - **Optimización con Sockets (`Artificer's Orb`) + Runas / Soul Cores**:
     - No descartes ítems **no corruptos** (o con sockets vacíos) más baratos solo porque les falte un poco de resistencia, atributo o defensa si abrir un socket con `Artificer's Orb` y poner una Runa o Soul Core cubre esa brecha. Un ítem `Corrupted` también es totalmente válido (y a menudo más barato) si ya trae los stats y sockets necesarios.
     - **Checklist obligatorio antes de recomendar abrir sockets con `Artificer's Orb`**:
       1. **Estado modificable**: confirma que el ítem **NO** sea `Corrupted` ni `Mirrored` (si lo es, no admite sockets nuevos; solo cuentan los que ya tiene).
       2. **Clase elegible**: confirma que el tipo de ítem acepta `Artificer's Orb` (NO aplica a **Rings, Amulets, Belts, Quivers, Charms, Flasks ni Jewels**). Para clases especiales o únicos con reglas particulares (ej. Focus, Wand, Sceptre o únicos especiales), verifícalo antes con `poe2_wiki_search` / `poe2_db_lookup`.
       3. **Capacidad disponible (`sockets actuales < tope estándar`)**: comprueba cuántos sockets tiene ya el ítem frente al máximo normal de `Artificer's Orb` (**máx. 2** en Body Armour y armas de 2 manos; **máx. 1** en Helmets, Gloves, Boots, Shields/Bucklers y armas de 1 mano). Nunca sugieras abrir un socket en un ítem que ya alcanzó su tope.
       4. **Comparación de costo real**: compara `ítem + Artificer's Orb(s) + Runa/Soul Core` contra comprar un ítem (corrupto o no) que ya venga con los stats/sockets cerrados, y recomienda la opción más rentable dentro del presupuesto.

5. **Presentar propuesta de compra (SIN ejecutar compras)**:
   - Devuelve una **única tabla Markdown** donde el enlace exacto vaya **siempre incluido en su propia columna** en cada fila (nunca separado en una lista debajo de la tabla):

     | Slot / Ítem (Vendedor) | Mods clave / Sockets / Corrupción / Lv | Tipo | Precio (+ extra socket/runa) | Enlace exacto |
     | --- | --- | --- | --- | --- |
     | ... | ... | `Instant Buyout` / `Whisper` | ... | `[Ver en Trade](<url_exacta>)` |

   - **Regla de enlaces exactos**: cada `[Ver en Trade](...)` debe ser la URL literal devuelta por la búsqueda ejecutada (`.../trade2/search/poe2/<League>/<query_id>` con todos los filtros aplicados). **Prohibido** usar enlaces genéricos (como `https://pathofexile2.com/trade`) o inventar/adivinar IDs de consulta. Si no se pudo obtener la URL exacta, indícalo explícitamente en esa celda en lugar de inventar un enlace.
   - Incluye siempre al final un bloque **`Resumen Antes → Después`**:
     - **Currency**: saldo inicial → gasto total (ítems + `Artificer's Orb`/Runas si aplican) → saldo final (confirmando que las reservas protegidas siguen intactas).
     - **Cambios exactos** (usando `verified_in_game` si está completo, o delta directo pieza vs pieza): resistencias (Fire/Cold/Lightning/Chaos), atributos, Spirit y stats clave ya sumando las Runas/Soul Cores recomendadas.
     - **Impacto estimado en DPS/supervivencia**: distingue siempre explícitamente qué cifras son **exactas** y cuáles son **estimadas** (nunca inventes un `%` exacto de DPS total sin cálculo de PoB2).
   - **Regla estricta**: nunca hagas clic en `Secure Item`, `Whisper`, `Direct Whisper` ni completes transacciones sin confirmación explícita del usuario.
