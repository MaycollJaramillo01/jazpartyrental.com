# Jaz Party Rental

Sitio en Astro, estático, en inglés (`/`) y español (`/es/`).

```
npm install
npm run dev        # desarrollo
npm run build      # genera dist/
npm run check      # revisa enlaces, imágenes, idiomas, datos y reservas en dist/
```

- **Unidades y fotos:** `src/data/catalog.ts`. Cada unidad apunta a una foto de `src/assets/photos/`.
- **Textos, teléfono, ciudades y redes:** `src/data/site.ts`. Políticas: `src/data/policies.ts`.
- **Reservas por correo:** copia `.env.example` a `.env` y define `PUBLIC_BOOKING_EMAIL` o `PUBLIC_FORM_ENDPOINT`. Sin ellas, el botón de correo no aparece.
- **Recortes y paneles:** `python scripts/cutouts.py <carpeta de fotos> src/assets` (requiere Pillow y numpy).
- **Publicar:** sube `dist/` a cualquier hosting estático. Las direcciones del sitio anterior redirigen solas.
