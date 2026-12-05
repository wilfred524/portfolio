import type { CSSProperties, ReactNode } from 'react';
import type { Nodo } from '../../content/types';
import { partir } from './geometria';

export function Lienzo({ id, aria, alto = 448, ancho = 640, children }: { id: string; aria: string; alto?: number; ancho?: number; children: ReactNode }) {
  return (
    <svg className="dg" viewBox={`0 0 ${ancho} ${alto}`} role="img" aria-label={aria}>
      <defs>
        <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" className="dg-rejilla" fill="none" />
        </pattern>
      </defs>
      <rect width={ancho} height={alto} fill={`url(#${id})`} />
      {children}
    </svg>
  );
}

export function Caja({ x, y, w, h, nodo, actual, className = '' }: { x: number; y: number; w: number; h: number; nodo: Nodo; actual?: boolean; className?: string }) {
  const lineas = partir(nodo.sub, Math.floor((w - 16) / 6));
  const bloque = 18 + lineas.length * 15;
  const inicio = y + (h - bloque) / 2 + 13;
  const cx = x + w / 2;
  return (
    <g className={['nodo', actual ? 'resalta' : '', className].filter(Boolean).join(' ')}>
      <rect x={x} y={y} width={w} height={h} rx="10" />
      <text x={cx} y={inicio} textAnchor="middle">
        {nodo.titulo}
      </text>
      <text className="sub" x={cx} y={inicio + 18} textAnchor="middle">
        {lineas.map((linea, i) => (
          <tspan key={linea} x={cx} dy={i === 0 ? 0 : 15}>
            {linea}
          </tspan>
        ))}
      </text>
    </g>
  );
}

export function Tramo({ d, className = '', discontinuo }: { d: string; className?: string; discontinuo?: boolean }) {
  return <path className={['flecha', className].filter(Boolean).join(' ')} d={d} strokeDasharray={discontinuo ? '4 4' : undefined} />;
}

const DASH = 14;
const VELOCIDAD = 150;
const PAUSA = 90;

function largoRuta(d: string): number {
  const tokens = d.match(/[MHV]|-?[\d.]+/g) ?? [];
  let x = 0;
  let y = 0;
  let total = 0;
  for (let i = 0; i < tokens.length; ) {
    const orden = tokens[i++];
    if (orden === 'M') {
      x = Number(tokens[i++]);
      y = Number(tokens[i++]);
    } else if (orden === 'H') {
      const nx = Number(tokens[i++]);
      total += Math.abs(nx - x);
      x = nx;
    } else if (orden === 'V') {
      const ny = Number(tokens[i++]);
      total += Math.abs(ny - y);
      y = ny;
    }
  }
  return total;
}

export function Chispa({
  d,
  inicio = 0,
  recorrido,
  resultado,
}: {
  d: string;
  inicio?: number;
  recorrido?: number;
  resultado?: boolean;
}) {
  const total = (recorrido ?? largoRuta(d)) + PAUSA;
  const estilo = {
    '--dash': `${DASH}px`,
    '--o0': `${inicio + DASH}px`,
    '--o1': `${inicio - total}px`,
    '--t': `${((total + DASH) / VELOCIDAD).toFixed(2)}s`,
  } as CSSProperties;
  return <path className={resultado ? 'pulso pulso--res' : 'pulso'} d={d} style={estilo} />;
}
