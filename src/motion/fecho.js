/**
 * fecho.js — o bolo entra girando, a comanda sai da impressora (de cima para baixo)
 * e o nome gigante sobe pelo pé da página.
 */
import gsap from 'gsap'

export function iniciarFecho({ reduzido = false } = {}) {
  const fecho = document.getElementById('fecho')
  if (!fecho || reduzido) return
  const grade = fecho.querySelector('.fecho__grade')
  gsap.from(fecho.querySelector('.fecho__prato img'), {
    rotation: -140, scale: 0.4, opacity: 0, ease: 'power2.out',
    scrollTrigger: { trigger: grade, start: 'top 85%', end: 'center 60%', scrub: 0.8 },
  })
  gsap.fromTo(fecho.querySelector('.comanda'),
    { clipPath: 'inset(0% 0% 100% 0%)', y: -30 },
    { clipPath: 'inset(0% 0% 0% 0%)', y: 0, ease: 'none', scrollTrigger: { trigger: grade, start: 'top 75%', end: 'center 50%', scrub: 0.6 } })
  gsap.from(fecho.querySelector('.fecho__gigante'), {
    yPercent: 70, ease: 'none',
    scrollTrigger: { trigger: fecho.querySelector('.fecho__gigante'), start: 'top bottom', end: 'bottom bottom', scrub: true },
  })
}
