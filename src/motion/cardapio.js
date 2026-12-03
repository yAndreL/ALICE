/**
 * cardapio.js — a seção índigo (aqui, cacau) presa: os cards atravessam da direita para a esquerda
 * na frente da palavra gigante, balançando no caminho. Qualquer número de cards: a distância é medida da fila.
 */
import gsap from 'gsap'

export function iniciarCardapio({ reduzido = false } = {}) {
  const palco = document.querySelector('.cardapio__palco')
  if (!palco) return
  const fila = palco.querySelector('.cardapio__fila')
  const cards = [...fila.children]
  const base = cards.map((_, i) => [-4, 3, -2, 4, -3, 2][i % 6])
  cards.forEach((c, i) => gsap.set(c, { rotation: base[i] }))
  const sobra = () => Math.max(0, fila.scrollWidth - palco.clientWidth)
  gsap.to(fila, {
    x: () => -sobra(),
    ease: 'none',
    scrollTrigger: {
      trigger: palco, start: 'top top', end: () => `+=${sobra()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (reduzido) return
        cards.forEach((c, i) => gsap.set(c, { rotation: base[i] + Math.sin(self.progress * Math.PI * 7 + i * 1.3) * 4, y: Math.cos(self.progress * Math.PI * 5 + i) * 10 }))
      },
    },
  })
}
