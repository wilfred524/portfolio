import { useContent } from '../../i18n/LanguageProvider';
import { track } from '../../lib/analytics';

export function Pie() {
  const profile = useContent();
  const t = profile.site.footer;
  return (
    <footer className="pie tono-marino">
      <div className="contenedor">
        {t.rights}{' '}
        <a href={profile.repoUrl} target="_blank" rel="noreferrer" onClick={() => track('repositorio-abierto', { origen: 'pie' })}>
          {t.code}
        </a>
      </div>
    </footer>
  );
}
