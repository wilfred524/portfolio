export const EVENTO_AGENTE = 'agente:abrir';

export interface PeticionAgente {
  texto?: string;
}

export function abrirAgente(texto?: string) {
  window.dispatchEvent(new CustomEvent<PeticionAgente>(EVENTO_AGENTE, { detail: { texto } }));
}
