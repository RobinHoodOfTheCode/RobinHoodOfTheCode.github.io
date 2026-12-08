// Tema, filtros de proyectos y aparición al hacer scroll. Sin dependencias.
(() => {
  const raiz = document.documentElement;

  // Tema claro u oscuro, recordado en este navegador.
  document.querySelector('[data-tema]')?.addEventListener('click', () => {
    const tema = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
    raiz.dataset.theme = tema;
    try {
      localStorage.setItem('tema', tema);
    } catch {
      /* almacenamiento bloqueado: el cambio dura hasta recargar */
    }
  });

  // Borde de la cabecera al bajar.
  const cabecera = document.querySelector('.cabecera');
  if (cabecera) {
    const marcar = () => cabecera.classList.toggle('con-borde', window.scrollY > 8);
    marcar();
    window.addEventListener('scroll', marcar, { passive: true });
  }

  // Filtros por sector.
  const filtros = document.querySelector('.filtros');
  const tarjetas = [...document.querySelectorAll('.tarjeta')];
  const estado = document.querySelector('[data-estado]');
  if (filtros && tarjetas.length) {
    filtros.hidden = false;
    const botones = [...filtros.querySelectorAll('[data-filtro]')];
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

  // Aparición suave al entrar en pantalla.
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revelables = document.querySelectorAll('.revelar');
  if (!sinMovimiento && 'IntersectionObserver' in window && revelables.length) {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);
          }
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
})();
