# Invitación Avengers • 10 de Diciembre (Doydo)

Sitio web estático preparado para **GitHub Pages**, con temática Avengers/S.H.I.E.L.D. para el **jueves 10 de diciembre de 2026**, acompañado de una herramienta local de **previsualización con Hot-Reload**.

## 1. Previsualización local con Hot-Reload

No necesitas instalar dependencias (`node_modules` no es necesario). Solo requiere Node.js >= 18.

- En Windows puedes ejecutar directamente:
  ```cmd
  preview.cmd
  ```
- O desde terminal:
  ```powershell
  node scripts/preview-server.mjs --open
  ```

Esto levantará dos rutas locales:
- **Sitio en vivo con Hot-Reload:** `http://localhost:4173/`
- **Preview Studio (móvil/tablet/escritorio + editor en vivo):** `http://localhost:4173/preview`

Cualquier cambio en `css/styles.css` se inyecta en caliente sin recargar la página, y cualquier cambio en `index.html` o `js/` recarga automáticamente al instante.

## 2. Personalizar los datos del evento

Edita el archivo [js/config.js](js/config.js) manualmente o desde el panel lateral en `/preview`:
- `protagonista`, `titulo`, `subtitulo`
- `fechaTexto`, `horaTexto`, `fechaISO`
- `lugarNombre`, `direccion`, `mapsUrl`
- `vestimenta`, `whatsappNumero`, `itinerario`

## 3. Publicar en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `invitacionDoydo`).
2. Conecta tu repositorio remoto y sube la rama `main`:
   ```powershell
   git remote add origin https://github.com/TU_USUARIO/invitacionDoydo.git
   git push -u origin main
   ```
3. En GitHub ve a **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Guarda los cambios. En 1–2 minutos tu invitación estará en línea.
