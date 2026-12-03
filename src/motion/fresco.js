/** fresco.js — o selo "Fresquinho!" que segue o cursor sobre as fotos ([data-fresco]). Só com mouse. */
import gsap from 'gsap'

export function iniciarFresco() {
  const selo = document.getElementById('fresco')
  if (!selo || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const x = gsap.quickTo(selo, 'x', { duration: 0.35, ease: 'power3.out' })
  const y = gsap.quickTo(selo, 'y', { duration: 0.35, ease: 'power3.out' })
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    x(e.clientX + 46); y(e.clientY - 40)
    selo.classList.toggle('visivel', !!e.target.closest?.('[data-fresco]'))
  }, { passive: true })
  document.addEventListener('pointerleave', () => selo.classList.remove('visivel'))
}
