---
name: poe2-build-audit
description: >-
  Use this skill when the user wants to audit or review their Path of Exile 2 character's
  equipped gear against a build guide phase, check synergy traps, attribute/level/Spirit
  requirements, or get a prioritized upgrade roadmap.
---

# PoE2 Build Audit

Compara el equipo equipado real contra la fase objetivo de la build y prioriza mejoras seguras.

## Pasos

1. **Cargar perfil activo**:
   - Lee `profiles/active.yaml` y el YAML apuntado en `active_profile`.
   - Si no existe perfil activo, cambia a la skill `poe2-setup`.

2. **Refrescar equipo equipado**:
   - Abre la URL `character.viewer_url` (`https://pathofexile2.com/my-account/characters/<id>`) mediante **1 sola instancia simultánea** del subagente `browser` (evita rate-limits HTTP 429 o CAPTCHAs en `pathofexile2.com`).
   - Cuando necesites leer una guía larga o consultar wiki/mecánicas en paralelo, lanza un subagente `research` mientras `browser` inspecciona el personaje.
   - Si el usuario pega texto copiado del juego (`Ctrl+C`), usa `poe2_parse_item` (MCP) para desglosar mods, tiers y stats base.

3. **Revisar `verified_in_game` y marcar puntos ciegos de la web oficial**:
   - Lee primero `verified_in_game` en el YAML activo (resistencias, Spirit, keystones confirmados, links de gemas principales y notas de stash) para no volver a preguntar datos ya confirmados por el usuario.
   - Deja claro que `pathofexile2.com/my-account/characters/<id>` no expone:
     - Stash ni mochila
     - Gemas engarzadas / supports
     - Árbol pasivo
   - Cuando una recomendación dependa de un dato aún `null`/vacío en `verified_in_game`, márcalo como "por confirmar en juego".

4. **Auditoría slot por slot contra la guía**:
   - Separa claramente **piezas core / obligatorias de la guía** (no recomendar cambiarlas por otra pieza; solo evaluar mejores rolls, calidad o sockets/runas del mismo ítem, o cuándo toca pasar a la siguiente fase de la guía) vs **slots flexibles / raros** (donde se optimizan resistencias, vida, defensas, Spirit y atributos).
   - Compara cada slot (Weapon Set 1, Offhand Set 1, Weapon Set 2, Helmet, Body Armour, Gloves, Boots, Amulet, Rings, Belt, Charms/Flasks) contra `build.target_phase` en la guía.
   - Verifica antes de proponer cualquier cambio que **preserva todos los atributos requeridos (`STR`/`DEX`/`INT`), `Spirit`, weapon sets y sinergias** de la build. Si existe una adaptación útil fuera de la guía, preséntala aparte como **`Fuera de la guía (opcional)`**, nunca como recomendación principal.
   - Verifica:
     - **Trampas de sinergia / anti-sinergias** listadas en `build.key_rules_and_traps`. Ignora si un ítem de ejemplo en la guía aparece como `Corrupted` o no (evalúa siempre sus características, mods, atributos y sockets reales).
     - **Weapon sets**: asignación correcta de armas, escudos y skills dependientes de set.
     - **Requisitos**: nivel requerido `<= character.level`, Fuerza/Destreza/Inteligencia y Spirit disponible.
     - **Capas defensivas**: resistencias elementales/chaos, vida/ES, mitigación y sustain (leech/regen). Si `verified_in_game.resistances` está vacío (`null`), reporta el **total sumado del equipo + runas** y advierte explícitamente la incertidumbre por recompensas permanentes de campaña y penalizaciones de mapas (`-60%`) antes de dar un `%` final por seguro.
     - **Sockets disponibles / `Artificer's Orb` + Runas / Soul Cores**: antes de recomendar reemplazar una pieza decente, confirma si se le pueden abrir sockets para cubrir resistencias, atributos o defensas más barato. Solo propón `Artificer's Orb` tras verificar las 3 condiciones: **(1)** no es `Corrupted` ni `Mirrored`, **(2)** es una clase elegible (NO Rings, Amulets, Belts, Quivers, Charms, Flasks ni Jewels; verifica clases/únicos especiales con `poe2_wiki_search`/`poe2_db_lookup` ante cualquier duda), y **(3)** tiene menos sockets que su tope estándar (máx. **2** en Body Armour/armas 2M; máx. **1** en Helmet/Gloves/Boots/Shield/armas 1M).
   - Cuando haya duda sobre una mecánica, único o mod, consulta `poe2_wiki_search`, `poe2_wiki_page` o `poe2_db_lookup` (MCP).

5. **Actualizar perfil y entregar plan priorizado**:
   - Actualiza `equipment.confirmed_upgrades`, `equipment.pending_replacements`, `character.level`, `updated_at` y cualquier dato nuevo que el usuario confirme dentro de `verified_in_game` en el YAML activo.
   - Guarda cualquier ítem confirmado que esté en el **alijo/stash** (ej. amuletos o piezas de intercambio) dentro de `verified_in_game.stash_notes`, **no** mezclado en `pending_replacements`.
   - Presenta mejoras ordenadas en:
     - **Crítico** (huecos vacíos, trampas activas o requisitos rotos)
     - **Alta** (mayores ganancias de DPS/supervivencia compatibles con el nivel actual)
     - **Media** (optimización de stats/resistencias)
     - **Esperar a mayor nivel** (ítems de fases futuras o que exceden el nivel actual)
   - En cada mejora propuesta, muestra los **deltas exactos** (resistencias, atributos, Spirit o stats pieza vs pieza cuando haya datos en `verified_in_game`) y separa explícitamente cualquier impacto **estimado** de DPS/supervivencia (sin inventar `%` exactos sin PoB2).
   - Si el usuario quiere precios o enlaces de compra, continúa con `poe2-trade-shopper`.
