/**
 * panorama.js — a vitrine presa que corre da direita para a esquerda.
 * A distância da rolagem é a sobra do trilho (nada de faixa vazia à direita).
 * As etiquetas estalam quando entram na tela.
 */
import gsap from 'gsap'

export function iniciarPanorama({ reduzido = false } = {}) {
  const palco = document.querySelector('.panorama__palco')
  if (!palco) return
  const trilho = palco.querySelector('.panorama__trilho')
  const sobra = () => Math.max(0, trilho.scrollWidth - palco.clientWidth)
  const corrida = gsap.to(trilho, {
    x: () => -sobra(),
    ease: 'none',
    scrollTrigger: { trigger: palco, start: 'top top', end: () => `+=${sobra()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
  })
  palco.querySelectorAll('.etiqueta-ponto').forEach((et) => {
    gsap.from(et, {
      scale: 0, rotation: -30, duration: reduzido ? 0 : 0.6, ease: 'back.out(3)',
      scrollTrigger: { trigger: et, containerAnimation: corrida, start: 'left 85%', toggleActions: 'play none none reverse' },
    })
  })
  gsap.from(palco.querySelector('.panorama__titulo'), {
    yPercent: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: palco, start: 'top 60%' },
  })
}
