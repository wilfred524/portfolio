import type { DiagramaNormalizacion as Textos } from '../../content/types';
import { fase } from './geometria';
import { Caja, Chispa, Lienzo, Tramo } from './svg';

type Tipo = 'mig' | 'red' | 'vac';

const COLUMNAS: Tipo[] = Array.from({ length: 40 }, (_, i) => (i % 6 === 0 ? 'mig' : i % 5 === 0 ? 'vac' : 'red'));

const VARIANTES = [120, 84, 140, 100];

export function DiagramaNormalizacion({ t, paso }: { t: Textos; paso: number }) {
  const f = (p: number, hasta?: number) => fase(p, paso, hasta);
  const grupos: { tipo: Tipo; x: number; nombre: string }[] = [
    { tipo: 'mig', x: 32, nombre: t.grupos.conservan },
    { tipo: 'red', x: 240, nombre: t.grupos.redundantes },
    { tipo: 'vac', x: 448, nombre: t.grupos.vacias },
  ];

  return (
    <Lienzo id="malla-normalizacion" aria={t.aria}>
      <g className={f(3, 3)}>
        <Tramo d="M248 132H344" />
        <Tramo d="M484 316H496M540 316H552" />
        <Chispa d="M248 132H344" />
      </g>
      <g className={f(4)}>
        <Tramo d="M184 82H264V162H344M184 162H344M184 242H264V162" />
        <Tramo d="M392 198V246M436 198V262M480 198V246" />
        <Chispa d="M184 82H264V162H344" />
        <Chispa d="M184 162H344" inicio={80} recorrido={240} />
        <Chispa d="M184 242H264V162H344" />
      </g>

      <g className={f(1, 1)}>
        {COLUMNAS.map((_, i) => (
          <rect key={i} className="col" x={32 + i * 14.4} y="64" width="10" height="128" rx="2" />
        ))}
        <text className="nota" x="32" y="216">
          {t.tablaNota}
        </text>
      </g>
      <g className={f(2, 2)}>
        {grupos.map((g) => (
          <g key={g.tipo}>
            <text className="nota" x={g.x} y="80">
              {g.nombre}
            </text>
            {COLUMNAS.filter((c) => c === g.tipo).map((_, i) => (
              <rect
                key={i}
                className={`col col--${g.tipo}`}
                x={g.x + (i % 12) * 13}
                y={96 + Math.floor(i / 12) * 72}
                width="9"
                height="60"
                rx="2"
              />
            ))}
          </g>
        ))}
        <text className="cifra" x="240" y="320">
          {t.descartadas.cifra}
        </text>
        <text className="nota" x="240" y="342">
          {t.descartadas.nota}
        </text>
      </g>
      <g className={f(3, 3)}>
        {VARIANTES.map((largo, i) => (
          <g key={i} className="chip">
            <rect x="32" y={64 + i * 36} width="208" height="28" rx="6" />
            <rect className="cod" x="40" y={70 + i * 36} width="26" height="16" rx="3" />
            <rect className="raya" x="76" y={75 + i * 36} width={largo} height="6" rx="3" />
          </g>
        ))}
        <text className="nota" x="32" y="226">
          {t.variantesNota}
        </text>
        <g className="chip chip--ok">
          <rect x="344" y="116" width="208" height="32" rx="7" />
          <rect className="cod" x="352" y="124" width="26" height="16" rx="3" />
          <rect className="raya raya--ok" x="388" y="129" width="120" height="6" rx="3" />
        </g>
        <text className="nota" x="344" y="172">
          {t.conceptoNota}
        </text>
        <text className="nota" x="344" y="290">
          {t.metodo.nota}
        </text>
        <g className="chip">
          <rect x="344" y="302" width="140" height="28" rx="6" />
          <text x="414" y="320" textAnchor="middle">
            {t.metodo.regex}
          </text>
        </g>
        <g className="chip">
          <rect x="496" y="302" width="44" height="28" rx="6" />
          <text x="518" y="320" textAnchor="middle">
            {t.metodo.ia}
          </text>
        </g>
        <g className="chip chip--ok">
          <rect x="552" y="302" width="76" height="28" rx="6" />
          <text x="590" y="320" textAnchor="middle">
            {t.metodo.revision}
          </text>
        </g>
        <text className="nota" x="344" y="352">
          {t.metodo.aprobacion}
        </text>
      </g>
      <g className={f(4)}>
        {[56, 136, 216].map((y) => (
          <g key={y} className="nodo">
            <rect x="32" y={y} width="152" height="52" rx="10" />
            <rect className="raya" x="52" y={y + 18} width="112" height="5" rx="2.5" />
            <rect className="raya" x="52" y={y + 30} width="80" height="5" rx="2.5" />
          </g>
        ))}
        <text className="nota" x="32" y="300">
          {t.fuentesNota}
        </text>
        <Caja x={344} y={126} w={184} h={72} nodo={t.tabla} actual />
        <circle className="llave" cx="392" cy="252" r="7" />
        <circle className="llave" cx="436" cy="268" r="7" />
        <circle className="llave" cx="480" cy="252" r="7" />
        <text className="nota" x="344" y="306">
          {t.clavesNota}
        </text>
      </g>
    </Lienzo>
  );
}
