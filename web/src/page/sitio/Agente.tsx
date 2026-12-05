import { useState } from 'react';
import { useContent } from '../../i18n/LanguageProvider';
import { abrirAgente } from '../../lib/agente';
import { track } from '../../lib/analytics';

export function Agente() {
  const profile = useContent();
  const t = profile.site.agent;
  const [texto, setTexto] = useState('');
  const github = profile.social.find((s) => s.label === 'GitHub');
  const linkedin = profile.social.find((s) => s.label === 'LinkedIn');

  return (
    <section id="agente" className="agente malla tono-marino" data-malla="seccion" aria-labelledby="agente-titulo">
      <div className="contenedor">
        <h2 className="seccion__titulo" id="agente-titulo">
          {t.title}
        </h2>
        <p className="seccion__intro">{t.intro}</p>
        <div className="agente__caja">
          <form
            className="agente__form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!texto.trim()) return;
              abrirAgente(texto);
              setTexto('');
            }}
          >
            <label className="sr-only" htmlFor="agente-campo">
              {t.fieldLabel}
            </label>
            <input
              id="agente-campo"
              className="agente__campo"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder={t.placeholder}
              maxLength={1200}
              autoComplete="off"
            />
            <button type="submit" className="btn btn--solido">
              {t.send}
            </button>
          </form>
          <ul className="sugerencias">
            {t.suggestions.map((s) => (
              <li key={s}>
                <button type="button" onClick={() => abrirAgente(s)}>
                  {s}
                </button>
              </li>
            ))}
          </ul>
          <p className="agente__aviso">{t.disclaimer}</p>
        </div>
        <div className="contacto">
          <a className="contacto__correo" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="btn" href={profile.cv.url} onClick={() => track('cv-descargado', { origen: 'contacto' })}>
            {t.cv}
          </a>
          {github && (
            <a className="contacto__enlace" href={github.url} target="_blank" rel="noreferrer" onClick={() => track('repositorio-abierto')}>
              {github.label}
            </a>
          )}
          {linkedin && (
            <a className="contacto__enlace" href={linkedin.url} target="_blank" rel="noreferrer" onClick={() => track('linkedin-abierto')}>
              {linkedin.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
