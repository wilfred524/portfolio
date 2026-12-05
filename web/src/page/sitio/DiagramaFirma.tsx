import type { DiagramaFirma as Textos } from '../../content/types';
import { fase } from './geometria';
import { Caja, Chispa, Lienzo, Tramo } from './svg';

export function DiagramaFirma({ t, paso }: { t: Textos; paso: number }) {
  const f = (p: number, hasta?: number) => fase(p, paso, hasta);
  return (
    <Lienzo id="malla-firma" aria={t.aria}>
      <g className={f(2)}>
        <Tramo d="M192 80H240" />
        <Chispa d="M192 80H240" />
      </g>
      <g className={f(3)}>
        <Tramo d="M400 80H448" />
        <Tramo d="M528 112V176" />
        <Tramo d="M448 208H400" />
        <Tramo d="M320 176V112" discontinuo />
        <Chispa d="M400 80H448" recorrido={304} />
        <Chispa d="M528 112V176" inicio={112} recorrido={304} />
        <Chispa d="M448 208H400" inicio={256} recorrido={304} />
      </g>
      <g className={f(4)}>
        <Tramo d="M528 240V304" />
        <Tramo d="M448 336H400" />
        <Chispa d="M528 240V304" recorrido={192} resultado />
        <Chispa d="M448 336H400" inicio={144} recorrido={192} resultado />
      </g>

      <g className={f(1, 1)}>
        <rect className="hoja" x="248" y="120" width="120" height="156" rx="4" />
        <rect className="hoja" x="240" y="128" width="120" height="156" rx="4" />
        <rect className="hoja" x="232" y="136" width="120" height="156" rx="4" />
        <path className="renglon" d="M248 164h88M248 184h88M248 204h64M248 224h88M248 244h72" />
        <text className="cifra" x="372" y="230">
          {t.hojas.cifra}
        </text>
        <text className="nota" x="372" y="252">
          {t.hojas.nota}
        </text>
      </g>
      <g className={f(2)}>
        <Caja x={32} y={48} w={160} h={64} nodo={t.plantilla} />
        <Caja x={240} y={48} w={160} h={64} nodo={t.borrador} />
      </g>
      <g className={f(3)}>
        <Caja x={448} y={48} w={160} h={64} nodo={t.verificacion} />
        <Caja x={448} y={176} w={160} h={64} nodo={t.identidad} />
        <Caja x={240} y={176} w={160} h={64} nodo={t.error} />
      </g>
      <g className={f(4)}>
        <Caja x={448} y={304} w={160} h={64} nodo={t.firmado} actual />
        <Caja x={240} y={304} w={160} h={64} nodo={t.respaldo} />
        <text className="cifra" x="40" y="340">
          {t.tiempo.cifra}
        </text>
        <text className="nota" x="40" y="362">
          {t.tiempo.nota}
        </text>
      </g>
    </Lienzo>
  );
}
