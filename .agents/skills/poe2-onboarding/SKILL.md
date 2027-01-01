---
name: poe2-onboarding
description: >-
  Use this skill when onboarding a new Path of Exile 2 player, adding a new character
  or build profile, switching the active profile in profiles/active.yaml, or when
  profiles/active.yaml is missing.
---

# PoE2 Onboarding

Da de alta un personaje/build adicional o cambia el perfil activo sin tocar código ni skills.

> **¿Recién clonaste el repo?** Si faltan `.agents/plugins/poe2-mcp/mcp_config.json` **y** `profiles/active.yaml`, ejecuta primero la skill `poe2-setup`, que instala el plugin local del MCP, guía el inicio de sesión en `pathofexile2.com` y crea el primer perfil.

## Pasos

1. **Verificar si ya existen perfiles**:
   - Revisa `profiles/` y `profiles/active.yaml`.
   - Si el usuario solo quiere cambiar a un perfil existente, actualiza `profiles/active.yaml` (`active_profile` y `gem_export`) y termina verificando con `git status --ignored -s`.

2. **Recopilar datos mínimos** (pregunta solo lo que falte):
   - Plataforma: `PS5`, `Xbox` o `PC`.
   - Cuenta PoE2 (ej. `usuario#1234`) y liga actual.
   - Personaje: puedes pedir el nombre/URL del visor (`https://pathofexile2.com/my-account/characters/<id>`) o abrir `https://pathofexile2.com/my-account/characters` para que el usuario lo seleccione de la lista.
   - URL de la guía objetivo (Mobalytics, Maxroll, `pobb.in`, `poe.ninja/poe2/pob` o similar) y nombre de la fase objetivo.
   - URL opcional de `My Builds` (`https://pathofexile2.com/build/<id>`).
   - Currency actual disponible y reglas de reserva (ej. cuántos Divines mantener intactos).

3. **Leer el estado actual del personaje**:
   - Usa el subagente `browser` para abrir `https://pathofexile2.com/my-account/characters/<id>` si requiere sesión autenticada.
   - Registra nivel, clase/ascendencia, liga y equipo actualmente equipado por slot.
   - Recuerda explícitamente que la web oficial no muestra stash, mochila, gemas ni árbol pasivo.

4. **Leer la guía objetivo**:
   - Usa web/browser para guías en Mobalytics o Maxroll, o `poe2_pob_decode` (MCP) si la fuente es `pobb.in` / `poe.ninja`.
   - Extrae: fase objetivo, weapon sets, ítems clave, prioridades de stats, requisitos de atributos/Spirit y **trampas de sinergia** o ítems a evitar.

5. **Crear y activar el perfil local**:
   - Toma como esquema [profile.example.yaml](../../../templates/profile.example.yaml).
   - Crea `profiles/<slug>.yaml` (ej. `profiles/mi-personaje-mi-build.yaml`).
   - Crea o actualiza `profiles/active.yaml`:
     ```yaml
     active_profile: profiles/<slug>.yaml
     gem_export: profiles/<slug>-gemini-gem.md
     ```

6. **Exportación inicial y verificación**:
   - Si el usuario también usa Gemini en el celular, ejecuta los pasos de `poe2-gem-export` para generar `profiles/<slug>-gemini-gem.md`.
   - Ejecuta `git status --ignored -s` y verifica que ningún archivo de `profiles/` (salvo `profiles/.gitkeep`) quede sin ignorar por Git.
