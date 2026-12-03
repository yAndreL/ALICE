/**
 * smooth.js — rolagem suave (Lenis) ligada ao GSAP/ScrollTrigger.
 * Outros módulos podem interceptar a roda/trackpad com aoRolar(fn): se fn devolver false,
 * o Lenis ignora aquele evento (quem interceptou cuida do preventDefault e do scrollTo).
 */
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const ganchos = []
export const aoRolar = (fn) => ganchos.push(fn)

export function criarSmooth() {
  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    anchors: { offset: 0, duration: 1.2 },
    virtualScroll: (dados) => ganchos.every((fn) => fn(dados) !== false),
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}
