import { useRef, type ReactNode } from 'react';
import type { CaseStudy } from '../../content/types';
import { useContent } from '../../i18n/LanguageProvider';
import { useCentrado, usePaso } from './hooks';

export function Caso<D>({
  caso,
  fondo,
  diagrama,
}: {
  caso: CaseStudy<D>;
  fondo: 'malla' | 'plano';
  diagrama: (paso: number) => ReactNode;
}) {
  const { site } = useContent();
  const pasos = useRef<HTMLOListElement>(null);
  const vista = useRef<HTMLElement>(null);
  const paso = usePaso(pasos);
  useCentrado(vista);
  const total = caso.steps.length;
  const titulo = `${caso.id}-titulo`;

  return (
    <section
      id={caso.id}
      className={`caso ${fondo}`}
      data-malla={fondo === 'malla' ? 'seccion' : undefined}
      aria-labelledby={titulo}
    >
      <div className="contenedor">
        <header className="caso__cab">
          <p className="caso__ctx">{caso.context}</p>
          <h2 className="caso__titulo" id={titulo}>
            {caso.title}
          </h2>
          <p className="caso__resumen">{caso.summary}</p>
        </header>
        <div className="caso__cuerpo">
          <div>
            <ol className="pasos" ref={pasos}>
              {caso.steps.map((s, i) => {
                const n = i + 1;
                const estado = n === paso ? 'is-actual' : n < paso ? 'is-hecho' : '';
                return (
                  <li key={s.title} className={`paso vidrio tono-claro ${estado}`} data-p={n}>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    {n < total && <span className="enlace" aria-hidden="true" />}
                  </li>
                );
              })}
            </ol>
            <ul className="etiquetas">
              {caso.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <figure className="vista tono-claro" ref={vista}>
            {diagrama(paso)}
            <figcaption className="vista__pie">
              <span>{caso.caption}</span>
              <span aria-live="polite">
                {site.cases.stepLabel.replace('{n}', String(paso)).replace('{total}', String(total))}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
