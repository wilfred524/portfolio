import type { Nodo } from '../../content/types';
import { Caja, Chispa, Lienzo, Tramo } from './svg';

const ANCHO = 124;
const HUECO = 20;
const ALTO = 88;
const Y = 56;

export function DiagramaFlujo({ id, nodos }: { id: string; nodos: Nodo[] }) {
  const total = nodos.length * ANCHO + (nodos.length - 1) * HUECO;
  const lienzo = Math.max(600, total + 32);
  const x0 = (lienzo - total) / 2;
  const medio = Y + ALTO / 2;
  const tramos = nodos.slice(1).map((_, i) => {
    const desde = x0 + i * (ANCHO + HUECO) + ANCHO;
    return `M${desde} ${medio}H${desde + HUECO}`;
  });

  return (
    <Lienzo id={`malla-${id}`} aria={nodos.map((n) => n.titulo).join(' → ')} ancho={lienzo} alto={200}>
      <g className="on">
        {tramos.map((d) => (
          <Tramo key={d} d={d} />
        ))}
        {tramos.map((d, i) => (
          <Chispa key={`c${d}`} d={d} inicio={i * (ANCHO + HUECO)} recorrido={(tramos.length - 1) * (ANCHO + HUECO) + HUECO} />
        ))}
      </g>
      <g className="on">
        {nodos.map((nodo, i) => (
          <Caja
            key={`${nodo.titulo}-${i}`}
            x={x0 + i * (ANCHO + HUECO)}
            y={Y}
            w={ANCHO}
            h={ALTO}
            nodo={nodo}
            actual={i === nodos.length - 1}
          />
        ))}
      </g>
    </Lienzo>
  );
}
