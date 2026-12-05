export const MODULO = 64;

/* Debe coincidir con `background-position: 50% 0` de .malla en sitio.css: con una
   baldosa de MODULO px, el 50 % deja la primera línea en (ancho - MODULO) / 2. Si se
   cambia una de las dos, los haces dejan de correr sobre las líneas. */
export function origenMalla(ancho: number): number {
  const x = (ancho - MODULO) / 2;
  return ((x % MODULO) + MODULO) % MODULO;
}

type Rgb = [number, number, number];

interface Haz {
  vertical: boolean;
  linea: number;
  pos: number;
  fin: number;
  vel: number;
  alt: boolean;
  edad: number;
}

interface Estado {
  haces: Haz[];
  ultimo: number;
  visible: boolean;
  sembrado: boolean;
  vivo: Rgb;
  alt: Rgb;
}

function leerRgb(estilo: CSSStyleDeclaration, nombre: string): Rgb {
  const valor = estilo.getPropertyValue(nombre).trim().replace('#', '');
  return [0, 2, 4].map((i) => parseInt(valor.slice(i, i + 2), 16) || 0) as Rgb;
}

function rgba(c: Rgb, a: number): string {
  return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}

function leerNumero(nombre: string, porDefecto: number): number {
  const valor = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(nombre));
  return Number.isFinite(valor) ? valor : porDefecto;
}

export function iniciarHaces(lienzo: HTMLCanvasElement): () => void {
  const ctx = lienzo.getContext('2d');
  if (!ctx) return () => {};
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const estados = new Map<HTMLElement, Estado>();
  const puntero = { x: -9999, y: -9999 };
  let largo = 120;
  let intervaloHero = 420;
  let intervaloSeccion = 520;
  let marco = 0;

  function leerColores() {
    largo = leerNumero('--haz-largo', 120);
    intervaloHero = leerNumero('--haz-intervalo-hero', 420);
    intervaloSeccion = leerNumero('--haz-intervalo-seccion', 520);
    for (const [seccion, estado] of estados) {
      const estilo = getComputedStyle(seccion);
      estado.vivo = leerRgb(estilo, '--cobalto');
      estado.alt = leerRgb(estilo, '--resultado');
    }
  }

  function medir() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lienzo.width = innerWidth * dpr;
    lienzo.height = innerHeight * dpr;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function pintar(seccion: HTMLElement, e: Estado, t: number) {
    const r = seccion.getBoundingClientRect();
    const ancho = r.width;
    const alto = r.height;
    const x0 = origenMalla(ancho);
    const esHero = seccion.dataset.malla === 'hero';
    const visIni = Math.max(0, -r.top);
    const visFin = Math.min(alto, innerHeight - r.top);
    const c = ctx!;

    c.save();
    c.beginPath();
    c.rect(r.left, Math.max(r.top, 0), ancho, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
    c.clip();
    c.translate(r.left, r.top);

    const px = puntero.x - r.left;
    const py = puntero.y - r.top;
    if (px > 0 && py > 0 && px < ancho && py < alto) {
      const cx = Math.floor((px - x0) / MODULO);
      const cy = Math.floor(py / MODULO);
      c.fillStyle = rgba(e.vivo, esHero ? 0.07 : 0.06);
      c.fillRect(x0 + cx * MODULO + 1, cy * MODULO + 1, MODULO - 1, MODULO - 1);
    }

    const nacer = (enCurso: boolean) => {
      const vel = 2.2 + Math.random() * 2.5;
      const alt = Math.random() < 0.25;
      if (Math.random() < 0.5) {
        const columnas = Math.max(1, Math.floor((ancho - x0) / MODULO) + 1);
        const linea = x0 + Math.floor(Math.random() * columnas) * MODULO;
        const pos = enCurso ? visIni + Math.random() * (visFin - visIni) : visIni + Math.random() * (visFin - visIni) * 0.5;
        e.haces.push({ vertical: true, linea, pos, fin: Math.max(visFin, pos + MODULO * 4), vel, alt, edad: 0 });
      } else {
        const primera = Math.ceil(visIni / MODULO);
        const filas = Math.max(1, Math.floor((visFin - primera * MODULO) / MODULO) + 1);
        const linea = (primera + Math.floor(Math.random() * filas)) * MODULO;
        const pos = enCurso ? Math.random() * ancho : -largo + Math.random() * ancho * 0.3;
        e.haces.push({ vertical: false, linea, pos, fin: ancho, vel, alt, edad: 0 });
      }
    };
    if (!e.sembrado) {
      e.sembrado = true;
      const cuantos = Math.round((ancho * (visFin - visIni)) / 90000);
      for (let k = 0; k < cuantos; k++) nacer(true);
      e.ultimo = t;
    }
    if (t - e.ultimo > (esHero ? intervaloHero : intervaloSeccion)) {
      e.ultimo = t;
      nacer(false);
    }

    e.haces = e.haces.filter((b) => b.pos < b.fin + largo);
    const opacidad = esHero ? 0.95 : 0.6;
    const atenuar = (x: number) => (esHero ? 0.4 + 0.6 * Math.min(1, Math.max(0, x / (ancho * 0.7))) : 1);
    for (const b of e.haces) {
      b.pos += b.vel;
      const color = b.alt ? e.alt : e.vivo;
      b.edad += 1;
      const fuerza = opacidad * atenuar(b.vertical ? b.linea : b.pos) * Math.min(1, b.edad / 24);
      const g = b.vertical
        ? c.createLinearGradient(0, b.pos - largo, 0, b.pos)
        : c.createLinearGradient(b.pos - largo, 0, b.pos, 0);
      g.addColorStop(0, rgba(color, 0));
      g.addColorStop(1, rgba(color, fuerza));
      c.strokeStyle = g;
      c.lineWidth = esHero ? 1.6 : 1.5;
      c.beginPath();
      if (b.vertical) {
        c.moveTo(b.linea + 0.5, b.pos - largo);
        c.lineTo(b.linea + 0.5, b.pos);
      } else {
        c.moveTo(b.pos - largo, b.linea + 0.5);
        c.lineTo(b.pos, b.linea + 0.5);
      }
      c.stroke();
    }
    c.restore();
  }

  function bucle(t: number) {
    ctx!.clearRect(0, 0, innerWidth, innerHeight);
    for (const [seccion, estado] of estados) if (estado.visible) pintar(seccion, estado, t);
    marco = requestAnimationFrame(bucle);
  }

  const vigia = new IntersectionObserver((entradas) => {
    for (const en of entradas) {
      const estado = estados.get(en.target as HTMLElement);
      if (!estado) continue;
      estado.visible = en.isIntersecting;
      if (!estado.visible) {
        estado.haces = [];
        estado.sembrado = false;
      }
    }
  });

  function registrar() {
    document.querySelectorAll<HTMLElement>('[data-malla]').forEach((seccion) => {
      if (estados.has(seccion)) return;
      estados.set(seccion, { haces: [], ultimo: 0, visible: false, sembrado: false, vivo: [0, 0, 0], alt: [0, 0, 0] });
      vigia.observe(seccion);
    });
    leerColores();
  }

  const alMover = (e: PointerEvent) => {
    puntero.x = e.clientX;
    puntero.y = e.clientY;
  };
  const alSalir = () => {
    puntero.x = -9999;
    puntero.y = -9999;
  };

  registrar();
  medir();
  addEventListener('resize', medir);
  addEventListener('pointermove', alMover);
  document.documentElement.addEventListener('pointerleave', alSalir);
  const cambios = new MutationObserver(leerColores);
  cambios.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
  marco = requestAnimationFrame(bucle);

  return () => {
    cancelAnimationFrame(marco);
    vigia.disconnect();
    cambios.disconnect();
    removeEventListener('resize', medir);
    removeEventListener('pointermove', alMover);
    document.documentElement.removeEventListener('pointerleave', alSalir);
  };
}
