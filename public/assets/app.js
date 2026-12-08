// Tema, filtros, animaciones, visor de capturas y contacto. Sin dependencias.
(() => {
  const raiz = document.documentElement;
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anima = !sinMovimiento && 'IntersectionObserver' in window;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // ---------- Tema oscuro o claro, recordado en este navegador ----------
  const alCambiarTema = [];
  $('[data-tema]')?.addEventListener('click', () => {
    const tema = raiz.dataset.theme === 'light' ? 'dark' : 'light';
    raiz.dataset.theme = tema;
    try {
      localStorage.setItem('tema', tema);
    } catch {
      /* almacenamiento bloqueado: el cambio dura hasta recargar */
    }
    alCambiarTema.forEach((f) => f());
  });

  // ---------- Filtros por sector ----------
  const filtros = $('.filtros');
  const tarjetas = $$('.tarjeta');
  const estado = $('[data-estado]');
  if (filtros && tarjetas.length) {
    filtros.hidden = false;
    const botones = $$('[data-filtro]', filtros);
    filtros.addEventListener('click', (e) => {
      const boton = e.target.closest('[data-filtro]');
      if (!boton) return;
      const filtro = boton.dataset.filtro;
      botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
      let visibles = 0;
      for (const t of tarjetas) {
        const ver = filtro === 'todos' || t.dataset.cat === filtro;
        t.hidden = !ver;
        if (ver) {
          visibles += 1;
          t.classList.add('visible');
        }
      }
      if (estado) {
        estado.textContent =
          visibles === 1 ? estado.dataset.uno : estado.dataset.varios.replace('{n}', String(visibles));
      }
    });
  }

  // ---------- Luz que sigue al puntero en las tarjetas ----------
  if (window.matchMedia('(hover: hover)').matches) {
    for (const a of $$('.tarjeta article')) {
      a.addEventListener('pointermove', (e) => {
        const r = a.getBoundingClientRect();
        a.style.setProperty('--mx', `${e.clientX - r.left}px`);
        a.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    }
  }

  // ---------- Scroll: borde y progreso de la cabecera, línea de tiempo, sección activa ----------
  const cabecera = $('.cabecera');
  const linea = $('[data-linea]');
  const enlaces = $$('.nav a');
  const secciones = enlaces.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  let pendiente = false;
  const alDesplazar = () => {
    pendiente = false;
    const y = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (cabecera) {
      cabecera.classList.toggle('con-borde', y > 8);
      cabecera.style.setProperty('--progreso', total > 0 ? (y / total).toFixed(4) : '0');
    }
    if (linea && anima) {
      const r = linea.getBoundingClientRect();
      const avance = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height));
      linea.style.setProperty('--avance', avance.toFixed(4));
    }
    let actual = null;
    for (const s of secciones) if (s.getBoundingClientRect().top <= 140) actual = s;
    enlaces.forEach((a) => {
      if (actual && a.hash === `#${actual.id}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(alDesplazar);
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', alDesplazar, { passive: true });
  alDesplazar();

  // ---------- Aparición escalonada al entrar en pantalla ----------
  const revelables = $$('.revelar');
  if (anima && revelables.length) {
    const terminar = (el, retraso) => {
      // Al terminar, el elemento recupera sus propias transiciones (hover, bordes).
      setTimeout(() => {
        el.style.transitionDelay = '';
        el.classList.remove('revelar');
      }, 800 + retraso);
    };
    const observador = new IntersectionObserver(
      (entradas) => {
        let k = 0;
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          const el = entrada.target;
          const retraso = Math.min(k, 5) * 80;
          k += 1;
          el.style.transitionDelay = `${retraso}ms`;
          el.classList.add('visible');
          observador.unobserve(el);
          terminar(el, retraso);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    revelables.forEach((el) => {
      // Lo que ya está en pantalla al cargar no se anima.
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('visible');
      else observador.observe(el);
    });
    raiz.classList.add('anima');
  }

  // ---------- Terminal: escribe el comando y luego crecen las barras ----------
  const terminal = $('[data-terminal]');
  const comando = $('[data-escribir]');
  if (terminal && comando && anima) {
    const texto = comando.textContent;
    comando.textContent = '';
    let i = 0;
    const escribir = () => {
      i += 1;
      comando.textContent = texto.slice(0, i);
      if (i < texto.length) setTimeout(escribir, 22 + Math.random() * 30);
      else setTimeout(() => terminal.classList.add('listo'), 250);
    };
    setTimeout(escribir, 900);
  }

  // ---------- Cifras que cuentan hasta su valor ----------
  const cifras = $$('[data-contar]');
  if (anima && cifras.length) {
    const formato = new Intl.NumberFormat('en-US');
    const contar = (dd) => {
      const original = dd.textContent;
      const m = original.match(/^(\D*)([\d,]+)(\D*)$/);
      if (!m) return;
      const meta = Number(m[2].replace(/,/g, ''));
      const inicio = performance.now();
      const duracion = 1600;
      const paso = (ahora) => {
        const t = Math.min(1, (ahora - inicio) / duracion);
        const suave = 1 - Math.pow(2, -10 * t);
        dd.textContent = t < 1 ? `${m[1]}${formato.format(Math.round(meta * suave))}${m[3]}` : original;
        if (t < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    };
    const obsCifras = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          obsCifras.unobserve(e.target);
          setTimeout(() => contar(e.target), 650);
        }
      },
      { threshold: 0.4 },
    );
    cifras.forEach((dd) => obsCifras.observe(dd));
  }

  // ---------- Red de nodos de la portada ----------
  const lienzo = $('.red');
  const hero = $('.hero');
  const ctx = lienzo?.getContext?.('2d');
  if (lienzo && hero && ctx) {
    const DIST = 150;
    let ancho = 0;
    let alto = 0;
    let nodos = [];
    let paquetes = [];
    let puntero = null;
    let enPantalla = true;
    let raf = 0;
    let colorNodo = '61 245 180';
    let colorLinea = '56 189 248';

    const leerColores = () => {
      const cs = getComputedStyle(raiz);
      colorNodo = cs.getPropertyValue('--red-nodo').trim() || colorNodo;
      colorLinea = cs.getPropertyValue('--red-linea').trim() || colorLinea;
    };

    const medir = () => {
      const r = lienzo.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ancho = r.width;
      alto = r.height;
      lienzo.width = Math.round(ancho * dpr);
      lienzo.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, Math.max(26, (ancho * alto) / 15000)));
      nodos = Array.from({ length: n }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.3 + 0.7,
      }));
      paquetes = [];
    };

    const dibujar = (mover) => {
      ctx.clearRect(0, 0, ancho, alto);
      if (mover) {
        for (const n of nodos) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > ancho) n.vx *= -1;
          if (n.y < 0 || n.y > alto) n.vy *= -1;
        }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodos.length; i += 1) {
        for (let j = i + 1; j < nodos.length; j += 1) {
          const a = nodos[i];
          const b = nodos[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < DIST) {
            ctx.strokeStyle = `rgb(${colorLinea} / ${((1 - d / DIST) * 0.32).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      if (puntero) {
        for (const n of nodos) {
          const d = Math.hypot(n.x - puntero.x, n.y - puntero.y);
          if (d < 190) {
            ctx.strokeStyle = `rgb(${colorNodo} / ${((1 - d / 190) * 0.55).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(puntero.x, puntero.y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = `rgb(${colorNodo} / 0.8)`;
      for (const n of nodos) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!mover) return;
      // Paquetes que viajan por los enlaces, como tráfico de red.
      if (paquetes.length < 7 && Math.random() < 0.05) {
        const a = nodos[Math.floor(Math.random() * nodos.length)];
        const b = nodos.find((o) => o !== a && Math.hypot(o.x - a.x, o.y - a.y) < DIST);
        if (b) paquetes.push({ a, b, t: 0 });
      }
      ctx.shadowColor = `rgb(${colorNodo})`;
      ctx.shadowBlur = 10;
      ctx.fillStyle = `rgb(${colorNodo})`;
      paquetes = paquetes.filter((p) => {
        p.t += 0.014;
        if (p.t >= 1 || Math.hypot(p.a.x - p.b.x, p.a.y - p.b.y) > DIST * 1.2) return false;
        ctx.beginPath();
        ctx.arc(p.a.x + (p.b.x - p.a.x) * p.t, p.a.y + (p.b.y - p.a.y) * p.t, 1.9, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });
      ctx.shadowBlur = 0;
    };

    const cuadro = () => {
      if (!enPantalla || document.hidden) {
        raf = 0;
        return;
      }
      dibujar(true);
      raf = requestAnimationFrame(cuadro);
    };
    const arrancar = () => {
      if (sinMovimiento) dibujar(false);
      else if (!raf) raf = requestAnimationFrame(cuadro);
    };

    leerColores();
    medir();
    arrancar();
    alCambiarTema.push(() => {
      leerColores();
      if (sinMovimiento) dibujar(false);
    });

    let reMedir = 0;
    new ResizeObserver(() => {
      cancelAnimationFrame(reMedir);
      reMedir = requestAnimationFrame(() => {
        medir();
        if (sinMovimiento) dibujar(false);
      });
    }).observe(lienzo);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => {
        enPantalla = e.isIntersecting;
        if (enPantalla) arrancar();
      }).observe(hero);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) arrancar();
    });
    if (!sinMovimiento) {
      hero.addEventListener('pointermove', (e) => {
        const r = lienzo.getBoundingClientRect();
        puntero = { x: e.clientX - r.left, y: e.clientY - r.top };
      });
      hero.addEventListener('pointerleave', () => {
        puntero = null;
      });
    }
  }

  // ---------- Visor de capturas ----------
  const visor = $('[data-visor]');
  if (visor && typeof visor.showModal === 'function') {
    const img = $('[data-visor-img]', visor);
    const pie = $('[data-visor-pie]', visor);
    const titulo = $('[data-visor-titulo]', visor);
    const cuenta = $('[data-visor-cuenta]', visor);
    const ant = $('[data-visor-ant]', visor);
    const sig = $('[data-visor-sig]', visor);
    let lista = [];
    let i = 0;
    const mostrar = (n) => {
      i = (n + lista.length) % lista.length;
      const c = lista[i];
      img.width = c.w;
      img.height = c.h;
      img.src = c.src;
      img.alt = c.alt;
      pie.textContent = c.alt;
      cuenta.textContent =
        lista.length > 1 ? visor.dataset.cuenta.replace('{i}', String(i + 1)).replace('{n}', String(lista.length)) : '';
      ant.hidden = lista.length < 2;
      sig.hidden = lista.length < 2;
    };
    document.addEventListener('click', (e) => {
      const enlace = e.target.closest('.ventana');
      if (!enlace || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      try {
        lista = JSON.parse(enlace.dataset.capturas);
      } catch {
        return;
      }
      titulo.textContent = enlace.dataset.titulo;
      mostrar(0);
      visor.showModal();
    });
    ant.addEventListener('click', () => mostrar(i - 1));
    sig.addEventListener('click', () => mostrar(i + 1));
    $('[data-visor-cerrar]', visor).addEventListener('click', () => visor.close());
    visor.addEventListener('click', (e) => {
      if (e.target === visor) visor.close();
    });
    visor.addEventListener('keydown', (e) => {
      if (lista.length < 2) return;
      if (e.key === 'ArrowLeft') mostrar(i - 1);
      if (e.key === 'ArrowRight') mostrar(i + 1);
    });
  }

  // ---------- Correo: se arma aquí para que no quede entero en el HTML ----------
  const botonCorreo = $('[data-correo]');
  if (botonCorreo) {
    const direccion = `${botonCorreo.dataset.u}@${botonCorreo.dataset.d}`;
    botonCorreo.href = `mailto:${direccion}`;
    const texto = $('[data-correo-texto]');
    if (texto) texto.textContent = direccion;
    const copiar = $('[data-copiar]');
    const aviso = $('[data-copiar-estado]');
    if (copiar && navigator.clipboard && window.isSecureContext) {
      copiar.hidden = false;
      const etiqueta = $('span', copiar);
      const original = etiqueta.textContent;
      copiar.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(direccion);
        } catch {
          return;
        }
        copiar.classList.add('hecho');
        etiqueta.textContent = copiar.dataset.textoCopiado;
        if (aviso) aviso.textContent = copiar.dataset.textoCopiado;
        setTimeout(() => {
          copiar.classList.remove('hecho');
          etiqueta.textContent = original;
        }, 2200);
      });
    }
  }
})();
