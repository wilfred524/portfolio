import type { DiagramaReglas as Textos } from '../../content/types';
import { fase } from './geometria';
import { Caja, Chispa, Lienzo, Tramo } from './svg';

export function DiagramaReglas({ t, paso }: { t: Textos; paso: number }) {
  const f = (p: number, hasta?: number) => fase(p, paso, hasta);
  return (
    <Lienzo id="malla-reglas" aria={t.aria}>
      <g className={f(2)}>
        <Tramo d="M136 288V224" />
        <Chispa d="M136 288V224" />
      </g>
      <g className={f(3)}>
        <Tramo d="M240 144H400" />
        <Chispa d="M240 144H400" />
      </g>
      <g className={f(4)}>
        <Tramo d="M400 324H240" />
        <Chispa d="M400 324H240" resultado />
      </g>

      <g className={f(1, 1)}>
        <Caja x={224} y={144} w={192} h={96} nodo={t.ventanilla} />
      </g>
      <g className={f(2)}>
        <g className="nodo">
          <rect x="32" y="64" width="208" height="160" rx="10" />
          <text x="52" y="94">
            {t.formulario}
          </text>
        </g>
        {t.checks.map((check, i) => (
          <g key={check} className="chip chip--ok">
            <rect x="48" y={112 + i * 32} width="176" height="24" rx="5" />
            <text x="58" y={128 + i * 32}>
              {check} ✓
            </text>
          </g>
        ))}
        <Caja x={32} y={288} w={208} h={72} nodo={t.motor} actual />
      </g>
      <g className={f(3)}>
        <text className="nota" x="256" y="134">
          {t.envio}
        </text>
        <Caja x={400} y={96} w={208} h={96} nodo={t.gaf} />
      </g>
      <g className={f(4)}>
        <Caja x={400} y={288} w={208} h={72} nodo={t.parametros} />
        <text className="nota" x="256" y="314">
          {t.sinDespliegue}
        </text>
        <text className="ok" x="400" y="404">
          {t.efecto}
        </text>
      </g>
    </Lienzo>
  );
}
