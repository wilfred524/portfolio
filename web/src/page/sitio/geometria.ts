export function fase(p: number, n: number, hasta?: number): string {
  const clases = [];
  if (p <= n) clases.push('on');
  if (p === n) clases.push('actual');
  if (hasta !== undefined && n > hasta) clases.push('off');
  return clases.join(' ');
}

export function partir(texto: string, max: number): string[] {
  if (texto.length <= max) return [texto];
  const palabras = texto.split(' ');
  const lineas = [''];
  for (const palabra of palabras) {
    const actual = lineas[lineas.length - 1];
    if (actual && (actual + ' ' + palabra).length > max) lineas.push(palabra);
    else lineas[lineas.length - 1] = actual ? `${actual} ${palabra}` : palabra;
  }
  return lineas;
}
