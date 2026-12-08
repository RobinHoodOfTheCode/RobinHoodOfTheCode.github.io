# Portafolio de Rafael Calix

Sitio personal en https://robinhoodofthecode.github.io/, en español (`/`) y en inglés (`/en/`).

Es HTML, CSS y un poco de JavaScript, sin frameworks ni dependencias. Un script de Node genera las dos páginas a partir de un solo archivo de contenido.

## Estructura

| Ruta | Qué es |
|---|---|
| `src/contenido.mjs` | **Todo el texto**: perfil, textos de cada idioma, proyectos y datos de la gráfica de la portada. |
| `build.mjs` | Genera `dist/` (`index.html`, `en/index.html`, `404.html`, `sitemap.xml`, `robots.txt`). |
| `public/` | Lo que se copia tal cual: estilos, `app.js` (tema, filtros y animación), favicon e imagen para redes (`og.png`). |
| `servir.mjs` | Servidor local para revisar `dist/` en http://127.0.0.1:4321 (solo escucha en la PC). |
| `.github/workflows/pages.yml` | Publica en GitHub Pages en cada push a `main`. |

## Revisar en la PC

```bash
npm run preview     # genera dist/ y lo sirve en http://127.0.0.1:4321
```

Requiere Node 20 o más nuevo. No hay `npm install`.

## Cambiar el contenido

Todo se edita en `src/contenido.mjs`:

- **Agregar un proyecto:** copie un objeto de `proyectos` y cambie sus datos. Cada proyecto lleva el texto en `es` y en `en`. `categoria` es una de `banca`, `salud`, `gobierno`, `empresa` o `infra`. Con `destacado: true` sale grande y con sus detalles abiertos; entonces debe llevar también `cifra`. Para marcarlo como prototipo o en desarrollo, use `estado`.
- **Correo y LinkedIn:** llene `perfil.correo` y `perfil.linkedin`; los botones aparecen solos en Contacto.
- **Cifras de la portada:** `textos.es.cifras` y `textos.en.cifras`, y la gráfica en `commits`.

Después: `npm run preview` para revisar, y commit y push a `main` para publicar.

## Qué no se publica

Los sistemas del banco y de los clientes se describen por lo que resuelven, el rol y el stack. No se publican hosts, IPs, nombres de personas, proveedores del core ni detalles de la arquitectura de seguridad. Mantenga esa regla al sumar proyectos.

## Seguridad del sitio

- Content-Security-Policy en `<meta>`: solo scripts y estilos propios. El script en línea que fija el tema va autorizado por su hash, que `build.mjs` calcula solo.
- No usa cookies, analítica ni recursos de terceros. El tema se guarda en `localStorage`.
