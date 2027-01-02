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

2. **Obtener tasas en vivo y calcular poder de compra real**:
   - Consulta el MCP pasando siempre `league = character.league`:
     - `poe2_currency_prices` y `poe2_currency_check` para tasas `Divine ↔ Exalted ↔ Chaos` (y cualquier otra divisa que reporte el jugador), además de `Artificer's Orb` y las Runas / Soul Cores necesarias si evalúas abrir sockets.
     - `poe2_item_price` para referencias de únicos.
   - Si el MCP no está disponible o falla para la liga activa, consulta `poe2scout.com` o `poe.ninja/poe2` como respaldo.
   - Calcula el **poder de compra total** sumando todas las divisas reportadas en una misma unidad comparable (equivalente en Exalted, Chaos y Divine), separando claramente el **saldo líquido disponible** de las **reservas protegidas** (`budget_rules`).
   - Al comparar listados de Trade en distintas divisas (`Divine` vs `Exalted` vs `Chaos`), **normaliza siempre el precio real** a una misma unidad según las tasas en vivo.

3. **Aplicar filtros obligatorios antes de buscar**:
   - **Liga**: usar exactamente `character.league`.
   - **Plataforma consola (`PS5` / `Xbox`)**: exigir siempre **Instant Buyout / Merchant Tabs** (`Trade` asíncrono/compra directa) y evitar listados manuales por whisper salvo petición explícita.
   - **Nivel**: filtrar `Required Level <= character.level` (salvo que el usuario pida pre-compra para futuros niveles).
   - **Trampas de sinergia**: excluir bases, únicos o corrupciones prohibidas por `build.key_rules_and_traps`.
   - **Fidelidad a la guía**: respetar los ítems core y stats de sinergia de la build guía activa (en piezas core buscar únicamente mejores rolls, calidad o sockets/runas del mismo ítem; concentrar reemplazos en slots flexibles/raros). Verificar que ninguna búsqueda rompa atributos requeridos (`STR`/`DEX`/`INT`), `Spirit` ni weapon sets. Cualquier sugerencia que se salga de la guía debe mostrarse aparte como **`Fuera de la guía (opcional)`**, nunca como recomendación principal.
   - **Estado `Corrupted` (ignorar por defecto)**: no repliques si un ítem de ejemplo en la guía aparece como `Corrupted` o no; deja el filtro `Corrupted` **sin restringir** por defecto. Prioriza siempre características, mods, atributos, sockets actuales y precio. Solo filtra `Corrupted: No` cuando vayas a **modificar** el ítem después de comprarlo (abrir sockets con `Artificer's Orb`, subir calidad, craftear o aplicar anoint/enchant) porque esa vía salga más barata o mejor en total.
   - **Prioridad defensiva**: consulta `verified_in_game.resistances` y atributos confirmados en el perfil para priorizar los mods que realmente faltan al buscar ítems raros. Si `verified_in_game.resistances` está vacío (`null`), suma los valores del equipo + runas y advierte explícitamente que no refleja recompensas permanentes de campaña ni penalizaciones de mapas (`-60%`).
   - **Precio máximo**: respetar el presupuesto líquido disponible (y el tope por slot si se define).

4. **Buscar y curar opciones en `https://pathofexile2.com/trade`**:
   - **Regla de subagentes**: puedes consultar las tasas de mercado (`poe2_currency_prices` / `poe2_currency_check` o un subagente `research`) en paralelo mientras `browser` prepara los filtros, pero usa máximo **1 instancia simultánea** de `browser` en Trade (búsquedas secuenciales ordenadas) para evitar rate-limits (HTTP 429) y CAPTCHAs.
   - Evalúa las mejores opciones por relación calidad/precio, verificando atributos requeridos, sockets/corrupciones y resistencias.
   - **Optimización de Divisas (`Currency Exchange`)**:
     - **Subir de divisa (ej. `Ex`/`Chaos` → `Divine`)**: no descartes una publicación mejor (o más barata al cambio) solo porque esté en `Divine` u otra divisa que no tengas en cantidad exacta; si el poder de compra disponible alcanza convirtiendo tus otras divisas, inclúyela indicando exactamente qué vender y cuánto comprar.
     - **Romper / cambiar divisa (ej. `Divine` → `Ex`/`Chaos` o `Chaos` ↔ `Ex`)**: si vender una divisa grande para comprar en `Exalted` o `Chaos` sale más barato o permite cubrir varios slots, propón ese cambio con el vuelto estimado.
     - **Respeto a reservas protegidas**: el plan principal debe respetar siempre `budget_rules`. Si romper o gastar una reserva protegida (ej. un Divine guardado) desbloquea una mejora claramente superior, preséntala aparte como **"Opción alternativa (tocando reserva)"** para que el usuario decida; nunca lo asumas.
   - **Captura de enlaces exactos + respaldo (en UNA sola pasada)**: no entregues únicamente una búsqueda amplia de categoría (80–200 resultados), ya que las piezas baratas de 1–5 Ex se venden o cambian de puesto en minutos. Para cada ítem recomendado, captura **ambos** enlaces desde la barra de direcciones (`https://pathofexile2.com/trade/search/poe2/<League>/<query_o_payload>`):
     1. **Enlace exacto del ítem**: filtrado por nombre/base + vendedor o stats exactos, verificado mostrando **1 solo resultado**.
     2. **Enlace de respaldo de categoría**: la búsqueda filtrada de la categoría/slot por si esa publicación puntual ya se vendió.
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
     | ... | ... | `Instant Buyout` / `Whisper` | ... | `[Ítem exacto](<url_item>) · [Respaldo categoría](<url_cat>)` |

   - **Regla de enlaces exactos**: ambos enlaces deben ser URLs literales devueltas por las búsquedas ejecutadas (`https://pathofexile2.com/trade/search/poe2/<League>/<query_o_payload>` con todos los filtros aplicados). El primero debe apuntar al ítem puntual (1 solo resultado verificado); el segundo sirve de respaldo de la categoría por si se vendió. **Prohibido** usar enlaces genéricos (como `https://pathofexile2.com/trade`) o inventar/adivinar IDs. Si no se pudo obtener la URL exacta, indícalo explícitamente en esa celda.
   - Si la compra recomendada requiere convertir divisas, añade un bloque **`Plan de Cambio (Currency Exchange)`** paso a paso indicando: divisa a vender → divisa a comprar → tasa en vivo usada (dejando un pequeño margen por el *spread* del exchange) → vuelto estimado.
   - Incluye siempre al final un bloque **`Resumen Antes → Después`**:
     - **Currency**: saldo inicial por divisa → cambios realizados (si aplica) → gasto total (ítems + `Artificer's Orb`/Runas si aplican) → saldo final exacto por divisa (confirmando si las reservas protegidas siguen intactas).
     - **Cambios exactos** (usando `verified_in_game` si está completo, o delta directo pieza vs pieza): resistencias (Fire/Cold/Lightning/Chaos), atributos, Spirit y stats clave ya sumando las Runas/Soul Cores recomendadas. Si `verified_in_game.resistances` está vacío (`null`), reporta el **total sumado del equipo + runas** y advierte explícitamente la incertidumbre por recompensas de campaña y penalizaciones de mapas (`-60%`), sin dar el `%` final en juego por garantizado.
     - **Impacto estimado en DPS/supervivencia**: distingue siempre explícitamente qué cifras son **exactas** y cuáles son **estimadas** (nunca inventes un `%` exacto de DPS total sin cálculo de PoB2).
   - **Regla estricta**: nunca hagas clic en `Secure Item`, `Whisper`, `Direct Whisper` ni completes transacciones sin confirmación explícita del usuario.
