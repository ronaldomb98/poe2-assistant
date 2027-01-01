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
   - Si no existe perfil activo, cambia a la skill `poe2-onboarding`.

2. **Refrescar equipo equipado**:
   - Abre la URL `character.viewer_url` (`https://pathofexile2.com/my-account/characters/<id>`) mediante el subagente `browser` para leer el equipo equipado actual, nivel y clase.
   - Si el usuario pega texto copiado del juego (`Ctrl+C`), usa `poe2_parse_item` (MCP) para desglosar mods, tiers y stats base.

3. **Marcar puntos ciegos de la web oficial**:
   - Deja claro en el análisis que `pathofexile2.com/my-account/characters/<id>` no expone:
     - Stash ni mochila
     - Gemas engarzadas / supports
     - Árbol pasivo
   - Cuando una recomendación dependa de un keystone, gema o atributo del árbol, márcalo como "por confirmar en juego".

4. **Auditoría slot por slot contra la guía**:
   - Compara cada slot (Weapon Set 1, Offhand Set 1, Weapon Set 2, Helmet, Body Armour, Gloves, Boots, Amulet, Rings, Belt, Charms/Flasks) contra `build.target_phase` en la guía.
   - Verifica:
     - **Trampas de sinergia / anti-sinergias** listadas en `build.key_rules_and_traps`.
     - **Weapon sets**: asignación correcta de armas, escudos y skills dependientes de set.
     - **Requisitos**: nivel requerido `<= character.level`, Fuerza/Destreza/Inteligencia y Spirit disponible.
     - **Capas defensivas**: resistencias elementales/chaos, vida/ES, mitigación y sustain (leech/regen).
   - Cuando haya duda sobre una mecánica, único o mod, consulta `poe2_wiki_search`, `poe2_wiki_page` o `poe2_db_lookup` (MCP).

5. **Actualizar perfil y entregar plan priorizado**:
   - Actualiza `equipment.confirmed_upgrades`, `equipment.pending_replacements`, `character.level` y `updated_at` en el YAML activo.
   - Presenta mejoras ordenadas en:
     - **Crítico** (huecos vacíos, trampas activas o requisitos rotos)
     - **Alta** (mayores ganancias de DPS/supervivencia compatibles con el nivel actual)
     - **Media** (optimización de stats/resistencias)
     - **Esperar a mayor nivel** (ítems de fases futuras o que exceden el nivel actual)
   - Si el usuario quiere precios o enlaces de compra, continúa con `poe2-trade-shopper`.
