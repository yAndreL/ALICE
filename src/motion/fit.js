/**
 * fit.js — mede cada palavra gigante ([data-fit="0.95"]) pela fonte já carregada
 * e acerta o font-size para ocupar essa fração da largura da tela (contando a sombra dura).
 * Se o elemento tiver um filho [aria-hidden] com as letras, mede o filho.
 */
const SOMBRA = 0.055

function medir(el) {
  const alvo = el.querySelector(':scope > [aria-hidden="true"]') || el
  if (alvo !== el) return alvo.getBoundingClientRect().width
  const r = document.createRange()
  r.selectNodeContents(el)
  return r.getBoundingClientRect().width
}

export function ajustar(el) {
  const fracao = parseFloat(el.dataset.fit) || 0.95
  const largura = document.documentElement.clientWidth * fracao
  el.style.fontSize = '100px'
  const w = medir(el)
  if (!w) return
  const tamanho = (largura / (w + SOMBRA * 100)) * 100
  el.style.fontSize = `${tamanho.toFixed(2)}px`
}

export function ajustarTudo() {
  document.querySelectorAll('[data-fit]').forEach(ajustar)
}
