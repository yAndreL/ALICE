/** fresco.js — o selo "Fresquinho!" que segue o cursor sobre as fotos ([data-fresco]). Só com mouse. */
import gsap from 'gsap'

export function iniciarFresco() {
  const selo = document.getElementById('fresco')
  if (!selo || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const x = gsap.quickTo(selo, 'x', { duration: 0.12, ease: 'power3.out' })
  const y = gsap.quickTo(selo, 'y', { duration: 0.12, ease: 'power3.out' })
  let primeiro = true
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    // o centro do selo fica logo abaixo e à direita da ponta do cursor
    const px = e.clientX + 44, py = e.clientY + 44
    if (primeiro) { gsap.set(selo, { x: px, y: py }); primeiro = false }
    x(px); y(py)
    selo.classList.toggle('visivel', !!e.target.closest?.('[data-fresco]'))
  }, { passive: true })
  let cx = -1, cy = -1
  window.addEventListener('pointermove', (e) => { cx = e.clientX; cy = e.clientY }, { passive: true })
  window.addEventListener('scroll', () => {
    if (cx < 0) return
    selo.classList.toggle('visivel', !!document.elementFromPoint(cx, cy)?.closest('[data-fresco]'))
  }, { passive: true })
  document.addEventListener('pointerleave', () => selo.classList.remove('visivel'))
}
