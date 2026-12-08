// Genera el sitio estático en dist/: index.html (español) y en/index.html (inglés).
// Sin dependencias: node build.mjs
import { createHash } from 'node:crypto';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { perfil, categorias, commits, textos, proyectos } from './src/contenido.mjs';

const SALIDA = new URL('./dist/', import.meta.url);
const ANIO = new Date().getFullYear();

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// El único script en línea: fija el tema antes de pintar, para que no parpadee.
const SCRIPT_TEMA =
  "(function(){var r=document.documentElement;try{var t=localStorage.getItem('tema');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';r.dataset.theme=t}catch(e){}r.classList.add('js')})();";
const HASH_TEMA = createHash('sha256').update(SCRIPT_TEMA).digest('base64');

const CSP = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${HASH_TEMA}'`,
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

const icono = {
  github:
    '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  correo:
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  abajo:
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>',
  candado:
    '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  sol:
    '<svg class="tema__sol" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  luna:
    '<svg class="tema__luna" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
};

function tarjeta(p, lang, t, derecha) {
  const d = p[lang];
  const cliente = (lang === 'en' && p.clienteEn) || p.cliente;
  const stack = (lang === 'en' && p.stackEn) || p.stack;
  const idTitulo = `p-${p.id}`;
  const clases = ['tarjeta', 'revelar', p.destacado && 'tarjeta--destacada', derecha && 'tarjeta--derecha'].filter(Boolean).join(' ');
  const puntos = `<ul class="tarjeta__puntos">${d.puntos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const cuerpo = p.destacado
    ? puntos
    : `<details class="tarjeta__detalles"><summary><span class="detalles__mas">${esc(t.proyectos.detalles)}</span><span class="detalles__menos">${esc(t.proyectos.menos)}</span></summary>${puntos}</details>`;
  const cifra = p.destacado && d.cifra
    ? `<p class="tarjeta__cifra"><strong>${esc(d.cifra.valor)}</strong> <span>${esc(d.cifra.texto)}</span></p>`
    : '';
  const estado = p.estado ? `<span class="insignia insignia--estado">${esc(p.estado[lang])}</span>` : '';

  return `
        <li class="${clases}" data-cat="${p.categoria}">
          <article aria-labelledby="${idTitulo}">
            <p class="tarjeta__meta"><span class="etiqueta" data-cat="${p.categoria}">${esc(t.categorias[p.categoria])}</span><span>${esc(cliente)} · ${esc(p.anio)}</span></p>
            <h3 id="${idTitulo}">${esc(d.titulo)}</h3>
            <p class="tarjeta__resumen">${esc(d.resumen)}</p>
            ${cifra}
            ${cuerpo}
            <div class="tarjeta__pie">
              <ul class="chips" aria-label="Stack">${stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
              <p class="tarjeta__rol"><span class="sr-only">${esc(t.proyectos.rol)}: </span>${esc(d.rol)}${estado}</p>
            </div>
          </article>
        </li>`;
}

// Barras horizontales de un solo color, de mayor a menor. Los anchos van como atributos
// de SVG en porcentaje porque la CSP no permite atributos style.
function grafica(lang, t) {
  const max = Math.max(...commits.map((c) => c.valor));
  const filas = commits
    .map((c) => {
      const pct = ((c.valor / max) * 100).toFixed(1);
      return `
              <li title="${esc(c[lang])}: ${c.valor} ${esc(t.grafica.unidad)}">
                <span class="barras__nombre">${esc(c[lang])}</span>
                <span class="barras__valor">${c.valor}<span class="sr-only"> ${esc(t.grafica.unidad)}</span></span>
                <svg class="barras__barra" width="100%" height="8" aria-hidden="true" focusable="false"><rect width="${pct}%" height="8" rx="4"/><rect width="8" height="8"/></svg>
              </li>`;
    })
    .join('');
  return `<figure class="grafica revelar" aria-labelledby="grafica-titulo">
            <figcaption>
              <p class="grafica__titulo" id="grafica-titulo">${esc(t.grafica.titulo)}</p>
              <p class="grafica__nota">${esc(t.grafica.nota)}</p>
            </figcaption>
            <ol class="barras" role="list">${filas}
            </ol>
          </figure>`;
}

function pagina(lang) {
  const t = textos[lang];
  const pre = lang === 'es' ? './' : '../';
  const url = lang === 'es' ? perfil.sitio : `${perfil.sitio}en/`;
  const idiomas = [
    { code: 'es', href: lang === 'es' ? './' : '../' },
    { code: 'en', href: lang === 'es' ? './en/' : './' },
  ];

  const conteo = Object.fromEntries(categorias.map((c) => [c, proyectos.filter((p) => p.categoria === c).length]));
  let destacadoN = 0;
  const tarjetas = proyectos
    .map((p) => tarjeta(p, lang, t, p.destacado && destacadoN++ % 2 === 1))
    .join('');

  const titulo = esc(t.hero.titulo).replace(esc(t.hero.resalte), `<em>${esc(t.hero.resalte)}</em>`);

  const contacto = [
    perfil.correo && `<a class="boton boton--primario" href="mailto:${esc(perfil.correo)}">${icono.correo}${esc(t.contacto.correo)}</a>`,
    perfil.linkedin && `<a class="boton" href="${esc(perfil.linkedin)}" rel="me noopener">${icono.linkedin}LinkedIn</a>`,
    `<a class="boton${perfil.correo ? '' : ' boton--primario'}" href="${esc(perfil.github)}" rel="me noopener">${icono.github}GitHub</a>`,
  ].filter(Boolean).join('\n          ');

  const persona = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: perfil.nombre,
    url,
    jobTitle: t.hero.antetitulo,
    worksFor: { '@type': 'Organization', name: 'BANADESA' },
    address: { '@type': 'PostalAddress', addressLocality: 'Tegucigalpa', addressCountry: 'HN' },
    sameAs: [perfil.github, perfil.linkedin].filter(Boolean),
    knowsAbout: ['.NET', 'React', 'PostgreSQL', 'SQL Server', 'Cybersecurity', 'DevOps', 'Active Directory'],
  };

  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(t.titulo)}</title>
  <meta name="description" content="${esc(t.descripcion)}">
  <meta name="author" content="${esc(perfil.nombre)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="es" href="${perfil.sitio}">
  <link rel="alternate" hreflang="en" href="${perfil.sitio}en/">
  <link rel="alternate" hreflang="x-default" href="${perfil.sitio}">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f6f5f1" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0f1214" media="(prefers-color-scheme: dark)">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(t.titulo)}">
  <meta property="og:description" content="${esc(t.descripcion)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${perfil.sitio}og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:locale:alternate" content="${lang === 'es' ? textos.en.locale : textos.es.locale}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${pre}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${pre}assets/estilos.css">
  <script>${SCRIPT_TEMA}</script>
  <script src="${pre}assets/app.js" defer></script>
  <script type="application/ld+json">${JSON.stringify(persona)}</script>
</head>
<body>
  <a class="saltar" href="#contenido">${esc(t.saltar)}</a>

  <header class="cabecera">
    <div class="contenedor cabecera__fila">
      <a class="marca" href="#inicio"><span class="marca__monograma" aria-hidden="true">RC</span><span class="marca__nombre">${esc(perfil.nombre)}</span></a>
      <nav class="nav" aria-label="${esc(t.nav.proyectos)}, ${esc(t.nav.trayectoria)}, ${esc(t.nav.habilidades)}, ${esc(t.nav.contacto)}">
        <a href="#proyectos">${esc(t.nav.proyectos)}</a>
        <a href="#trayectoria">${esc(t.nav.trayectoria)}</a>
        <a href="#habilidades">${esc(t.nav.habilidades)}</a>
        <a href="#contacto">${esc(t.nav.contacto)}</a>
      </nav>
      <div class="acciones">
        <nav class="idioma" aria-label="${esc(t.idioma)}">
          ${idiomas.map((i) => `<a href="${i.href}" hreflang="${i.code}" lang="${i.code}"${i.code === lang ? ' aria-current="page"' : ''}>${i.code.toUpperCase()}</a>`).join('')}
        </nav>
        <button class="tema" type="button" aria-label="${esc(t.tema)}" title="${esc(t.tema)}" data-tema>${icono.sol}${icono.luna}</button>
      </div>
    </div>
  </header>

  <main id="contenido">
    <section class="hero" id="inicio">
      <div class="contenedor">
        <div class="hero__rejilla">
          <div>
            <p class="antetitulo">${esc(t.hero.antetitulo)}</p>
            <h1>${titulo}</h1>
            <p class="entrada">${esc(t.hero.entrada)}</p>
            <div class="botones">
              <a class="boton boton--primario" href="#proyectos">${esc(t.hero.verProyectos)}${icono.abajo}</a>
              <a class="boton" href="${esc(perfil.github)}" rel="me noopener">${icono.github}GitHub</a>
            </div>
          </div>
          ${grafica(lang, t)}
        </div>
        <dl class="cifras">
          ${t.cifras.map((c) => `<div><dt>${esc(c.texto)}</dt><dd>${esc(c.valor)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </section>

    <section class="seccion" id="proyectos" aria-labelledby="proyectos-titulo">
      <div class="contenedor">
        <header class="seccion__cabecera revelar">
          <p class="antetitulo">${esc(t.proyectos.antetitulo)}</p>
          <h2 id="proyectos-titulo">${esc(t.proyectos.titulo)}</h2>
          <p>${esc(t.proyectos.entrada)}</p>
        </header>
        <div class="filtros" role="group" aria-label="${esc(t.proyectos.filtros)}" hidden>
          <button type="button" data-filtro="todos" aria-pressed="true">${esc(t.proyectos.todos)} <span class="filtros__n">${proyectos.length}</span></button>
          ${categorias.map((c) => `<button type="button" data-filtro="${c}" aria-pressed="false"><span class="punto" data-cat="${c}" aria-hidden="true"></span>${esc(t.categorias[c])} <span class="filtros__n">${conteo[c]}</span></button>`).join('\n          ')}
        </div>
        <p class="sr-only" aria-live="polite" data-estado data-uno="${esc(t.proyectos.mostrando(1))}" data-varios="${esc(t.proyectos.mostrando(999)).replace('999', '{n}')}"></p>
        <ul class="proyectos" role="list">${tarjetas}
        </ul>
        <p class="nota">${icono.candado}${esc(t.proyectos.privado)}</p>
      </div>
    </section>

    <section class="seccion seccion--alterna" id="trayectoria" aria-labelledby="trayectoria-titulo">
      <div class="contenedor dos-columnas">
        <header class="seccion__cabecera revelar">
          <p class="antetitulo">${esc(t.trayectoria.antetitulo)}</p>
          <h2 id="trayectoria-titulo">${esc(t.trayectoria.titulo)}</h2>
        </header>
        <ol class="linea" role="list">
          ${t.trayectoria.items.map((i) => `<li class="revelar">
            <p class="linea__fecha">${esc(i.fecha)}</p>
            <h3>${esc(i.lugar)}</h3>
            <p class="linea__cargo">${esc(i.cargo)}</p>
            <p>${esc(i.texto)}</p>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <section class="seccion" id="habilidades" aria-labelledby="habilidades-titulo">
      <div class="contenedor">
        <header class="seccion__cabecera revelar">
          <p class="antetitulo">${esc(t.habilidades.antetitulo)}</p>
          <h2 id="habilidades-titulo">${esc(t.habilidades.titulo)}</h2>
        </header>
        <div class="habilidades">
          ${t.habilidades.grupos.map((g) => `<div class="grupo revelar">
            <h3>${esc(g.titulo)}</h3>
            <ul class="chips" role="list">${g.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          </div>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="seccion seccion--alterna" id="metodo" aria-labelledby="metodo-titulo">
      <div class="contenedor">
        <header class="seccion__cabecera revelar">
          <p class="antetitulo">${esc(t.metodo.antetitulo)}</p>
          <h2 id="metodo-titulo">${esc(t.metodo.titulo)}</h2>
        </header>
        <ol class="metodo" role="list">
          ${t.metodo.items.map((m, i) => `<li class="revelar">
            <span class="metodo__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3>${esc(m.titulo)}</h3>
            <p>${esc(m.texto)}</p>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <section class="seccion" id="contacto" aria-labelledby="contacto-titulo">
      <div class="contenedor">
        <div class="contacto revelar">
          <p class="antetitulo">${esc(t.contacto.antetitulo)}</p>
          <h2 id="contacto-titulo">${esc(t.contacto.titulo)}</h2>
          <p>${esc(t.contacto.texto)}</p>
          <div class="botones">
          ${contacto}
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="pie">
    <div class="contenedor pie__fila">
      <p>© ${ANIO} ${esc(perfil.nombre)} · Tegucigalpa, Honduras</p>
      <p>${esc(t.pie)}</p>
    </div>
  </footer>
</body>
</html>
`;
}

function pagina404() {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <title>404 · ${esc(perfil.nombre)}</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/estilos.css">
  <script>${SCRIPT_TEMA}</script>
</head>
<body>
  <main class="no-encontrado">
    <p class="antetitulo">404</p>
    <h1>Esta página no existe.</h1>
    <p lang="en">This page doesn't exist.</p>
    <div class="botones">
      <a class="boton boton--primario" href="/">Ir al inicio</a>
      <a class="boton" href="/en/" lang="en">Go home</a>
    </div>
  </main>
</body>
</html>
`;
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['', 'en/'].map((p) => `  <url>
    <loc>${perfil.sitio}${p}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${perfil.sitio}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${perfil.sitio}en/"/>
  </url>`).join('\n')}
</urlset>
`;

await rm(SALIDA, { recursive: true, force: true });
await mkdir(new URL('en/', SALIDA), { recursive: true });
await cp(new URL('./public/', import.meta.url), SALIDA, { recursive: true });
await writeFile(new URL('index.html', SALIDA), pagina('es'));
await writeFile(new URL('en/index.html', SALIDA), pagina('en'));
await writeFile(new URL('404.html', SALIDA), pagina404());
await writeFile(new URL('sitemap.xml', SALIDA), sitemap);
await writeFile(new URL('robots.txt', SALIDA), `User-agent: *\nAllow: /\n\nSitemap: ${perfil.sitio}sitemap.xml\n`);
await writeFile(new URL('.nojekyll', SALIDA), '');

console.log(`Listo: dist/ con ${proyectos.length} proyectos en español e inglés.`);
