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
     - `poe2_currency_prices` y `poe2_currency_check` para tasas `Divine ↔ Exalted ↔ Chaos`.
     - `poe2_item_price` para referencias de únicos.
   - Si el MCP no está disponible o falla para la liga activa, consulta `poe2scout.com` o `poe.ninja/poe2` como respaldo.
   - Convierte el saldo **líquido** a Exalted Orbs respetando estrictamente las reservas protegidas (por ejemplo, Divines reservados para fases de nivel superior).

3. **Aplicar filtros obligatorios antes de buscar**:
   - **Liga**: usar exactamente `character.league`.
   - **Plataforma consola (`PS5` / `Xbox`)**: exigir siempre **Instant Buyout / Merchant Tabs** (`Trade` asíncrono/compra directa) y evitar listados manuales por whisper salvo petición explícita.
   - **Nivel**: filtrar `Required Level <= character.level` (salvo que el usuario pida pre-compra para futuros niveles).
   - **Trampas de sinergia**: excluir bases, únicos o corrupciones prohibidas por `build.key_rules_and_traps`.
   - **Prioridad defensiva**: consulta `verified_in_game.resistances` y atributos confirmados en el perfil para priorizar los mods que realmente faltan al buscar ítems raros.
   - **Precio máximo**: respetar el presupuesto líquido disponible (y el tope por slot si se define).

4. **Buscar y curar opciones en `pathofexile2.com/trade` (redirige a `pathofexile.com/trade2`)**:
   - **Regla de subagentes**: puedes consultar las tasas de mercado (`poe2_currency_prices` / `poe2_currency_check` o un subagente `research`) en paralelo mientras `browser` prepara los filtros, pero usa máximo **1 instancia simultánea** de `browser` en Trade (búsquedas secuenciales ordenadas) para evitar rate-limits (HTTP 429) y CAPTCHAs.
   - Evalúa las mejores opciones por relación calidad/precio, verificando atributos requeridos, sockets/corrupciones y resistencias.

5. **Presentar propuesta de compra (SIN ejecutar compras)**:
   - Devuelve una tabla clara con:
     - Slot y nombre del ítem
     - Mods clave y nivel requerido
     - Tipo de listado (`Instant Buyout` / `Whisper`)
     - Precio unitario (en Ex / Chaos / Divine)
     - Enlace directo al listado o búsqueda en Trade
   - Muestra el **costo total estimado** y el **saldo restante** (confirmando que las reservas protegidas siguen intactas).
   - **Regla estricta**: nunca hagas clic en `Secure Item`, `Whisper`, `Direct Whisper` ni completes transacciones sin confirmación explícita del usuario.
