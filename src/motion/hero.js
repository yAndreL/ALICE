/**
 * hero.js — o nome gigante, os recortes e a etiqueta.
 * A entrada e o parallax de cada recorte são uma linha de TABELA. Tirar um recorte = apagar o <img>.
 * Os recortes com [data-arrasta] se arrastam com o mouse e freiam ao soltar (sem mudar de camada).
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const TABELA = [
  // peça,          entrada (de onde vem),                                          parallax (y em px, giro em graus)
  ['bolo',        { y: '-115vh', rotation: -40, ease: 'back.out(1.25)', duration: 1.35 }, { y: -170, rot: 10 }],
  ['garfo-dir',   { x: '45vw', rotation: 40, ease: 'power3.out', duration: 1.1 },          { y: -320, rot: -12 }],
  ['garfo-esq',   { x: '-45vw', rotation: -40, ease: 'power3.out', duration: 1.1 },        { y: -260, rot: 14 }],
  ['xicara',      { x: '-40vw', rotation: -90, ease: 'power3.out', duration: 1.2 },        { y: -120, rot: 20 }],
  ['tortinha',    { y: '50vh', rotation: 30, ease: 'back.out(1.4)', duration: 1.1 },       { y: -240, rot: -8 }],
]

let hero, letras, etiqueta, selo, estalos

export function prepararHero() {
  hero = document.getElementById('hero')
  letras = [...hero.querySelectorAll('.hero__letras > span')]
  etiqueta = hero.querySelector('.hero__etiqueta')
  selo = hero.querySelector('.hero__selo')
  estalos = hero.querySelectorAll('[data-estala]')
  posicionarEtiqueta()
}

/** A etiqueta fica colada no pé do nome, à esquerda: medida do próprio nome. */
export function posicionarEtiqueta() {
  if (!hero) return
  const nome = hero.querySelector('.hero__letras').getBoundingClientRect()
  const caixa = hero.getBoundingClientRect()
  const celular = window.innerWidth <= 760
  etiqueta.style.left = `${Math.max(12, nome.left - caixa.left + nome.width * (celular ? 0.02 : 0.03))}px`
  etiqueta.style.top = `${nome.bottom - caixa.top - etiqueta.offsetHeight * (celular ? -0.15 : 0.35)}px`
}

/** Estado inicial escondido, enquanto a abertura cobre a tela. */
export function esconderHero() {
  gsap.set(letras, { yPercent: 115 })
  TABELA.forEach(([peca, de]) => {
    const el = hero.querySelector(`[data-peca="${peca}"] .recorte__in`)
    if (el) gsap.set(el, { ...de, ease: undefined, duration: undefined })
  })
  gsap.set(estalos, { scale: 0, rotation: -25 })
}

export function entradaHero() {
  const tl = gsap.timeline()
  const nome = hero.querySelector('.hero__letras')
  nome.style.clipPath = 'inset(-40% -8% 2% -8%)'
  tl.to(letras, { yPercent: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.06 }, 0)
    .call(() => (nome.style.clipPath = ''))
  TABELA.forEach(([peca, de], i) => {
    const el = hero.querySelector(`[data-peca="${peca}"] .recorte__in`)
    if (!el) return
    tl.to(el, { x: 0, y: 0, rotation: 0, duration: de.duration, ease: de.ease }, peca === 'bolo' ? 0.25 : 0.45 + i * 0.08)
  })
  tl.to(estalos, { scale: 1, rotation: (i, el) => +(el.dataset.giro || 0), duration: 0.6, ease: 'back.out(3)', stagger: 0.12 }, 1.0)
  return tl
}

export function parallaxHero() {
  TABELA.forEach(([peca, , p]) => {
    const el = hero.querySelector(`[data-peca="${peca}"]`)
    if (!el) return
    gsap.to(el, {
      y: p.y, rotation: p.rot, ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    })
  })
  gsap.to(hero.querySelector('.hero__nome'), {
    yPercent: 18, ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  })
}

/** Arrastar com o mouse: segue o ponteiro, o centro não sai do hero, e freia ao soltar. */
export function arrastarRecortes() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  hero.querySelectorAll('[data-arrasta]').forEach((el) => {
    let dx = 0, dy = 0, vx = 0, vy = 0, ultimo = 0, freio = 0

    const limitar = () => {
      const h = hero.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2
      if (cx < h.left) { dx += h.left - cx; vx = 0 }
      if (cx > h.right) { dx -= cx - h.right; vx = 0 }
      if (cy < h.top) { dy += h.top - cy; vy = 0 }
      if (cy > h.bottom) { dy -= cy - h.bottom; vy = 0 }
    }
    const aplicar = () => { el.style.translate = `${dx}px ${dy}px`; limitar(); el.style.translate = `${dx}px ${dy}px` }

    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      e.preventDefault()
      cancelAnimationFrame(freio)
      el.setPointerCapture(e.pointerId)
      el.classList.add('segurando')
      vx = vy = 0
      ultimo = performance.now()
    })
    el.addEventListener('pointermove', (e) => {
      if (!el.classList.contains('segurando')) return
      const agora = performance.now()
      const dt = Math.max(1, agora - ultimo)
      ultimo = agora
      dx += e.movementX; dy += e.movementY
      // velocidade em px/ms, suavizada
      vx = vx * 0.6 + (e.movementX / dt) * 0.4
      vy = vy * 0.6 + (e.movementY / dt) * 0.4
      aplicar()
    })
    const soltar = (e) => {
      if (!el.classList.contains('segurando')) return
      el.classList.remove('segurando')
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
      if (performance.now() - ultimo > 80) vx = vy = 0
      let antes = performance.now()
      const passo = (agora) => {
        const dt = Math.min(32, agora - antes)
        antes = agora
        dx += vx * dt; dy += vy * dt
        const atrito = Math.pow(0.9945, dt)
        vx *= atrito; vy *= atrito
        aplicar()
        if (Math.hypot(vx, vy) > 0.01) freio = requestAnimationFrame(passo)
      }
      freio = requestAnimationFrame(passo)
    }
    el.addEventListener('pointerup', soltar)
    el.addEventListener('pointercancel', soltar)
  })
}

export const atualizarHero = () => { posicionarEtiqueta(); ScrollTrigger.refresh() }
