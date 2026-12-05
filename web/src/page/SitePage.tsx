import '../styles/fonts.css';
import '../styles/sitio.css';
import { useEffect, useRef } from 'react';
import { useContent } from '../i18n/LanguageProvider';
import { ChatLanzador } from '../ui/ChatLanzador';
import { iniciarHaces } from '../visuals/malla';
import { Agente } from './sitio/Agente';
import { Caso } from './sitio/Caso';
import { Cifras } from './sitio/Cifras';
import { DiagramaFirma } from './sitio/DiagramaFirma';
import { DiagramaNormalizacion } from './sitio/DiagramaNormalizacion';
import { DiagramaReglas } from './sitio/DiagramaReglas';
import { Hero } from './sitio/Hero';
import { MasTrabajo } from './sitio/MasTrabajo';
import { Nav } from './sitio/Nav';
import { Pie } from './sitio/Pie';
import { Stack } from './sitio/Stack';

export default function SitePage() {
  const { site } = useContent();
  const lienzo = useRef<HTMLCanvasElement>(null);
  const casos = site.cases;

  useEffect(() => {
    if (!lienzo.current) return;
    return iniciarHaces(lienzo.current);
  }, []);

  return (
    <>
      <a className="saltar" href="#contenido">
        {site.nav.skip}
      </a>
      <canvas ref={lienzo} className="haces" aria-hidden="true" />
      <Nav />
      <main id="contenido">
        <Hero />
        <Cifras />
        <Caso caso={casos.firma} fondo="malla" diagrama={(paso) => <DiagramaFirma t={casos.firma.diagram} paso={paso} />} />
        <Caso
          caso={casos.normalizacion}
          fondo="plano"
          diagrama={(paso) => <DiagramaNormalizacion t={casos.normalizacion.diagram} paso={paso} />}
        />
        <Caso caso={casos.reglas} fondo="malla" diagrama={(paso) => <DiagramaReglas t={casos.reglas.diagram} paso={paso} />} />
        <MasTrabajo />
        <Stack />
        <Agente />
      </main>
      <Pie />
      <ChatLanzador listo />
    </>
  );
}
