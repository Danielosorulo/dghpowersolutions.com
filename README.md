# DGH Power Solutions — Sitio web

Landing page de DGH Power Solutions (Daniel García Hinojos), persona física con
actividad empresarial. Servicios eléctricos UVIE / BT / MT / AT en México.

Sitio estático: HTML + Tailwind CDN + JS vanilla. Sin backend propio. El
formulario se conecta a Formspree.

---

## 1. Estructura del paquete

```
dgh-power-solutions/
├── index.html               ← landing principal (ES/EN, formulario, JSON-LD)
├── aviso-de-privacidad.html ← bajo LFPDPPP
├── terminos.html            ← términos y condiciones
├── 404.html                 ← página de error
├── robots.txt
├── sitemap.xml
├── favicon.svg
├── favicon-16.png
├── favicon-32.png
├── apple-touch-icon.png
├── og-image.jpg             ← imagen para previews en WhatsApp/LinkedIn
└── assets/
    ├── subestacion-hero.jpg / .webp
    ├── ingeniero-tablero.jpg / .webp
    └── arena-calzada.jpg / .webp
```

## 2. Antes de publicar — pasos obligatorios

### 2.1 Conectar el formulario (Formspree, ~3 minutos)

1. Crea cuenta gratis en <https://formspree.io>. Usa el correo donde quieras
   recibir las solicitudes (puede ser `ventury94@live.com` mientras no tengas
   `@dghpowersolutions.com`).
2. Crea un nuevo "Form" → ponle nombre `DGH cotizaciones`.
3. Formspree te dará un endpoint del estilo
   `https://formspree.io/f/xrgjabcd`.
4. Abre `index.html`, busca la línea:
   ```js
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_YOUR_ID';
   ```
   y reemplaza `REPLACE_WITH_YOUR_ID` por el id que te dio Formspree (la parte
   final después de `/f/`).
5. Listo. Mientras esa línea siga con el placeholder, el formulario se queda en
   "modo demostración" (muestra éxito pero no envía nada). Eso evita que
   recibas leads en el aire.

> El plan gratis de Formspree son 50 envíos/mes y notificaciones por correo
> instantáneas. Para volumen mayor existe un plan de pago.

### 2.2 Configurar el correo `privacidad@dghpowersolutions.com`

Cuando tengas el dominio activo:

1. En tu proveedor de correo (Google Workspace, Zoho Mail gratis, Cloudflare
   Email Routing gratis, etc.) crea el alias `privacidad@dghpowersolutions.com`
   y redirígelo a tu correo personal.
2. No hace falta cambiar nada en el código: el aviso de privacidad ya apunta a
   ese correo. Solo asegúrate de que llegue.

### 2.3 Comprar dominio y desplegar

Ya seleccionaste **dghpowersolutions.com**. Pasos:

1. Compra el dominio en cualquier registrador (Namecheap, Cloudflare Registrar,
   GoDaddy, etc.). Cloudflare suele ser el más barato.
2. Crea cuenta gratis en <https://vercel.com> (o Netlify si prefieres).
3. Sube esta carpeta arrastrándola a Vercel (Drag & Drop) o conéctala vía git.
4. En el panel de Vercel → Settings → Domains agrega `dghpowersolutions.com` y
   `www.dghpowersolutions.com`. Vercel te indica los registros DNS a poner en
   tu registrador.
5. Vercel te da HTTPS automático y CDN global gratis.

## 3. Mejoras técnicas opcionales (sitio ya funciona sin ellas)

### 3.1 Compilar Tailwind para producción

Hoy el sitio usa el CDN de Tailwind (`cdn.tailwindcss.com`). Funciona pero pesa
~3 MB por carga. Para reducirlo a ~30 KB:

```bash
# en una terminal, dentro de la carpeta del proyecto
npm install -D tailwindcss@3
npx tailwindcss init

# crea un archivo input.css con:
#   @tailwind base;
#   @tailwind components;
#   @tailwind utilities;

# edita tailwind.config.js para que content incluya los HTMLs:
#   content: ['./*.html']
# y copia el bloque "extend" con los colores ink/amber del index.html

npx tailwindcss -i input.css -o assets/styles.css --minify
```

Luego reemplaza estas dos líneas en cada HTML:

```html
<script src="https://cdn.tailwindcss.com"></script>
<script>tailwind.config = { ... }</script>
```

por:

```html
<link rel="stylesheet" href="assets/styles.css" />
```

### 3.2 Imágenes faltantes / por reemplazar

- `assets/arena-calzada.jpg` está a 224×225 px (lo que se subió original). Se
  va a ver pixelada en pantallas grandes. Si tienes una foto mayor, sustitúyela
  conservando el nombre (y regenera el `.webp` con calidad 85, ancho objetivo
  1200 px).
- `og-image.jpg` se generó con tipografía Linux como placeholder. Para algo más
  pulido se puede regenerar en Figma/Canva manteniendo dimensiones 1200×630 px.

### 3.3 Verificar SEO una vez publicado

- <https://search.google.com/test/rich-results> con `dghpowersolutions.com`
  para validar el JSON-LD.
- <https://www.opengraph.xyz/> para ver cómo se verá en WhatsApp/LinkedIn.
- Dar de alta el sitio en Google Search Console y subir el sitemap.

## 4. Mantener el contenido

El archivo `index.html` se puede seguir editando en Claude Design o
directamente. Las cadenas de texto bilingües están en el objeto `I18N` al final
del archivo (busca `const I18N`).

Para cambiar el correo de contacto en todos lados a la vez, busca y reemplaza:

- `ventury94@live.com` → tu nuevo correo (en `index.html` y `terminos.html`)
- `+528116122143` y `811 612 2143` → tu nuevo teléfono si cambia
- `Monterrey, Nuevo León` → tu ciudad si te mudas
- `2026-05-01` → fecha en `aviso-de-privacidad.html` y `terminos.html` cuando
  los actualices

## 5. Cumplimiento legal — checklist

- [x] Aviso de privacidad publicado en `/aviso-de-privacidad.html`, enlazado
      desde el footer y desde el formulario.
- [x] Casilla de aceptación obligatoria en el formulario antes de enviar.
- [x] Términos y condiciones publicados.
- [x] Domicilio fiscal del responsable solo en el aviso de privacidad
      (no en la página principal). RFC y datos completos solo en el aviso.
- [ ] Pendiente: solicitar inscripción en el Registro Público de
      Consumidores PROFECO (REPEP) si se quiere reforzar el respeto a no
      contactar comercialmente. No es obligatorio para el responsable, sino
      una opción para el titular.

## 6. Soporte

Cualquier ajuste posterior (más casos de estudio, secciones nuevas, blog,
cambios de copy, animaciones, etc.) se puede hacer manteniendo la misma
estructura. Se recomienda no eliminar:

- Los `data-i18n` de los textos (rompería las traducciones EN).
- El bloque JSON-LD del `<head>` del index (rompería SEO local).
- El honeypot `_gotcha` del formulario (sirve como anti-spam).
