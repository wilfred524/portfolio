import { useCallback, useEffect, useState } from 'react';
import { guardar } from './almacen';

export type Tema = 'claro' | 'oscuro';

export const CLAVE_TEMA = 'tema';

function actual(): Tema {
  return document.documentElement.dataset.tema === 'oscuro' ? 'oscuro' : 'claro';
}

export function useTema() {
  const [tema, setTema] = useState<Tema>(actual);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
  }, [tema]);

  const conmutar = useCallback(() => {
    setTema((t) => {
      const nuevo: Tema = t === 'claro' ? 'oscuro' : 'claro';
      guardar(CLAVE_TEMA, nuevo);
      return nuevo;
    });
  }, []);

  return { tema, conmutar };
}
