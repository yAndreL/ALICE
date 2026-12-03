/**
 * faixas.js — faixas que correm sozinhas. Os itens estão no HTML uma vez; aqui eles se repetem
 * até emendar. A faixa "volta" usa os itens da "ida" vizinha, na ordem inversa, e corre ao contrário.
 */
import gsap from 'gsap'

export function iniciarFaixas({ reduzido = false } = {}) {
  document.querySelectorAll('[data-faixa]').forEach((faixa) => {
    const trilho = faixa.querySelector('.faixa__trilho')
    const volta = faixa.dataset.faixa === 'volta'
    if (volta && !trilho.children.length) {
      const ida = faixa.parentElement.querySelector('[data-faixa="ida"] .faixa__trilho')
      ;[...ida.children].reverse().forEach((li) => trilho.append(li.cloneNode(true)))
    }
    const originais = [...trilho.children]
    const larguraSet = trilho.scrollWidth
    const precisa = Math.ceil((window.innerWidth * 1.3) / Math.max(1, larguraSet))
    for (let i = 1; i < precisa; i++) originais.forEach((li) => trilho.append(li.cloneNode(true)))
    // duas metades iguais: anda uma metade e recomeça sem emenda
    ;[...trilho.children].forEach((li) => {
      const c = li.cloneNode(true)
      c.setAttribute('aria-hidden', 'true')
      trilho.append(c)
    })
    trilho.querySelectorAll('img').forEach((img) => img.setAttribute('alt', ''))
    if (reduzido) return
    const metade = trilho.scrollWidth / 2
    const duracao = metade / (window.innerWidth < 760 ? 55 : 85)
    gsap.fromTo(trilho, { x: volta ? -metade : 0 }, { x: volta ? 0 : -metade, duration: duracao, ease: 'none', repeat: -1 })
  })
}
