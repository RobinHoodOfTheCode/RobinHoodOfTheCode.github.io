// Genera el sitio estático en dist/: index.html (español) y en/index.html (inglés).
// Sin dependencias: node build.mjs
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { perfil, categorias, commits, textos, proyectos } from './src/contenido.mjs';

const SALIDA = new URL('./dist/', import.meta.url);
const CAPTURAS = new URL('./public/assets/capturas/', import.meta.url);
const ANIO = new Date().getFullYear();

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// El único script en línea: fija el tema antes de pintar, para que no parpadee.
// El sitio es oscuro salvo que la persona elija el tema claro.
const SCRIPT_TEMA =
  "(function(){var r=document.documentElement;try{r.dataset.theme=localStorage.getItem('tema')==='light'?'light':'dark'}catch(e){r.dataset.theme='dark'}r.classList.add('js')})();";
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

// Ancho y alto de un WebP, para reservar su espacio y que la página no salte al cargar.
function dimensiones(ruta) {
  const b = readFileSync(ruta);
  const tipo = b.toString('ascii', 12, 16);
  if (tipo === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  if (tipo === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  if (tipo === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
  }
  throw new Error(`No reconozco el formato de ${ruta}`);
}

for (const p of proyectos) {
  for (const c of p.capturas ?? []) {
    const ruta = new URL(c.archivo, CAPTURAS);
    if (!existsSync(ruta)) throw new Error(`Falta la captura ${c.archivo} del proyecto ${p.id}`);
    Object.assign(c, dimensiones(ruta));
  }
}

const svg = (trazos, tam = 18, extra = '') =>
  `<svg viewBox="0 0 24 24" width="${tam}" height="${tam}" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"${extra}>${trazos}</svg>`;

const icono = {
  github:
    '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  correo: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  abajo: svg('<path d="M12 5v14M19 12l-7 7-7-7"/>'),
  candado: svg('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', 13),
  sol: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>', 18, ' class="tema__sol"'),
  luna: svg('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>', 18, ' class="tema__luna"'),
  escudo: svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>', 16),
  pin: svg('<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>', 15),
  ampliar: svg('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', 15),
  copiar: svg('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', 15),
  cerrar: svg('<path d="M18 6 6 18M6 6l12 12"/>', 20),
  izquierda: svg('<path d="m15 18-6-6 6-6"/>', 26),
  derecha: svg('<path d="m9 18 6-6-6-6"/>', 26),
  birrete: svg('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>', 20),
  medalla: svg('<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>', 15),
};

// Un ícono por grupo de habilidades, en el orden de `habilidades.grupos`.
const iconosHabilidades = [
  '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
  '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>',
  '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>',
  '<rect x="3" y="2" width="18" height="20" rx="2"/><path d="M3 9h18M3 15h18M7 5.5h.01M7 12h.01M7 18.5h.01"/>',
  '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 10h4v4h-4z"/>',
];

// Un ícono por paso del método, en el orden de `metodo.items`.
const iconosMetodo = [
  '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  '<path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L15 8V2"/><path d="M8 2h8M7 14h10"/>',
  '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>',
  '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 10h4v4h-4z"/>',
];

const luces = '<span class="luces" aria-hidden="true"><i></i><i></i><i></i></span>';

function cabecera(n, antetitulo, titulo, id, entrada) {
  return `<header class="seccion__cabecera revelar">
          <p class="antetitulo"><span class="antetitulo__n" aria-hidden="true">${String(n).padStart(2, '0')} //</span> ${esc(antetitulo)}</p>
          <h2 id="${id}">${esc(titulo)}</h2>${entrada ? `\n          <p>${esc(entrada)}</p>` : ''}
        </header>`;
}

// Captura principal del proyecto, en un marco de ventana. Abre el visor con todas.
function ventana(p, lang, t, d, pre) {
  const capturas = p.capturas ?? [];
  if (!capturas.length) return '';
  const lista = capturas.map((c) => ({ src: `${pre}assets/capturas/${c.archivo}`, alt: c[lang], w: c.w, h: c.h }));
  const [primera] = lista;
  const n = lista.length;
  return `<a class="ventana" href="${primera.src}" data-capturas="${esc(JSON.stringify(lista))}" data-titulo="${esc(d.titulo)}" aria-label="${esc(t.proyectos.capturas(n))}: ${esc(d.titulo)}">
              <span class="ventana__barra" aria-hidden="true">${luces}<span class="ventana__url">${icono.candado}${esc(p.id)}</span>${n > 1 ? `<span class="ventana__n">${n}</span>` : ''}</span>
              <span class="ventana__lienzo"><img src="${primera.src}" width="${primera.w}" height="${primera.h}" alt="${esc(primera.alt)}" loading="lazy" decoding="async"></span>
              <span class="ventana__ampliar" aria-hidden="true">${icono.ampliar}${esc(t.proyectos.capturas(n))}</span>
            </a>`;
}

function tarjeta(p, lang, t, derecha, pre) {
  const d = p[lang];
  const cliente = (lang === 'en' && p.clienteEn) || p.cliente;
  const stack = (lang === 'en' && p.stackEn) || p.stack;
  const idTitulo = `p-${p.id}`;
  const conCaptura = Boolean(p.capturas?.length);
  const clases = ['tarjeta', 'revelar', p.destacado && 'tarjeta--destacada', derecha && 'tarjeta--derecha', conCaptura && 'tarjeta--captura']
    .filter(Boolean)
    .join(' ');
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
            ${ventana(p, lang, t, d, pre)}
            <div class="tarjeta__texto">
              <p class="tarjeta__meta"><span class="etiqueta" data-cat="${p.categoria}">${esc(t.categorias[p.categoria])}</span><span>${esc(cliente)} · ${esc(p.anio)}</span></p>
              <h3 id="${idTitulo}">${esc(d.titulo)}</h3>
              <p class="tarjeta__resumen">${esc(d.resumen)}</p>
              ${cifra}
              ${cuerpo}
              <div class="tarjeta__pie">
                <ul class="chips" aria-label="Stack">${stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
                <p class="tarjeta__rol"><span class="sr-only">${esc(t.proyectos.rol)}: </span>${esc(d.rol)}${estado}</p>
              </div>
            </div>
          </article>
        </li>`;
}

// Barras horizontales de un solo color, de mayor a menor, dentro de una terminal.
// Los anchos van como atributos de SVG en porcentaje porque la CSP no permite atributos style.
function terminal(lang, t) {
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
  return `<figure class="terminal entra entra-4" aria-labelledby="grafica-titulo" data-terminal>
          <div class="terminal__barra" aria-hidden="true">${luces}<span class="terminal__titulo">${esc(t.terminal.titulo)}</span></div>
          <div class="terminal__cuerpo">
            <p class="terminal__cmd" aria-hidden="true"><span class="terminal__prompt">$</span> <span data-escribir>${esc(t.terminal.comando)}</span><span class="cursor"></span></p>
            <figcaption>
              <p class="grafica__titulo" id="grafica-titulo">${esc(t.grafica.titulo)}</p>
              <p class="grafica__nota">${esc(t.grafica.nota)}</p>
            </figcaption>
            <ol class="barras" role="list">${filas}
            </ol>
          </div>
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
  const tarjetas = proyectos.map((p) => tarjeta(p, lang, t, p.destacado && destacadoN++ % 2 === 1, pre)).join('');

  const titulo = esc(t.hero.titulo).replace(esc(t.hero.resalte), `<em>${esc(t.hero.resalte)}</em>`);
  const { usuario, dominio } = perfil.correo;
  const correoOculto = t.contacto.correoOculto.replace('{u}', usuario).replace('{d}', dominio);

  const persona = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: perfil.nombre,
    alternateName: perfil.nombreCompleto,
    url,
    image: `${perfil.sitio}assets/foto.jpg`,
    jobTitle: t.hero.cargo,
    worksFor: { '@type': 'Organization', name: 'BANADESA' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Universidad Isabel I' },
      { '@type': 'CollegeOrUniversity', name: 'Universidad Tecnológica de Honduras' },
    ],
    address: { '@type': 'PostalAddress', addressLocality: 'Tegucigalpa', addressCountry: 'HN' },
    sameAs: [perfil.github, perfil.linkedin],
    knowsAbout: ['Cybersecurity', '.NET', 'React', 'PostgreSQL', 'SQL Server', 'DevOps', 'Active Directory', 'ISO/IEC 27001', 'NIST CSF'],
  };

  const nav = ['proyectos', 'trayectoria', 'formacion', 'habilidades', 'contacto'];
  const f = t.formacion;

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
  <meta name="color-scheme" content="dark light">
  <meta name="theme-color" content="#04080d">
  <meta property="og:type" content="profile">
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
  <link rel="preload" href="${pre}assets/fuentes/space-grotesk.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${pre}assets/fuentes/jetbrains-mono.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${pre}assets/estilos.css">
  <script>${SCRIPT_TEMA}</script>
  <script src="${pre}assets/app.js" defer></script>
  <script type="application/ld+json">${JSON.stringify(persona)}</script>
</head>
<body>
  <a class="saltar" href="#contenido">${esc(t.saltar)}</a>

  <header class="cabecera">
    <div class="contenedor cabecera__fila">
      <a class="marca" href="#inicio"><span class="marca__monograma" data-texto="RC" aria-hidden="true">RC</span><span class="marca__nombre">${esc(perfil.nombre)}</span></a>
      <nav class="nav" aria-label="${esc(t.menu)}">
        ${nav.map((s) => `<a href="#${s}">${esc(t.nav[s])}</a>`).join('\n        ')}
      </nav>
      <div class="acciones">
        <nav class="idioma" aria-label="${esc(t.idioma)}">
          ${idiomas.map((i) => `<a href="${i.href}" hreflang="${i.code}" lang="${i.code}"${i.code === lang ? ' aria-current="page"' : ''}>${i.code.toUpperCase()}</a>`).join('')}
        </nav>
        <button class="tema" type="button" aria-label="${esc(t.tema)}" title="${esc(t.tema)}" data-tema>${icono.sol}${icono.luna}</button>
      </div>
    </div>
    <span class="progreso" aria-hidden="true"></span>
  </header>

  <main id="contenido">
    <section class="hero" id="inicio">
      <canvas class="red" aria-hidden="true"></canvas>
      <div class="contenedor">
        <ul class="hud entra entra-1" role="list" aria-label="${esc(t.hud.etiqueta)}">
          ${t.hud.items.map((x, i) => `<li>${i === 0 ? '<span class="hud__punto" aria-hidden="true"></span>' : ''}${esc(x)}</li>`).join('')}
        </ul>
        <div class="hero__rejilla">
          <div class="hero__texto">
            <div class="identidad entra entra-2">
              <div class="retrato">
                <picture>
                  <source srcset="${pre}assets/foto.webp" type="image/webp">
                  <img src="${pre}assets/foto.jpg" width="480" height="480" alt="${esc(t.hero.foto)}" fetchpriority="high">
                </picture>
                <span class="retrato__escaner" aria-hidden="true"></span>
              </div>
              <div class="identidad__texto">
                <p class="identidad__nombre">${esc(perfil.nombreCompleto)}</p>
                <p class="identidad__titulo">${esc(t.hero.antetitulo)}</p>
                <p class="identidad__cargo">${icono.escudo}${esc(t.hero.cargo)}</p>
                <p class="identidad__lugar">${icono.pin}${esc(t.hero.lugar)}</p>
              </div>
            </div>
            <h1 class="entra entra-3">${titulo}</h1>
            <p class="entrada entra entra-4">${esc(t.hero.entrada)}</p>
            <div class="botones entra entra-5">
              <a class="boton boton--primario" href="#proyectos">${esc(t.hero.verProyectos)}${icono.abajo}</a>
              <a class="boton" href="${esc(perfil.linkedin)}" rel="me noopener">${icono.linkedin}LinkedIn</a>
              <a class="boton" href="${esc(perfil.github)}" rel="me noopener">${icono.github}GitHub</a>
            </div>
          </div>
          ${terminal(lang, t)}
        </div>
        <dl class="cifras entra entra-6">
          ${t.cifras.map((c) => `<div><dt>${esc(c.texto)}</dt><dd data-contar>${esc(c.valor)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
    </section>

    <section class="seccion" id="proyectos" aria-labelledby="proyectos-titulo">
      <div class="contenedor">
        ${cabecera(1, t.proyectos.antetitulo, t.proyectos.titulo, 'proyectos-titulo', t.proyectos.entrada)}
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
        ${cabecera(2, t.trayectoria.antetitulo, t.trayectoria.titulo, 'trayectoria-titulo', t.trayectoria.entrada)}
        <ol class="linea" role="list" data-linea>
          ${t.trayectoria.items.map((i) => `<li class="revelar">
            <p class="linea__fecha">${esc(i.fecha)}</p>
            <h3>${esc(i.lugar)}</h3>
            <p class="linea__cargo">${esc(i.cargo)}</p>
            <p class="linea__texto">${esc(i.texto)}</p>${i.puntos ? `
            <ul class="linea__puntos">${i.puntos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <section class="seccion" id="formacion" aria-labelledby="formacion-titulo">
      <div class="contenedor">
        ${cabecera(3, f.antetitulo, f.titulo, 'formacion-titulo')}
        <div class="formacion">
          <div>
            <h3 class="subtitulo revelar">${esc(f.estudiosTitulo)}</h3>
            <ul class="paneles" role="list">
              ${f.estudios.map((e) => `<li class="panel revelar">
                <span class="panel__icono">${icono.birrete}</span>
                <div>
                  <h4>${esc(e.titulo)}</h4>
                  <p class="panel__lugar">${esc(e.lugar)}</p>
                  <p>${esc(e.texto)}</p>
                </div>
              </li>`).join('\n              ')}
            </ul>
            <h3 class="subtitulo revelar">${esc(f.idiomasTitulo)}</h3>
            <ul class="idiomas revelar" role="list">
              ${f.idiomas.map((i) => `<li><strong>${esc(i.nombre)}</strong><span>${esc(i.nivel)}</span></li>`).join('')}
            </ul>
          </div>
          <div>
            <h3 class="subtitulo revelar">${esc(f.premiosTitulo)}</h3>
            <ol class="paneles" role="list">
              ${f.premios.map((p) => `<li class="panel panel--premio revelar">
                <span class="panel__anio">${esc(p.anio)}</span>
                <div>
                  <h4>${esc(p.titulo)}</h4>
                  <p>${esc(p.texto)}</p>
                  <p class="panel__lugar">${icono.medalla}${esc(p.entidad)}</p>
                </div>
              </li>`).join('\n              ')}
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section class="seccion seccion--alterna" id="habilidades" aria-labelledby="habilidades-titulo">
      <div class="contenedor">
        ${cabecera(4, t.habilidades.antetitulo, t.habilidades.titulo, 'habilidades-titulo')}
        <div class="habilidades">
          ${t.habilidades.grupos.map((g, i) => `<div class="grupo revelar">
            <h3><span class="grupo__icono">${svg(iconosHabilidades[i] ?? iconosHabilidades[0], 18)}</span>${esc(g.titulo)}</h3>
            <ul class="chips" role="list">${g.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          </div>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="seccion" id="metodo" aria-labelledby="metodo-titulo">
      <div class="contenedor">
        ${cabecera(5, t.metodo.antetitulo, t.metodo.titulo, 'metodo-titulo')}
        <ol class="metodo" role="list">
          ${t.metodo.items.map((m, i) => `<li class="revelar">
            <span class="metodo__cabeza"><span class="metodo__icono">${svg(iconosMetodo[i] ?? iconosMetodo[0], 20)}</span><span class="metodo__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span></span>
            <h3>${esc(m.titulo)}</h3>
            <p>${esc(m.texto)}</p>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <section class="seccion" id="contacto" aria-labelledby="contacto-titulo">
      <div class="contenedor">
        <div class="contacto revelar">
          <div class="radar" aria-hidden="true"><span class="radar__barrido"></span><span class="radar__punto"></span><span class="radar__punto"></span><span class="radar__punto"></span>${svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>', 64, ' class="radar__escudo"')}</div>
          <p class="contacto__cmd" aria-hidden="true"><span class="terminal__prompt">$</span> ${esc(t.contacto.comando)}<span class="cursor"></span></p>
          <p class="antetitulo"><span class="antetitulo__n" aria-hidden="true">06 //</span> ${esc(t.contacto.antetitulo)}</p>
          <h2 id="contacto-titulo">${esc(t.contacto.titulo)}</h2>
          <p>${esc(t.contacto.texto)}</p>
          <p class="contacto__correo">${icono.correo}<span data-correo-texto>${esc(correoOculto)}</span><button class="copiar" type="button" data-copiar data-texto-copiado="${esc(t.contacto.copiado)}" hidden>${icono.copiar}<span>${esc(t.contacto.copiar)}</span></button></p>
          <p class="sr-only" aria-live="polite" data-copiar-estado></p>
          <div class="botones">
            <a class="boton boton--primario" href="#contacto" data-correo data-u="${esc(usuario)}" data-d="${esc(dominio)}">${icono.correo}${esc(t.contacto.correo)}</a>
            <a class="boton" href="${esc(perfil.linkedin)}" rel="me noopener">${icono.linkedin}LinkedIn</a>
            <a class="boton" href="${esc(perfil.github)}" rel="me noopener">${icono.github}GitHub</a>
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
    <div class="contenedor">
      <p class="pie__seguridad">${icono.escudo}<span>${esc(t.pieSeguridad)} <code>script-src 'self' 'sha256-${HASH_TEMA.slice(0, 12)}…'</code></span></p>
    </div>
  </footer>

  <dialog class="visor" aria-label="${esc(t.visor.etiqueta)}" data-visor data-cuenta="${esc(t.visor.cuenta)}">
    <div class="visor__marco">
      <div class="visor__barra">${luces}<p class="visor__titulo" data-visor-titulo></p><span class="visor__cuenta" data-visor-cuenta></span><button class="visor__cerrar" type="button" data-visor-cerrar aria-label="${esc(t.visor.cerrar)}">${icono.cerrar}</button></div>
      <figure class="visor__figura">
        <img data-visor-img alt="" width="1280" height="800">
        <figcaption data-visor-pie></figcaption>
      </figure>
      <button class="visor__nav visor__nav--ant" type="button" data-visor-ant aria-label="${esc(t.visor.anterior)}">${icono.izquierda}</button>
      <button class="visor__nav visor__nav--sig" type="button" data-visor-sig aria-label="${esc(t.visor.siguiente)}">${icono.derecha}</button>
    </div>
  </dialog>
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
  <meta name="theme-color" content="#04080d">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/estilos.css">
  <script>${SCRIPT_TEMA}</script>
</head>
<body>
  <main class="no-encontrado">
    <p class="terminal__cmd"><span class="terminal__prompt">$</span> curl -I ruta → 404 Not Found<span class="cursor"></span></p>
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

const nCapturas = proyectos.reduce((s, p) => s + (p.capturas?.length ?? 0), 0);
console.log(`Listo: dist/ con ${proyectos.length} proyectos y ${nCapturas} capturas, en español e inglés.`);
