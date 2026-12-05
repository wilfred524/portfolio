import { useEffect, useRef, useState } from 'react';
import { useContent } from '../i18n/LanguageProvider';
import { guardar, leer } from '../lib/almacen';
import { track } from '../lib/analytics';
import { EVENTO_AGENTE, type PeticionAgente } from '../lib/agente';
import { Chat, type Pregunta } from './Chat';

const CLAVE_LLAMADA = 'wm.chat-llamada';
const RETIRO = 7000;
const ZONAS_PROPIAS = '#agente, .pie';

export function ChatLanzador({ listo }: { listo: boolean }) {
  const [pregunta, setPregunta] = useState<Pregunta | undefined>(undefined);
  const { ui } = useContent();
  const [abierto, setAbierto] = useState(false);
  const [montado, setMontado] = useState(false);
  const [llamando, setLlamando] = useState(false);
  const [estorba, setEstorba] = useState(false);
  const lanzador = useRef<HTMLButtonElement>(null);
  const reloj = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!listo || abierto) return;
    if (leer(CLAVE_LLAMADA)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setLlamando(true);
    reloj.current = window.setTimeout(() => setLlamando(false), RETIRO);
    return () => clearTimeout(reloj.current);
  }, [listo, abierto]);

  useEffect(() => {
    if (!llamando) return;
    const alDesplazar = () => {
      if (window.scrollY > window.innerHeight * 0.4) setLlamando(false);
    };
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, [llamando]);

  useEffect(() => {
    const zonas = [...document.querySelectorAll(ZONAS_PROPIAS)];
    if (!zonas.length) return;
    const vistas = new Set<Element>();
    const vigia = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) vistas.add(e.target);
        else vistas.delete(e.target);
      }
      setEstorba(vistas.size > 0);
    });
    zonas.forEach((z) => vigia.observe(z));
    return () => vigia.disconnect();
  }, []);

  function callar() {
    clearTimeout(reloj.current);
    setLlamando(false);
    guardar(CLAVE_LLAMADA, 'visto');
  }

  function conmutar() {
    callar();
    setAbierto((estaba) => {
      if (!estaba) {
        track('chat-abierto', { origen: 'lanzador' });
        setMontado(true);
      }
      return !estaba;
    });
  }

  useEffect(() => {
    const alPedir = (evento: Event) => {
      const { texto } = (evento as CustomEvent<PeticionAgente>).detail ?? {};
      callar();
      track('chat-abierto', { origen: texto ? 'pagina-pregunta' : 'pagina' });
      setMontado(true);
      setAbierto(true);
      if (texto) setPregunta((previa) => ({ texto, n: (previa?.n ?? 0) + 1 }));
    };
    window.addEventListener(EVENTO_AGENTE, alPedir);
    return () => window.removeEventListener(EVENTO_AGENTE, alPedir);
  }, []);

  function cerrar() {
    setAbierto(false);
    lanzador.current?.focus();
  }

  useEffect(() => {
    if (!abierto) return;
    const alPulsar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') cerrar();
    };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, [abierto]);

  return (
    <>
      {montado && (
        <div className="chat" role="dialog" aria-labelledby="chat-titulo" hidden={!abierto}>
          <div className="chat__cab">
            <h2 className="chat__titulo" id="chat-titulo">
              {ui.chat.title}
            </h2>
            <button type="button" className="chat__cerrar" onClick={cerrar} aria-label={ui.chat.closeLabel}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <Chat enfocar={abierto} pregunta={pregunta} />
        </div>
      )}

      {llamando && (
        <div className="chat__llamada">
          {ui.chat.invite}
          <button type="button" className="chat__descartar" onClick={callar}>
            {ui.chat.inviteDismiss}
          </button>
        </div>
      )}

      <button
        ref={lanzador}
        type="button"
        className={['lanzador', llamando && 'is-llamando', estorba && !abierto && 'is-retirado'].filter(Boolean).join(' ')}
        onClick={conmutar}
        aria-expanded={abierto}
      >
        {llamando && (
          <>
            <span className="lanzador__pulso" aria-hidden="true" />
            <span className="lanzador__pulso" aria-hidden="true" />
          </>
        )}
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4 5h16v11H9l-5 4V5z" />
        </svg>
        <span className="lanzador__texto">{ui.chat.launcher}</span>
      </button>
    </>
  );
}
