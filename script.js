/*
  script.js — rellena la página con el contenido de datos.js y le da vida: carruseles, menú, entradas animadas, formulario.
  No hace falta tocarlo para cambiar textos, servicios o datos de contacto: eso va en datos.js.
  Se carga desde el <head> (después de datos.js) para marcar <html> antes del primer pintado.
  El motor de los carruseles (arrastre con dedo o ratón, puntos que se llenan, modo de tres tarjetas) sigue la técnica
  del proyecto del estudio G&P.
*/
'use strict';

/* Las entradas animadas parten de "oculto" solo si este script corre. Plan B: si no arranca en 3 s, se muestra todo sin animar. */
document.documentElement.classList.add('js');
setTimeout(() => {
  if (!document.documentElement.dataset.app) document.documentElement.classList.remove('js');
}, 3000);

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const D = window.DATOS;
  if (!D) { root.classList.remove('js'); console.error('Falta datos.js (debe cargarse antes que script.js).'); return; }
  root.dataset.app = '1';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), D);
  const soloDigitos = (t) => String(t || '').replace(/\D/g, '');
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Crea un elemento: h('p', { class: 'x' }, 'texto', otroNodo) */
  function h(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      node.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined) continue;
      node.append(c.nodeType ? c : document.createTextNode(c));
    }
    return node;
  }

  /* Iconos de línea (trazo propio, no son logos de marcas) */
  const ICONOS = {
    chat: '<path d="M12 3.6a8.4 8.4 0 0 0-7.2 12.7L3.6 20.4l4.2-1.1A8.4 8.4 0 1 0 12 3.6z"/><path d="M9 9.4c.3 2.5 2.2 4.4 4.7 4.8l1.3-1.2-1.8-1-.9.7a3.6 3.6 0 0 1-1.6-1.6l.7-.9-1-1.8z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    cerrar: '<path d="M6 6l12 12M18 6L6 18"/>',
    izq: '<path d="M15 5l-7 7 7 7"/>',
    der: '<path d="M9 5l7 7-7 7"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'
  };
  const icono = (nombre, t = 20) => {
    const c = document.createElement('span');
    c.innerHTML = `<svg class="icon" viewBox="0 0 24 24" width="${t}" height="${t}" aria-hidden="true">${ICONOS[nombre] || ''}</svg>`;
    return c.firstChild;
  };

  /* Marca un elemento para que entre al aparecer en pantalla, con escalonado */
  const reveal = (node, i = 0) => { node.setAttribute('data-reveal', ''); node.style.setProperty('--i', i); return node; };

  /* Aviso breve en pantalla */
  const toast = $('#aviso');
  let toastTimer;
  function aviso(mensaje) {
    toast.textContent = mensaje;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 4600);
  }

  /* Foto con su tamaño real y una copia de 800 px para celulares (imagenes/web/chico/nombre-800.jpg) si la original es más ancha */
  function setImg(img, d, sizes) {
    if (!d) return img;
    img.src = d.src;
    img.alt = d.alt || '';
    if (d.ancho && d.alto) { img.width = d.ancho; img.height = d.alto; }
    if (d.ancho && d.ancho > 800) {
      const chico = d.src.replace('imagenes/web/', 'imagenes/web/chico/').replace(/\.jpg$/, '-800.jpg');
      img.srcset = `${chico} 800w, ${d.src} ${d.ancho}w`;
      img.sizes = sizes || '(max-width: 900px) 100vw, 600px';
    }
    if (d.posicion) img.style.objectPosition = d.posicion;
    return img;
  }

  /* ---------- Textos, imágenes e iconos sueltos ---------- */
  $$('[data-texto]').forEach((n) => { const v = get(n.getAttribute('data-texto')); if (v != null) n.textContent = v; });
  $$('img[data-imagen]').forEach((img) => setImg(img, get(img.getAttribute('data-imagen'))));
  $$('[data-icono]').forEach((n) => n.append(icono(n.getAttribute('data-icono'))));

  /* Secciones que se pueden apagar desde datos.js */
  if (!(D.resenas && D.resenas.visible !== false && D.resenas.items && D.resenas.items.length)) { const s = $('#resenas'); if (s) s.remove(); }
  if (!(D.equipo && D.equipo.miembros && D.equipo.miembros.length)) { const s = $('#equipo'); if (s) s.remove(); }

  const servicios = D.servicios.lista;
  const nombreArea = (id) => (servicios.find((s) => s.id === id) || {}).nombre || 'Consulta';

  /* ---------- Menú ---------- */
  const lista = $('[data-lista="navegacion"]');
  const toggle = $('.menu-toggle');
  const menu = $('#menu');
  const enlacesMenu = D.navegacion.filter(({ destino }) => $(destino)).map(({ texto, destino }, k) => {
    const a = h('a', { href: destino, 'data-destino': destino }, texto);
    lista.append(h('li', { style: `--k:${k}` }, a));
    return a;
  });

  function setMenu(abierto) {
    menu.classList.toggle('is-open', abierto);
    toggle.setAttribute('aria-expanded', String(abierto));
    $('.menu-toggle__text').textContent = abierto ? 'Cerrar' : 'Menú';
    toggle.firstElementChild.replaceChildren(icono(abierto ? 'cerrar' : 'menu'));
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
  window.matchMedia('(min-width: 1101px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* El cuadro de la sección que está en pantalla se pinta de azul */
  if ('IntersectionObserver' in window) {
    const vigia = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        const a = enlacesMenu.find((x) => x.getAttribute('data-destino') === `#${en.target.id}`);
        if (!a) return;
        if (en.isIntersecting) { enlacesMenu.forEach((x) => x.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); }
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    enlacesMenu.forEach((a) => { const s = $(a.getAttribute('data-destino')); if (s) vigia.observe(s); });
  }

  /* Desplazamiento suave solo al pulsar un enlace interno (el foco con teclado salta al instante) */
  let tSuave;
  document.addEventListener('click', (e) => {
    if (!e.target.closest('a[href^="#"]')) return;
    root.classList.add('smooth');
    clearTimeout(tSuave);
    tSuave = setTimeout(() => root.classList.remove('smooth'), 1200);
  });

  /* Barra de avance de la lectura, en el borde inferior de la barra de inicio */
  const progreso = $('.progress');
  let rafP = 0;
  const pintarProgreso = () => {
    rafP = 0;
    const total = root.scrollHeight - innerHeight;
    progreso.style.setProperty('--p', total > 0 ? Math.min(1, scrollY / total).toFixed(4) : 0);
  };
  addEventListener('scroll', () => { if (!rafP) rafP = requestAnimationFrame(pintarProgreso); }, { passive: true });
  pintarProgreso();

  /* ---------- Portada: datos con cifra y diapositivas ---------- */
  const datosPortada = $('#portada-datos');
  const cifras = [];
  (D.portada.datos || []).forEach((d) => {
    const valor = parseInt(String(d.valor).replace('{areas}', servicios.length), 10);
    const num = h('strong', {}, `${d.prefijo || ''}${valor}`);
    cifras.push({ nodo: num, valor, prefijo: d.prefijo || '' });
    datosPortada.append(h('li', {}, num, h('span', {}, d.texto)));
  });

  /* Cuenta de 0 al valor cuando la portada entra */
  function contar() {
    if (reducido) return;
    cifras.forEach(({ nodo, valor, prefijo }, i) => {
      const t0 = performance.now() + 250 + i * 120, dur = 1100;
      nodo.textContent = `${prefijo}0`;
      const paso = (ahora) => {
        const t = Math.min(1, Math.max(0, (ahora - t0) / dur));
        nodo.textContent = `${prefijo}${Math.round(valor * (1 - Math.pow(1 - t, 3)))}`;
        if (t < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
  }

  const insertarSlide = (escenario, slide) => escenario.insertBefore(slide, $('.carousel__arrow', escenario));

  const portada = $('.hero [data-carousel]');
  const escenarioPortada = $('#portada-carrusel');
  [
    { titulo: D.portada.tituloDiapositiva, texto: D.portada.textoDiapositiva, enlace: D.portada.enlaceDiapositiva, imagen: D.portada.imagen, area: null },
    ...servicios.map((s) => ({ titulo: s.nombre, texto: s.resumen, enlace: 'Consultar', imagen: s.imagen, area: s.id }))
  ].forEach((d, i) => {
    const img = setImg(h('img', { draggable: 'false', loading: i === 0 ? null : 'lazy', fetchpriority: i === 0 ? 'high' : null }), d.imagen, '(max-width: 900px) 100vw, 640px');
    insertarSlide(escenarioPortada, h('div', { class: 'slide', 'data-titulo': d.titulo },
      img,
      h('div', { class: 'slide__caption' },
        h('p', { class: 'slide__title' }, d.titulo),
        h('p', { class: 'slide__text' }, d.texto),
        h('a', { class: 'btn btn--primary btn--sm', href: '#contacto', 'data-area': d.area }, d.enlace)
      )
    ));
  });

  /* ---------- WhatsApp ---------- */
  const waNumero = soloDigitos(D.contacto.whatsapp);
  const waTexto = encodeURIComponent(D.contacto.whatsappMensaje || 'Hola, quisiera solicitar una consulta.');
  const waDestino = D.contacto.whatsappEnlace || (waNumero ? `https://wa.me/${waNumero}?text=${waTexto}` : '');
  $$('[data-whatsapp]').forEach((a) => {
    if (waDestino) { a.href = waDestino; a.target = '_blank'; a.rel = 'noopener'; return; }
    a.addEventListener('click', (e) => {
      e.preventDefault();
      aviso('Todavía no hay un número de WhatsApp configurado (datos.js). Mientras tanto, use el formulario de contacto.');
    });
  });

  /* ---------- Servicios ---------- */
  const tarjetas = $('#lista-servicios');
  const enlaceTarjeta = (texto, sobre, area) => {
    const t = h('span', { class: 'link-txt' }, texto, sobre ? h('span', { class: 'sr' }, ` sobre ${sobre}`) : null);
    const flecha = h('span', { class: 'svc__arrow', 'aria-hidden': 'true' }, icono('flecha', 18));
    return h('a', { class: 'svc__link', href: '#contacto', 'data-area': area }, t, flecha);
  };
  servicios.forEach((s, i) => {
    const img = setImg(h('img', { loading: 'lazy', decoding: 'async' }), s.imagen, '(max-width: 640px) 80vw, (max-width: 1000px) 50vw, 400px');
    const body = h('div', { class: 'svc__body' }, h('h3', {}, s.nombre), h('p', {}, s.resumen),
      s.puntos && s.puntos.length ? h('ul', { class: 'svc__points' }, s.puntos.map((p) => h('li', {}, p))) : null,
      enlaceTarjeta('Consultar', s.nombre, s.id));
    tarjetas.append(reveal(h('li', {}, h('article', { class: 'svc' }, h('div', { class: 'svc__media' }, img), body)), i % 3));
  });
  if (D.servicios.otraConsulta) {
    const o = D.servicios.otraConsulta;
    tarjetas.append(reveal(h('li', {}, h('article', { class: 'svc svc--cta' },
      h('div', { class: 'svc__body' }, h('h3', {}, o.nombre), h('p', {}, o.texto), enlaceTarjeta(o.enlace, null, 'otro')))), servicios.length % 3));
  }

  /* ---------- Cómo funciona ---------- */
  D.pasos.lista.forEach((p, i) => {
    $('#lista-pasos').append(reveal(h('li', { class: 'step' }, h('p', { class: 'step__n' }, String(i + 1)),
      h('div', { class: 'step__body' }, h('h3', {}, p.titulo), h('p', {}, p.texto))), i));
  });

  /* ---------- Quiénes somos, misión y visión (carrusel solo en celular) ---------- */
  const N = D.nosotros;
  const escenarioNosotros = $('#nosotros-escenario');
  insertarSlide(escenarioNosotros, h('div', { class: 'slide', 'data-titulo': N.titulo },
    h('div', { class: 'about' },
      h('div', { class: 'about__text' }, h('h2', { id: 'nosotros-titulo' }, N.titulo), h('div', { class: 'about__paras' }, N.parrafos.map((t) => h('p', {}, t)))),
      h('div', { class: 'about__photo photo' }, setImg(h('img', { loading: 'lazy', decoding: 'async', draggable: 'false' }), N.imagen, '(max-width: 720px) 90vw, 520px')))));
  [[N.mision, 'pillar--navy'], [N.vision, 'pillar--black']].forEach(([d, clase]) => {
    insertarSlide(escenarioNosotros, h('div', { class: 'slide', 'data-titulo': d.titulo },
      h('div', { class: `pillar ${clase}` }, h('h3', {}, d.titulo), h('p', {}, d.texto))));
  });

  /* ---------- Nuestro equipo ---------- */
  const equipo = $('#equipo-lista');
  if (equipo) {
    D.equipo.miembros.forEach((m, i) => {
      const retrato = m.foto
        ? h('div', { class: 'portrait' }, setImg(h('img', { loading: 'lazy', decoding: 'async' }), { src: m.foto, alt: m.alt, posicion: '50% 20%' }))
        : h('div', { class: 'portrait', role: 'img', 'aria-label': m.alt || m.nombre },
            h('span', { class: 'portrait__orn portrait__orn--a' }), h('span', { class: 'portrait__mono', 'aria-hidden': 'true' }, m.iniciales || ''), h('span', { class: 'portrait__orn portrait__orn--b' }));
      equipo.append(reveal(h('article', { class: 'team-card' }, retrato,
        h('div', { class: 'team-card__body' },
          h('p', { class: 'team-card__role' }, m.cargo),
          h('h3', { class: 'team-card__name' }, m.nombre),
          h('ul', { class: 'chips' }, [...(m.datos || []), ...(m.enfoque || [])].map((t) => h('li', {}, t))),
          h('div', { class: 'team-card__bio' }, (m.biografia || []).map((t) => h('p', {}, t))))), i));
    });
  }

  /* ---------- Valores ---------- */
  D.valores.lista.forEach((v) => {
    insertarSlide($('#valores-escenario'), h('div', { class: 'slide', 'data-titulo': v.nombre }, h('div', { class: 'value' }, h('h3', {}, v.nombre), h('p', {}, v.texto))));
  });

  /* ---------- Sedes ---------- */
  const sedes = D.sedes.lista;
  $('#sedes-titulo').textContent = sedes.length === 1 ? 'Nuestra sede en Lima' : `Nuestras ${sedes.length} sedes en Lima`;
  const marco = $('.sedes__map');
  const botonesSede = sedes.map((s, i) => {
    const meta = s.direccion ? [s.direccion, s.distrito].filter(Boolean).join(', ') : 'Dirección por confirmar';
    const b = h('button', { class: 'sede', type: 'button', 'aria-pressed': 'false' },
      h('span', { class: 'sede__icon' }, icono('pin', 22)),
      h('span', {}, h('span', { class: 'sede__name' }, s.nombre), h('span', { class: 'sede__meta' }, icono('pin', 14), meta)));
    b.addEventListener('click', () => elegirSede(i));
    $('#sedes-lista').append(h('li', {}, b));
    return b;
  });
  function elegirSede(i) {
    const s = sedes[i];
    botonesSede.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    const q = s.direccion ? [s.direccion, s.distrito, D.centro.ciudad, 'Perú'].filter(Boolean).join(', ') : 'Lima, Perú';
    $('#sedes-mapa').src = `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
    $('#sedes-mapa').title = `Mapa de ${s.nombre}`;
    $('#sedes-abrir').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
    const chip = $('#sedes-chip');
    chip.replaceChildren(icono('pin', 14), s.nombre);
    chip.style.animation = 'none'; void chip.offsetWidth; chip.style.animation = '';
    $('#sedes-nota').textContent = s.direccion ? `${[s.direccion, s.distrito].filter(Boolean).join(', ')}.` : 'Mapa general de Lima. La ubicación exacta de esta sede está por confirmar.';
  }
  elegirSede(0);
  /* En pantalla táctil el mapa empieza "dormido": un toque lo activa y tocar fuera lo duerme */
  marco.addEventListener('pointerdown', () => marco.classList.add('is-interactive'));
  document.addEventListener('pointerdown', (e) => { if (!marco.contains(e.target)) marco.classList.remove('is-interactive'); });

  /* ---------- Reseñas ---------- */
  const escenarioResenas = $('#resenas-escenario');
  if (escenarioResenas) {
    D.resenas.items.forEach((r) => {
      insertarSlide(escenarioResenas, h('div', { class: 'slide', 'data-titulo': r.nombre },
        h('article', { class: 'review' },
          h('div', { class: 'review__stars', 'aria-hidden': 'true' }, [0, 1, 2, 3, 4].map(() => h('span'))),
          h('p', { class: 'review__text' }, r.texto),
          h('div', { class: 'review__who' }, h('span', { class: 'review__avatar', 'aria-hidden': 'true' }, r.nombre.charAt(0)),
            h('span', {}, h('span', { class: 'review__name' }, r.nombre), h('span', { class: 'review__area' }, `Cliente · ${nombreArea(r.area)}`))))));
    });
  }

  /* ---------- Contacto ---------- */
  const C = D.contacto;
  const listaContacto = $('#contacto-lista');
  const fila = (clave, nodo) => listaContacto.append(h('li', {}, h('span', { class: 'k' }, clave), h('span', { class: 'v' }, nodo)));
  const enlace = (texto, href, externo) => h('a', Object.assign({ class: 'link', href }, externo ? { target: '_blank', rel: 'noopener' } : {}), texto);
  if (C.telefono) fila('Teléfono', enlace(C.telefono, `tel:${String(C.telefono).replace(/[^\d+]/g, '')}`));
  if (C.email) fila('Correo', enlace(C.email, `mailto:${C.email}`));
  if (C.horario) fila('Horario', C.horario);
  if (!listaContacto.children.length) listaContacto.hidden = true;

  /* Opciones del formulario: salen de la lista de servicios */
  const selArea = $('#f-area');
  selArea.append(h('option', { value: '' }, 'Elija un área'));
  servicios.forEach((s) => selArea.append(h('option', { value: s.id }, s.nombre)));
  selArea.append(h('option', { value: 'otro' }, 'Otro tema'));
  /* Un enlace "Consultar" deja elegida su área en el formulario */
  $$('[data-area]').forEach((a) => a.addEventListener('click', () => { selArea.value = a.getAttribute('data-area') || ''; }));

  $('#pie-anio').textContent = `© ${new Date().getFullYear()}`;

  /* ---------- Formulario ---------- */
  (function formulario() {
    const form = $('#formulario'), btn = $('#form-enviar'), estado = $('#form-estado');
    const textoBoton = btn.textContent;
    form.addEventListener('focusin', (e) => { if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) root.classList.add('is-typing'); });
    form.addEventListener('focusout', () => root.classList.remove('is-typing'));

    const reglas = [
      ['nombre', (v) => (v.trim().length >= 3 ? '' : 'Escriba su nombre y apellido.')],
      ['telefono', (v) => (soloDigitos(v).length >= 7 ? '' : 'Escriba un teléfono válido, con al menos 7 dígitos.')],
      ['email', (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Escriba un correo válido, por ejemplo nombre@correo.com.')],
      ['area', (v) => (v ? '' : 'Elija el área de su consulta.')],
      ['mensaje', (v) => (v.trim().length >= 10 ? '' : 'Cuéntenos brevemente su caso (al menos una frase).')]
    ];
    const campo = (n) => form.elements[n];
    function validar() {
      let primero = null;
      reglas.forEach(([n, regla]) => {
        const c = campo(n), msg = regla(c.value), er = $(`#e-${n}`);
        if (msg) { er.textContent = msg; er.hidden = false; c.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-describedby', er.id); if (!primero) primero = c; }
        else { er.hidden = true; c.removeAttribute('aria-invalid'); c.removeAttribute('aria-describedby'); }
      });
      return primero;
    }
    const mostrar = (texto, esError) => { estado.textContent = texto; estado.hidden = false; estado.classList.toggle('is-error', !!esError); };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      estado.hidden = true;
      const malo = validar();
      if (malo) { malo.focus(); return; }
      /* Campo trampa: un robot lo llena; no se envía nada */
      if (campo('_honey').value) { mostrar('Consulta enviada. Gracias.'); form.reset(); return; }
      const E = D.envio || {};
      if (!E.url) { mostrar('Modo de demostración: su consulta NO se envió porque el formulario aún no está conectado. Falta pegar la dirección de envío en datos.js (ver envio.url).', true); return; }

      const area = campo('area'), nombreSel = area.options[area.selectedIndex].text;
      const cuerpo = { nombre: campo('nombre').value.trim(), telefono: campo('telefono').value.trim(), email: campo('email').value.trim(), area: nombreSel, mensaje: campo('mensaje').value.trim(), _subject: `Consulta · ${nombreSel} · ${campo('nombre').value.trim()}` };
      Object.assign(cuerpo, E.extra || {});
      btn.disabled = true; btn.textContent = 'Enviando…';
      const ctrl = 'AbortController' in window ? new AbortController() : null;
      const tope = setTimeout(() => { if (ctrl) ctrl.abort(); }, E.tiempoMax || 12000);
      fetch(E.url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(cuerpo), signal: ctrl ? ctrl.signal : undefined })
        .then((r) => r.json().catch(() => ({})).then((j) => {
          const rechazo = j && (j.success === false || j.success === 'false' || j.ok === false || j.ok === 'false');
          if (!r.ok || rechazo) throw new Error('rechazado');
        }))
        .then(() => {
          mostrar('Consulta enviada. Gracias, le contactaremos pronto.');
          form.reset(); btn.textContent = 'Consulta enviada';
          setTimeout(() => { btn.textContent = textoBoton; btn.disabled = false; }, 4000);
        })
        .catch(() => {
          mostrar(`No pudimos enviar su consulta. Inténtelo de nuevo en unos minutos${C.email ? ` o escríbanos a ${C.email}` : ''}.`, true);
          btn.textContent = textoBoton; btn.disabled = false;
        })
        .then(() => clearTimeout(tope));
    });
  })();

  /* =====================================================================
     Carruseles
     ===================================================================== */

  /* Un solo carrusel para la portada y, en celular, quiénes somos, valores y reseñas. Recibe la raíz (.carousel); su escenario
     (.carousel__stage) ya trae las diapositivas (.slide, cada una con su nombre en `data-titulo`) y las flechas; los puntos se crean aquí.
     Devuelve `apagar`, que lo deja todo como estaba (las diapositivas vuelven a ser contenido normal). */
  function iniciarCarrusel(carrusel) {
    const escenario = $('.carousel__stage', carrusel);
    const puntos = $('.carousel__dots', carrusel);
    const flechaAtras = $('[data-carousel-prev]', carrusel);
    const flechaAdelante = $('[data-carousel-next]', carrusel);
    const DURACION = 550; // ms: la misma que la transición de .slide en style.css
    const slides = $$('.slide', escenario);
    const dots = [];
    let actual = 0, pendiente = null, observador = null;

    const escuchas = [];
    const escuchar = (destino, tipo, fn, op) => { destino.addEventListener(tipo, fn, op); escuchas.push(() => destino.removeEventListener(tipo, fn, op)); };

    slides.forEach((slide, i) => {
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'diapositiva');
      slide.setAttribute('aria-label', `${i + 1} de ${slides.length}`);
      const punto = h('button', { class: 'carousel__dot', type: 'button', 'aria-label': `Ir a la diapositiva ${i + 1}: ${slide.dataset.titulo || ''}` },
        h('span', { class: 'carousel__track' }, h('span', { class: 'carousel__fill' })));
      punto.addEventListener('click', () => ir(i));
      dots.push(punto);
      puntos.append(punto);
    });

    const colocar = (slide, x, animar) => { slide.style.transition = animar ? '' : 'none'; slide.style.transform = `translate3d(${x}, 0, 0)`; };

    /* Hueco entre una diapositiva y la siguiente mientras se deslizan (`--slide-gap`): las fotos de la portada van pegadas (0);
       las tarjetas llevan un hueco para que sus esquinas redondeadas no se junten. `fuera` es hasta dónde se aparta la que sale. */
    let hueco = 0, fuera = 0;
    function medirHueco() {
      hueco = parseFloat(getComputedStyle(carrusel).getPropertyValue('--slide-gap')) || 0;
      fuera = hueco;
      if (hueco > 0) {
        const caja = escenario.getBoundingClientRect(), hoja = slides[actual].getBoundingClientRect();
        fuera = Math.max(hueco, hoja.left - caja.left + 28, caja.right - hoja.right + 28);
      }
    }
    const aLaVera = (dir) => `calc(${dir * 100}% + ${dir * fuera}px)`;

    function marcarActiva(i) {
      actual = i;
      slides.forEach((slide, k) => {
        slide.classList.toggle('is-active', k === actual);
        slide.setAttribute('aria-hidden', String(k !== actual));
        dots[k].classList.toggle('is-active', k === actual);
        dots[k].setAttribute('aria-current', String(k === actual));
      });
    }
    /* Deja todo quieto: la activa a la vista y las demás escondidas */
    function asentar() {
      clearTimeout(pendiente);
      slides.forEach((slide, i) => { slide.classList.toggle('is-shown', i === actual); colocar(slide, '0px', false); });
    }
    /* Pasa de la activa a `destino`, entrando por el lado `dir` (1 = derecha, -1 = izquierda) */
    function deslizar(destino, dir, enArrastre) {
      const saliente = slides[actual], entrante = slides[destino];
      if (!enArrastre) {
        medirHueco();
        entrante.classList.add('is-shown');
        colocar(entrante, aLaVera(dir), false);
        void entrante.offsetWidth; // fija el punto de partida antes de animar
      }
      colocar(saliente, aLaVera(-dir), true);
      colocar(entrante, '0px', true);
      marcarActiva(destino);
      pendiente = setTimeout(asentar, DURACION + 80);
    }
    function ir(indice, dir) {
      const destino = (indice + slides.length) % slides.length;
      if (destino === actual) return;
      asentar();
      deslizar(destino, dir || (destino > actual ? 1 : -1), false);
    }
    const pausar = (p) => { carrusel.classList.toggle('is-paused', p); escenario.setAttribute('aria-live', p ? 'polite' : 'off'); };

    // El relleno del punto activo marca el tiempo: al terminar, pasa a la siguiente
    escuchar(puntos, 'animationend', (e) => { if (e.animationName === 'carousel-fill') ir(actual + 1, 1); });
    escuchar(flechaAtras, 'click', () => ir(actual - 1, -1));
    escuchar(flechaAdelante, 'click', () => ir(actual + 1, 1));
    escuchar(carrusel, 'keydown', (e) => { if (e.key === 'ArrowLeft') ir(actual - 1, -1); else if (e.key === 'ArrowRight') ir(actual + 1, 1); });

    /* Arrastre con el dedo o con el ratón manteniendo el clic. La diapositiva sigue al puntero y al soltar avanza si se arrastró
       más del 20 % del ancho o el gesto fue rápido; si no, vuelve. El scroll vertical sigue siendo del navegador (touch-action: pan-y). */
    let arrastre = null, sinClic = false;
    function moverArrastre() {
      const { dx, ancho } = arrastre;
      if (dx === 0) return;
      const dir = dx < 0 ? 1 : -1;
      const vecino = (actual + dir + slides.length) % slides.length;
      if (vecino !== arrastre.vecino) {
        if (arrastre.vecino >= 0) { slides[arrastre.vecino].classList.remove('is-shown'); colocar(slides[arrastre.vecino], '0px', false); }
        arrastre.vecino = vecino; arrastre.dir = dir;
        slides[vecino].classList.add('is-shown');
      }
      colocar(slides[actual], `${dx}px`, false);
      colocar(slides[vecino], `${dx + dir * (ancho + hueco)}px`, false);
    }
    escuchar(escenario, 'pointerdown', (e) => {
      if (e.button > 0 || e.target.closest('.carousel__arrow') || slides.length < 2) return;
      arrastre = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, ancho: 0, activo: false, vecino: -1, dir: 0, muestras: [] };
    });
    escuchar(escenario, 'pointermove', (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const dx = e.clientX - arrastre.x0, dy = e.clientY - arrastre.y0;
      if (!arrastre.activo) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return; // hasta que no es claramente horizontal es un toque
        asentar(); medirHueco();
        arrastre.activo = true;
        arrastre.ancho = slides[actual].offsetWidth;
        carrusel.classList.add('is-dragging');
        escenario.setPointerCapture(e.pointerId);
      }
      const recorrido = arrastre.ancho + hueco;
      arrastre.dx = Math.max(-recorrido, Math.min(recorrido, dx));
      arrastre.muestras.push({ x: e.clientX, t: e.timeStamp });
      if (arrastre.muestras.length > 6) arrastre.muestras.shift();
      moverArrastre();
    });
    function soltar(e, cancelado) {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const a = arrastre; arrastre = null;
      if (!a.activo) return;
      carrusel.classList.remove('is-dragging');
      const ultima = a.muestras[a.muestras.length - 1];
      const primera = a.muestras.find((m) => ultima && ultima.t - m.t <= 100) || ultima;
      const velocidad = ultima && primera && ultima.t > primera.t ? (ultima.x - primera.x) / (ultima.t - primera.t) : 0;
      const rapido = Math.abs(velocidad) > 0.4;
      const dirGesto = rapido ? -Math.sign(velocidad) : -Math.sign(a.dx);
      const avanza = !cancelado && a.vecino >= 0 && dirGesto === a.dir && (rapido || Math.abs(a.dx) > a.ancho * 0.2);
      sinClic = true; setTimeout(() => { sinClic = false; }, 0); // el clic que sigue a un arrastre no activa nada
      if (avanza) deslizar(a.vecino, a.dir, true);
      else {
        colocar(slides[actual], '0px', true);
        if (a.vecino >= 0) colocar(slides[a.vecino], aLaVera(a.dir), true);
        pendiente = setTimeout(asentar, DURACION + 80);
      }
    }
    escuchar(escenario, 'pointerup', (e) => soltar(e, false));
    escuchar(escenario, 'pointercancel', (e) => soltar(e, true));
    escuchar(escenario, 'dragstart', (e) => e.preventDefault());
    escuchar(escenario, 'click', (e) => { if (sinClic) { e.preventDefault(); e.stopPropagation(); } }, true);

    // No avanza mientras no se ve
    if ('IntersectionObserver' in window) {
      observador = new IntersectionObserver(([en]) => carrusel.classList.toggle('is-away', !en.isIntersecting), { threshold: 0.2 });
      observador.observe(carrusel);
    }
    marcarActiva(0);
    asentar();
    if (reducido) pausar(true); // con "reducir movimiento" no avanza solo

    return function apagar() {
      clearTimeout(pendiente);
      escuchas.forEach((quitar) => quitar());
      if (observador) observador.disconnect();
      puntos.textContent = '';
      slides.forEach((slide) => {
        slide.classList.remove('is-active', 'is-shown');
        ['role', 'aria-roledescription', 'aria-label', 'aria-hidden'].forEach((a) => slide.removeAttribute(a));
        slide.style.transition = ''; slide.style.transform = '';
      });
      carrusel.classList.remove('is-paused', 'is-dragging', 'is-away');
      escenario.removeAttribute('aria-live');
    };
  }

  /* Reseñas en ordenador: tres a la vez, con la del centro más grande. Todas las tarjetas comparten celda y el script las reparte
     en fila según su lugar respecto a la activa (-1 izquierda, 0 centro, 1 derecha; las demás esperan fuera, a los lados). La fila es
     circular. Tamaño y transparencia salen de la distancia al centro, así que al arrastrar la del centro se encoge y la vecina crece
     de forma continua. Necesita al menos 5 tarjetas. */
  function iniciarTrio(carrusel) {
    const escenario = $('.carousel__stage', carrusel);
    const puntos = $('.carousel__dots', carrusel);
    const flechaAtras = $('[data-carousel-prev]', carrusel);
    const flechaAdelante = $('[data-carousel-next]', carrusel);
    const ESCALA_CENTRO = 1.08, ESCALA_LADO = 0.88, OPACIDAD_LADO = 0.72;
    const slides = $$('.slide', escenario);
    const n = slides.length, mitad = Math.floor(n / 2);
    const dots = [];
    let actual = 0, paso = 0, previo = [], observador = null, redimensionado = null;

    const escuchas = [];
    const escuchar = (destino, tipo, fn, op) => { destino.addEventListener(tipo, fn, op); escuchas.push(() => destino.removeEventListener(tipo, fn, op)); };
    const lugar = (i) => ((((i - actual + mitad) % n) + n) % n) - mitad;

    carrusel.classList.add('is-trio');
    slides.forEach((slide, i) => {
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'diapositiva');
      slide.setAttribute('aria-label', `${i + 1} de ${n}`);
      const punto = h('button', { class: 'carousel__dot', type: 'button', 'aria-label': `Ir a la reseña ${i + 1}: ${slide.dataset.titulo || ''}` },
        h('span', { class: 'carousel__track' }, h('span', { class: 'carousel__fill' })));
      punto.addEventListener('click', () => ir(i));
      dots.push(punto);
      puntos.append(punto);
    });

    const medir = () => { paso = slides[0].offsetWidth + (parseFloat(getComputedStyle(escenario).columnGap) || 0); };
    function marcar() {
      slides.forEach((slide, i) => {
        const d = lugar(i);
        slide.classList.toggle('is-active', d === 0);
        slide.setAttribute('aria-hidden', String(Math.abs(d) >= 2));
        dots[i].classList.toggle('is-active', d === 0);
        dots[i].setAttribute('aria-current', String(d === 0));
      });
    }
    /* Coloca todas las tarjetas. `f` es lo que se lleva arrastrado, en fracción de paso. Una tarjeta escondida que sigue escondida
       (la que da la vuelta de un lado al otro) se coloca de golpe: no se ve y no debe cruzar la fila volando. */
    function colocar(f, animar) {
      slides.forEach((slide, i) => {
        const d = lugar(i), x = d + f, t = Math.abs(x);
        const escala = ESCALA_CENTRO - (ESCALA_CENTRO - ESCALA_LADO) * Math.min(t, 1);
        const opacidad = t <= 1 ? 1 - (1 - OPACIDAD_LADO) * t : Math.max(0, OPACIDAD_LADO * (2 - t));
        const escondida = Math.abs(d) >= 2 && Math.abs(previo[i]) >= 2;
        slide.style.transition = animar && !escondida ? '' : 'none';
        slide.style.transform = `translate3d(${x * paso}px, 0, 0) scale(${escala})`;
        slide.style.opacity = String(opacidad);
        slide.style.zIndex = String(Math.max(1, Math.round(6 - t * 3)));
        previo[i] = d;
      });
    }
    function ir(indice) {
      const destino = ((indice % n) + n) % n;
      if (destino === actual) return;
      medir(); actual = destino; marcar(); colocar(0, true);
    }
    const pausar = (p) => { carrusel.classList.toggle('is-paused', p); escenario.setAttribute('aria-live', p ? 'polite' : 'off'); };

    escuchar(puntos, 'animationend', (e) => { if (e.animationName === 'carousel-fill') ir(actual + 1); });
    escuchar(flechaAtras, 'click', () => ir(actual - 1));
    escuchar(flechaAdelante, 'click', () => ir(actual + 1));
    escuchar(carrusel, 'keydown', (e) => { if (e.key === 'ArrowLeft') ir(actual - 1); else if (e.key === 'ArrowRight') ir(actual + 1); });

    let arrastre = null, sinClic = false;
    escuchar(escenario, 'pointerdown', (e) => {
      if (e.button > 0 || e.target.closest('.carousel__arrow')) return;
      arrastre = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, activo: false, muestras: [] };
    });
    escuchar(escenario, 'pointermove', (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const dx = e.clientX - arrastre.x0, dy = e.clientY - arrastre.y0;
      if (!arrastre.activo) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
        medir(); arrastre.activo = true;
        carrusel.classList.add('is-dragging');
        escenario.setPointerCapture(e.pointerId);
      }
      arrastre.dx = Math.max(-paso, Math.min(paso, dx));
      arrastre.muestras.push({ x: e.clientX, t: e.timeStamp });
      if (arrastre.muestras.length > 6) arrastre.muestras.shift();
      colocar(arrastre.dx / paso, false);
    });
    function soltar(e, cancelado) {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const a = arrastre; arrastre = null;
      if (!a.activo) return;
      carrusel.classList.remove('is-dragging');
      const ultima = a.muestras[a.muestras.length - 1];
      const primera = a.muestras.find((m) => ultima && ultima.t - m.t <= 100) || ultima;
      const velocidad = ultima && primera && ultima.t > primera.t ? (ultima.x - primera.x) / (ultima.t - primera.t) : 0;
      const rapido = Math.abs(velocidad) > 0.4;
      const dir = a.dx < 0 ? 1 : -1;
      const dirGesto = rapido ? -Math.sign(velocidad) : dir;
      const avanza = !cancelado && dirGesto === dir && (rapido || Math.abs(a.dx) > paso * 0.2);
      sinClic = true; setTimeout(() => { sinClic = false; }, 0);
      if (avanza) ir(actual + dir); else colocar(0, true);
    }
    escuchar(escenario, 'pointerup', (e) => soltar(e, false));
    escuchar(escenario, 'pointercancel', (e) => soltar(e, true));
    escuchar(escenario, 'dragstart', (e) => e.preventDefault());
    escuchar(escenario, 'click', (e) => { if (sinClic) { e.preventDefault(); e.stopPropagation(); } }, true);
    // Un clic en la tarjeta de un lado la trae al centro
    escuchar(escenario, 'click', (e) => {
      const slide = e.target.closest('.slide');
      if (!slide) return;
      const d = lugar(slides.indexOf(slide));
      if (Math.abs(d) === 1) ir(actual + d);
    });

    if ('IntersectionObserver' in window) {
      observador = new IntersectionObserver(([en]) => carrusel.classList.toggle('is-away', !en.isIntersecting), { threshold: 0.2 });
      observador.observe(carrusel);
    }
    if ('ResizeObserver' in window) {
      redimensionado = new ResizeObserver(() => { medir(); if (!arrastre) colocar(0, false); });
      redimensionado.observe(escenario);
    }
    previo = slides.map((_, i) => lugar(i));
    medir(); marcar(); colocar(0, false);
    if (reducido) pausar(true);

    return function apagar() {
      escuchas.forEach((quitar) => quitar());
      if (observador) observador.disconnect();
      if (redimensionado) redimensionado.disconnect();
      puntos.textContent = '';
      slides.forEach((slide) => {
        slide.classList.remove('is-active');
        ['role', 'aria-roledescription', 'aria-label', 'aria-hidden'].forEach((a) => slide.removeAttribute(a));
        ['transition', 'transform', 'opacity', 'zIndex'].forEach((p) => { slide.style[p] = ''; });
      });
      carrusel.classList.remove('is-trio', 'is-paused', 'is-dragging', 'is-away');
      escenario.removeAttribute('aria-live');
    };
  }

  /* Enciende el modo de carrusel que toque según el ancho de la ventana y lo apaga o cambia al redimensionar. `modos` es una lista de
     `{ consulta, iniciar }`: el primero cuya media query se cumpla manda; si no se cumple ninguno, no hay carrusel y las tarjetas se
     ven todas a la vez. */
  function carruselAdaptable(carrusel, modos) {
    const lista = modos.map((m) => ({ ...m, media: window.matchMedia(m.consulta) }));
    let encendido = null, apagar = null;
    function ajustar() {
      const nuevo = lista.find((m) => m.media.matches) || null;
      if (nuevo === encendido) return;
      if (apagar) { apagar(); apagar = null; ['role', 'aria-roledescription', 'aria-label'].forEach((a) => carrusel.removeAttribute(a)); }
      encendido = nuevo;
      if (nuevo) {
        carrusel.setAttribute('role', 'region');
        carrusel.setAttribute('aria-roledescription', 'carrusel');
        carrusel.setAttribute('aria-label', carrusel.dataset.etiqueta || '');
        apagar = nuevo.iniciar(carrusel);
      }
    }
    lista.forEach(({ media }) => (media.addEventListener ? media.addEventListener('change', ajustar) : media.addListener(ajustar)));
    ajustar();
  }

  /* Portada: siempre carrusel. Quiénes somos y valores: solo en celular. Reseñas: tres a la vez en ordenador, carrusel en celular. */
  iniciarCarrusel(portada);
  $$('.carousel--about, .carousel--values').forEach((c) => carruselAdaptable(c, [{ consulta: '(max-width: 720px)', iniciar: iniciarCarrusel }]));
  const carruselResenas = $('.carousel--reviews');
  if (carruselResenas) {
    const modos = [{ consulta: '(max-width: 720px)', iniciar: iniciarCarrusel }];
    if (D.resenas.items.length >= 5) modos.unshift({ consulta: '(min-width: 901px)', iniciar: iniciarTrio });
    carruselAdaptable(carruselResenas, modos);
  }

  /* ---------- Entradas al hacer scroll (con escalonado) ---------- */
  const items = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((it) => obs.observe(it));
  } else { items.forEach((it) => it.classList.add('is-in')); }

  /* ---------- La portada entra cuando las tipografías ya cargaron ---------- */
  $$('[data-hero]').forEach((n, i) => n.style.setProperty('--i', i));
  const fuentes = document.fonts && document.fonts.load
    ? Promise.all([document.fonts.load('600 60px "Fraunces"'), document.fonts.load('400 16px "Hanken Grotesk"')]).catch(() => {})
    : Promise.resolve();
  Promise.race([fuentes, new Promise((r) => setTimeout(r, 1500))]).then(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      root.classList.add('is-ready');
      contar();
      // Los carruseles empiezan a avanzar con la página visible (los que no se ven esperan: `is-away`)
      $$('[data-carousel]').forEach((c) => c.classList.add('is-running'));
    }));
  });
});
