import { Fragment, useRef, useState, type KeyboardEvent } from 'react';
import type { Obra } from '../../content/types';
import { useContent } from '../../i18n/LanguageProvider';
import { DiagramaFlujo } from './DiagramaFlujo';
import { useMedia } from './hooks';

function Detalle({ obra, etiqueta, rol }: { obra: Obra; etiqueta: string; rol: 'region' | 'tabpanel' }) {
  return (
    <div className="detalle marino-en-oscuro" id="detalle" role={rol} aria-labelledby={etiqueta}>
      <p className="detalle__cifra">{obra.figure}</p>
      <p className="detalle__cifra-que">{obra.figureLabel}</p>
      <h3>{obra.name}</h3>
      <p className="detalle__texto">{obra.body}</p>
      <div className="detalle__diagrama">
        <DiagramaFlujo id={obra.id} nodos={obra.nodes} />
      </div>
      <ul className="etiquetas">
        {obra.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </div>
  );
}

export function MasTrabajo() {
  const { site } = useContent();
  const t = site.more;
  const [elegida, setElegida] = useState(t.projects[0].id);
  const movil = useMedia('(max-width: 960px)');
  const botones = useRef(new Map<string, HTMLButtonElement>());
  const obra = t.projects.find((p) => p.id === elegida) ?? t.projects[0];

  function alTeclear(evento: KeyboardEvent<HTMLDivElement>) {
    const ids = t.projects.map((p) => p.id);
    const actual = ids.indexOf(elegida);
    const destino: Record<string, number> = {
      ArrowDown: (actual + 1) % ids.length,
      ArrowUp: (actual - 1 + ids.length) % ids.length,
      Home: 0,
      End: ids.length - 1,
    };
    if (!(evento.key in destino)) return;
    evento.preventDefault();
    const id = ids[destino[evento.key]];
    setElegida(id);
    botones.current.get(id)?.focus();
  }

  return (
    <section id="trabajo" className="seccion plano" aria-labelledby="trabajo-titulo">
      <div className="contenedor">
        <h2 className="seccion__titulo" id="trabajo-titulo">
          {t.title}
        </h2>
        <p className="seccion__intro">{t.intro}</p>
        <div className="obras">
          <div
            className="obras__lista"
            role={movil ? undefined : 'tablist'}
            aria-orientation={movil ? undefined : 'vertical'}
            aria-label={t.listLabel}
            onKeyDown={movil ? undefined : alTeclear}
          >
            {t.projects.map((p) => {
              const sel = p.id === elegida;
              return (
                <Fragment key={p.id}>
                  <button
                    ref={(el) => {
                      if (el) botones.current.set(p.id, el);
                    }}
                    type="button"
                    id={`obra-${p.id}`}
                    className="obra tono-claro"
                    {...(movil
                      ? { 'aria-expanded': sel, 'aria-controls': sel ? 'detalle' : undefined }
                      : { role: 'tab', 'aria-selected': sel, 'aria-controls': 'detalle', tabIndex: sel ? 0 : -1 })}
                    onClick={() => setElegida(p.id)}
                  >
                    <span className="obra__cab">
                      <span className="obra__titulo">{p.name}</span>
                      <span className="obra__cifra">{p.figure}</span>
                    </span>
                    <span className="obra__linea">{p.line}</span>
                  </button>
                  {movil && sel && <Detalle key={p.id} obra={p} etiqueta={`obra-${p.id}`} rol="region" />}
                </Fragment>
              );
            })}
          </div>
          {!movil && <Detalle key={obra.id} obra={obra} etiqueta={`obra-${obra.id}`} rol="tabpanel" />}
        </div>
      </div>
    </section>
  );
}
