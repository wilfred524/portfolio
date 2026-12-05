import { useContent } from '../../i18n/LanguageProvider';
import { track } from '../../lib/analytics';
import { useTema } from '../../lib/tema';
import { LangSwitch } from '../../ui/LangSwitch';

export function Nav() {
  const profile = useContent();
  const t = profile.site.nav;
  const { tema, conmutar } = useTema();

  return (
    <header className="nav tono-marino">
      <nav className="contenedor nav__in" aria-label={t.label}>
        <a className="nav__marca" href="#inicio">
          {profile.name}
        </a>
        <div className="nav__der">
          <ul className="nav__enlaces">
            <li>
              <a href="#caso-firma">{t.cases}</a>
            </li>
            <li>
              <a href="#trabajo">{t.more}</a>
            </li>
            <li>
              <a href="#stack">{t.stack}</a>
            </li>
            <li>
              <a href="#agente">{t.agent}</a>
            </li>
            <li className="nav__cv">
              <a href={profile.cv.url} onClick={() => track('cv-descargado', { origen: 'menu' })}>
                {t.cv}
              </a>
            </li>
          </ul>
          <LangSwitch />
          <button
            type="button"
            className="tema"
            onClick={conmutar}
            aria-label={tema === 'claro' ? t.toDark : t.toLight}
          >
            {tema === 'claro' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
