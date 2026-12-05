import { useState } from 'react';
import { useContent } from '../../i18n/LanguageProvider';

type Activo = { tipo: 'tec' | 'proy'; id: string } | null;

export function Stack() {
  const { site } = useContent();
  const t = site.stack;
  const [activo, setActivo] = useState<Activo>(null);

  const encendidas = new Set<string>();
  if (activo?.tipo === 'tec') {
    encendidas.add(`tec:${activo.id}`);
    for (const p of t.projects) if (p.items.includes(activo.id)) encendidas.add(`proy:${p.id}`);
  } else if (activo?.tipo === 'proy') {
    encendidas.add(`proy:${activo.id}`);
    for (const tec of t.projects.find((p) => p.id === activo.id)?.items ?? []) encendidas.add(`tec:${tec}`);
  }
  const clase = (base: string, clave: string) => (encendidas.has(clave) ? `${base} is-on` : base);

  return (
    <section id="stack" className="seccion malla" data-malla="seccion" aria-labelledby="stack-titulo">
      <div className="contenedor">
        <h2 className="seccion__titulo" id="stack-titulo">
          {t.title}
        </h2>
        <p className="seccion__intro">{t.intro}</p>
        <div
          className={activo ? 'mapa is-activo' : 'mapa'}
          onPointerLeave={() => setActivo(null)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActivo(null);
          }}
        >
          <div className="areas">
            {t.areas.map((area) => (
              <div key={area.area} className="area vidrio">
                <h3>{area.area}</h3>
                <ul className="fichas">
                  {area.items.map((tec) => (
                    <li key={tec}>
                      <button
                        type="button"
                        className={clase('ficha', `tec:${tec}`)}
                        aria-pressed={encendidas.has(`tec:${tec}`)}
                        onPointerEnter={() => setActivo({ tipo: 'tec', id: tec })}
                        onFocus={() => setActivo({ tipo: 'tec', id: tec })}
                        onClick={() => setActivo({ tipo: 'tec', id: tec })}
                      >
                        {tec}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="proyectos vidrio">
            <h3>{t.projectsTitle}</h3>
            <ul className="fichas fichas--col">
              {t.projects.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    className={clase('ficha', `proy:${p.id}`)}
                    aria-pressed={encendidas.has(`proy:${p.id}`)}
                    onPointerEnter={() => setActivo({ tipo: 'proy', id: p.id })}
                    onFocus={() => setActivo({ tipo: 'proy', id: p.id })}
                    onClick={() => setActivo({ tipo: 'proy', id: p.id })}
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="forma">
          <strong>{t.howIWork.label}</strong> {t.howIWork.text}
        </p>
      </div>
    </section>
  );
}
