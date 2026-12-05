import { useEffect, useRef, useState } from 'react';
import type { Cifra } from '../../content/types';
import { useContent } from '../../i18n/LanguageProvider';
import { useReducido } from './hooks';

function Contador({ cifra, locale }: { cifra: Cifra; locale: string }) {
  const reducido = useReducido();
  const antesDespues = cifra.from !== undefined;
  const [valor, setValor] = useState(reducido || antesDespues ? cifra.to : 0);
  const [visto, setVisto] = useState(reducido);
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducido) {
      setValor(cifra.to);
      setVisto(true);
      return;
    }
    const nodo = el.current;
    if (!nodo) return;
    let marco = 0;
    const vigia = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        vigia.disconnect();
        setVisto(true);
        if (antesDespues) return;
        const inicio = performance.now();
        const avanzar = (ahora: number) => {
          const t = Math.min(1, (ahora - inicio) / 1400);
          setValor(cifra.to * (1 - Math.pow(1 - t, 3)));
          if (t < 1) marco = requestAnimationFrame(avanzar);
        };
        marco = requestAnimationFrame(avanzar);
      },
      { threshold: 0.4 },
    );
    vigia.observe(nodo);
    return () => {
      vigia.disconnect();
      cancelAnimationFrame(marco);
    };
  }, [reducido, cifra.to, antesDespues]);

  const numero = Math.round(valor).toLocaleString(locale) + (cifra.suffix ?? '');
  return (
    <span ref={el} className="registro__cifra">
      <span aria-hidden="true">
        {antesDespues ? (
          <>
            {cifra.prefix}
            <span className={visto ? 'registro__despues is-visto' : 'registro__despues'}>{numero}</span>
          </>
        ) : (
          (cifra.prefix ?? '') + numero
        )}
      </span>
      <span className="sr-only">{cifra.display}</span>
    </span>
  );
}

export function Cifras() {
  const { site } = useContent();
  const t = site.figures;

  return (
    <section id="cifras" className="seccion plano" aria-labelledby="cifras-titulo">
      <div className="contenedor">
        <h2 className="seccion__titulo" id="cifras-titulo">
          {t.title}
        </h2>
        <ol className="registro">
          {t.items.map((cifra) => (
            <li key={cifra.id}>
              <Contador cifra={cifra} locale={site.locale} />
              <span className="registro__que">{cifra.label}</span>
              <a className="registro__fuente" href={cifra.href}>
                {cifra.source}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
