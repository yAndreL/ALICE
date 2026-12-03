/** cores.js — lê os papéis de cor do CSS (a paleta troca em tokens.css ou por ?tema=). */
export const cor = (papel) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--cor-${papel}`).trim()

export function escurecer(hex, fator = 0.75) {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  const r = Math.round(((n >> 16) & 255) * fator)
  const g = Math.round(((n >> 8) & 255) * fator)
  const b = Math.round((n & 255) * fator)
  return `rgb(${r}, ${g}, ${b})`
}
