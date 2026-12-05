import { useEffect, useState, type RefObject } from 'react';

export function useMedia(consulta: string): boolean {
  const [coincide, setCoincide] = useState(() => matchMedia(consulta).matches);
  useEffect(() => {
    const m = matchMedia(consulta);
    const alCambiar = () => setCoincide(m.matches);
    alCambiar();
    m.addEventListener('change', alCambiar);
    return () => m.removeEventListener('change', alCambiar);
  }, [consulta]);
  return coincide;
}

export function useReducido(): boolean {
  return useMedia('(prefers-reduced-motion: reduce)');
}

export function usePaso(contenedor: RefObject<HTMLElement | null>): number {
  const [paso, setPaso] = useState(1);
  useEffect(() => {
    const raiz = contenedor.current;
    if (!raiz) return;
    const pasos = [...raiz.querySelectorAll<HTMLElement>('[data-p]')];
    let pendiente = 0;
    const medir = () => {
      pendiente = 0;
      const centro = innerHeight / 2;
      let actual = 1;
      pasos.forEach((el, i) => {
        const caja = el.getBoundingClientRect();
        if (caja.top <= centro) actual = Number(el.dataset.p);
        const enlace = el.querySelector<HTMLElement>('.enlace');
        const siguiente = pasos[i + 1];
        if (!enlace || !siguiente) return;
        const hueco = siguiente.getBoundingClientRect().top - caja.bottom;
        const avance = Math.min(1, Math.max(0, (centro - caja.bottom) / Math.max(1, hueco)));
        enlace.style.setProperty('--avance', avance.toFixed(3));
        enlace.classList.toggle('is-inicio', avance > 0);
        enlace.classList.toggle('is-lleno', avance >= 1);
      });
      setPaso(actual);
    };
    const alMover = () => {
      if (!pendiente) pendiente = requestAnimationFrame(medir);
    };
    medir();
    addEventListener('scroll', alMover, { passive: true });
    addEventListener('resize', alMover);
    return () => {
      cancelAnimationFrame(pendiente);
      removeEventListener('scroll', alMover);
      removeEventListener('resize', alMover);
    };
  }, [contenedor]);
  return paso;
}

export function useCentrado(vista: RefObject<HTMLElement | null>) {
  const escritorio = useMedia('(min-width: 961px)');
  useEffect(() => {
    const el = vista.current;
    if (!el) return;
    if (!escritorio) {
      el.style.removeProperty('--vista-top');
      return;
    }
    const centrar = () => {
      const nav = document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 0;
      const top = Math.max(nav + 16, (innerHeight + nav - el.offsetHeight) / 2);
      el.style.setProperty('--vista-top', `${Math.round(top)}px`);
    };
    centrar();
    const medidor = new ResizeObserver(centrar);
    medidor.observe(el);
    addEventListener('resize', centrar);
    void document.fonts?.ready.then(centrar);
    return () => {
      medidor.disconnect();
      removeEventListener('resize', centrar);
    };
  }, [vista, escritorio]);
}
