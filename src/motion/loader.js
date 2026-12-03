/**
 * loader.js — a abertura. Monta o desenho pelos [data-passo] (ordem) e [data-jeito]
 * (sobe, estala, cai, desce), mostra a legenda de cada passo e, quando tudo o que o hero
 * precisa está pronto (mínimo ~2,6 s), sobe a tela com a borda em onda.
 */
import gsap from 'gsap'

const JEITOS = {
  sobe: { from: { y: 70, opacity: 0 }, to: { y: 0, opacity: 1, ease: 'back.out(2)', duration: 0.55 } },
  estala: { from: { scale: 0, opacity: 0 }, to: { scale: 1, opacity: 1, ease: 'back.out(4)', duration: 0.35 } },
  cai: { from: { y: -240, opacity: 1 }, to: { y: 0, opacity: 1, ease: 'bounce.out', duration: 0.75 } },
  desce: { from: { y: -90, opacity: 0 }, to: { y: 0, opacity: 1, ease: 'power3.out', duration: 0.5 } },
}

const espera = (ms) => new Promise((r) => setTimeout(r, ms))

export async function abertura({ reduzido = false, esperar = [], minimo = 2600 } = {}) {
  const loader = document.getElementById('loader')
  if (!loader || document.documentElement.classList.contains('pronto')) return
  const svg = loader.querySelector('.loader__desenho')
  const legendas = [...loader.querySelectorAll('.loader__legenda span')]
  const partes = [...loader.querySelectorAll('[data-passo]')]
  const passos = [...new Set(partes.map((p) => +p.dataset.passo))].sort((a, b) => a - b)

  const mostrarLegenda = (i) =>
    legendas.forEach((s, j) => (s.style.display = j === Math.min(i, legendas.length - 1) ? 'inline' : 'none'))

  let montagem = Promise.resolve()
  if (reduzido) {
    gsap.set(partes, { opacity: 1 })
    mostrarLegenda(legendas.length - 1)
  } else {
    const tl = gsap.timeline()
    passos.forEach((n, i) => {
      tl.call(() => mostrarLegenda(i))
      partes
        .filter((p) => +p.dataset.passo === n)
        .forEach((p) => {
          const j = JEITOS[p.dataset.jeito] || JEITOS.sobe
          // Grupos com muitas peças pequenas (o granulado) estalam uma a uma
          const alvos = p.dataset.jeito === 'estala' && p.children.length > 4 ? [...p.children] : [p]
          if (alvos[0] !== p) tl.set(p, { opacity: 1 })
          tl.fromTo(alvos, { ...j.from, transformOrigin: '50% 50%', immediateRender: false }, { ...j.to, immediateRender: false, stagger: alvos.length > 1 ? 0.025 : 0 }, '<0.05')
        })
      tl.to({}, { duration: 0.12 })
    })
    tl.to(svg, { rotation: -6, duration: 0.12, ease: 'power1.inOut', transformOrigin: '50% 90%' })
      .to(svg, { rotation: 5, duration: 0.14, ease: 'power1.inOut' })
      .to(svg, { rotation: 0, duration: 0.3, ease: 'elastic.out(1, 0.4)' })
    montagem = tl.then()
  }

  await Promise.all([montagem, espera(reduzido ? 600 : minimo), ...esperar])

  const onda = loader.querySelector('.loader__onda')
  const altura = window.innerHeight + (onda?.getBoundingClientRect().height || 0) + 4
  await gsap.to(loader, {
    y: -altura,
    duration: reduzido ? 0.4 : 1.05,
    ease: reduzido ? 'none' : 'power3.inOut',
  })
  loader.remove()
}
