---
name: poe2-gem-export
description: >-
  Use this skill when the user wants to generate or refresh a compact markdown knowledge
  file (profiles/<slug>-gemini-gem.md) for a mobile Gemini Gem used with camera or
  Gemini Live in front of a TV or monitor.
---

# PoE2 Gem Export

Genera un resumen compacto y escaneable listo para subir al conocimiento de un **Gem de Gemini** en el celular.

## Pasos

1. **Cargar perfil activo y garantizar nombre único por build**:
   - Lee `profiles/active.yaml` (incluyendo `active_profile` y `gem_export`) y el YAML del perfil activo.
   - Verifica que cada perfil use su propio archivo único **`profiles/<slug>-gemini-gem.md`** (coincidiendo `profiles/active.yaml` `gem_export` con `gem_export_path` en `profiles/<slug>.yaml`) para que dos builds del mismo personaje nunca se sobrescriban ni queden desincronizadas.
   - Si el perfil lleva tiempo desactualizado y el usuario lo pide, ejecuta primero `poe2-build-audit`.

2. **Generar `profiles/<slug>-gemini-gem.md`**:
   - Mantén el archivo compacto (~80 a 150 líneas), directo y optimizado para respuestas rápidas por voz o cámara (Gemini Live frente a la TV).
   - Usa español claro e incluye estas secciones fijas:
     1. **Ficha del personaje**: cuenta, plataforma, liga, nombre, nivel, clase/ascendencia, build, fase objetivo y URL de `My Builds`.
     2. **Reglas y trampas críticas (NO olvidar)**: anti-sinergias, ítems prohibidos, reglas de weapon sets y requisitos obligatorios.
     3. **Weapon Sets**: configuración de Set 1, Set 2 y skills globales.
     4. **Equipo confirmado (NO reemplazar por error)**: resumen breve con rolls clave.
     5. **Pendientes de reemplazo**: slots vacíos o piezas a mejorar primero.
     6. **Prioridad de stats para drops y Trade**: qué mirar primero al apuntar la cámara a un ítem, filtro de nivel, `Instant Buyout` si es consola, y potencial de **sockets + Runas / Soul Cores** (`Artificer's Orb`) en ítems no corruptos.
     7. **Currency y presupuesto**: saldos, tasa de referencia, presupuesto líquido y reservas protegidas.
     8. **Estado confirmado en juego y puntos ciegos**: incluye los datos ya llenados en `verified_in_game` (resistencias, Spirit, keystones/gemas confirmadas) y señala explícitamente qué campos siguen sin confirmar (recordando que la web no expone stash, mochila, gemas ni árbol pasivo).

3. **Indicar uso en el celular y verificar privacidad**:
   - Indica al usuario la ruta del archivo generado para subirlo/reemplazarlo en la sección **Conocimiento / Knowledge** de su Gem en Gemini.
   - Si aún no creó el Gem, señala [gemini-gem-instructions.md](../../../templates/gemini-gem-instructions.md) para pegar las instrucciones base.
   - Verifica con `git status --ignored -s` que `profiles/<slug>-gemini-gem.md` esté ignorado por Git.
