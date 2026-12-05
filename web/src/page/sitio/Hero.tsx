import { useContent } from '../../i18n/LanguageProvider';
import { abrirAgente } from '../../lib/agente';

export function Hero() {
  const profile = useContent();
  const t = profile.site.hero;

  return (
    <section id="inicio" className="hero malla malla--hero" data-malla="hero">
      <div className="contenedor">
        <p className="estado">{t.status}</p>
        <h1>{profile.name}</h1>
        <p className="hero__rol">{profile.role}</p>
        <p className="hero__bajada">{profile.credential}</p>
        <ul className="hero__stack" aria-label={t.techLabel}>
          {t.tech.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
        <div className="acciones">
          <a className="btn btn--solido" href="#caso-firma">
            {t.primary}
          </a>
          <button type="button" className="btn" onClick={() => abrirAgente()}>
            {t.secondary}
          </button>
        </div>
      </div>
    </section>
  );
}
