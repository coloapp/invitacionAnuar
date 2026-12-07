# Invitación Avengers • 10 de Diciembre

Sitio web estático preparado para **GitHub Pages**, con experiencia de entrada tipo **videojuego táctico + Avengers en 3D** pensada para niños, acompañada de una herramienta local de **previsualización con Hot-Reload**.

## 1. Cómo funciona la experiencia para los 6 amiguitos

1. Cada invitado recibe su enlace personalizado (por ejemplo `?agente=agente1`, `?agente=agente2`, ..., `?agente=agente6`).
2. Al abrirlo, inicia en la **tarjeta S.H.I.E.L.D. // AVENGERS PASS en 3D** personalizada con su nombre, rango y emblema de héroe.
3. Al pulsar **CONFIRMAR MISIÓN**, se activa la secuencia animada de desbloqueo con **audio cinematográfico** y se revela la información completa del evento (fecha, hora, lugar, objetivos e itinerario, y pase descargable en PNG).

## 2. Previsualización local con Hot-Reload

No requiere instalar paquetes (`node_modules` no es necesario), solo Node.js >= 18.

- En Windows:
  ```cmd
  preview.cmd
  ```
- O en terminal:
  ```powershell
  node scripts/preview-server.mjs --open
  ```

En el **Preview Studio** (`/preview`) tienes:
- Vista en vivo para escritorio, tablet y móvil (`390px` y `360px`).
- Pestaña **Datos Misión** para editar hora, lugar, dirección, Google Maps y WhatsApp con Hot-Reload.
- Pestaña **6 Amiguitos / Links** para editar los nombres, héroes y rangos de los 6 invitados, probar la entrada de cada uno y copiar su enlace listo para enviar por WhatsApp.

## 3. Publicar en GitHub Pages

1. Conecta tu repositorio remoto y sube la rama `main`:
   ```powershell
   git remote add origin https://github.com/TU_USUARIO/invitacionDoydo.git
   git push -u origin main
   ```
2. En GitHub ve a **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Guarda los cambios.
