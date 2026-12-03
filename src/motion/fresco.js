/**
 * fresco.js — sobre as fotos ([data-fresco]) o cursor some (CSS) e o selo "Fresquinho!"
 * fica centrado na ponta do mouse, sem atraso, como se fosse o cursor. Só com mouse.
 */
import gsap from 'gsap'

export function iniciarFresco() {
  const selo = document.getElementById('fresco')
  if (!selo || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const x = gsap.quickSetter(selo, 'x', 'px')
  const y = gsap.quickSetter(selo, 'y', 'px')
  let cx = -1, cy = -1
  const conferir = (alvo) => selo.classList.toggle('visivel', !!alvo?.closest?.('[data-fresco]'))

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    cx = e.clientX; cy = e.clientY
    x(cx); y(cy)
    conferir(e.target)
  }, { passive: true })
  // ao rolar sem mexer o mouse, o que está embaixo do cursor muda
  window.addEventListener('scroll', () => { if (cx >= 0) conferir(document.elementFromPoint(cx, cy)) }, { passive: true })
  document.addEventListener('pointerleave', () => selo.classList.remove('visivel'))
}
