/**
 * mural.js — polaroids que caem girando quando o mural entra (só depois de as fotos carregarem),
 * e que se arrastam com o mouse e vêm para a frente; ao soltar, assentam com um giro novo.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const giro = () => gsap.utils.random(-9, 9)

export function iniciarMural({ reduzido = false } = {}) {
  const mural = document.getElementById('mural')
  if (!mural) return
  const fotos = [...mural.querySelectorAll('.polaroid')]
  fotos.forEach((f) => gsap.set(f, { rotation: giro() }))

  if (!reduzido) {
    gsap.set(fotos, { autoAlpha: 0 })
    ScrollTrigger.create({
      trigger: mural.querySelector('.mural__parede'), start: 'top 75%', once: true,
      onEnter: async () => {
        await Promise.all(fotos.map((f) => { const i = f.querySelector('img'); i.loading = 'eager'; return i.decode().catch(() => {}) }))
        gsap.fromTo(fotos,
          { y: () => -window.innerHeight * 0.7, rotation: () => gsap.utils.random(-70, 70), autoAlpha: 1 },
          { y: 0, rotation: giro, duration: 1.1, ease: 'bounce.out', stagger: 0.12 })
      },
    })
  }

  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  let topo = 10
  fotos.forEach((f) => {
    let segurando = false
    f.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      e.preventDefault()
      segurando = true
      f.setPointerCapture(e.pointerId)
      f.classList.add('segurando')
      f.style.zIndex = ++topo
      gsap.to(f, { scale: 1.05, rotation: 0, duration: 0.25, ease: 'power2.out' })
    })
    f.addEventListener('pointermove', (e) => {
      if (!segurando) return
      gsap.set(f, { x: `+=${e.movementX}`, y: `+=${e.movementY}` })
    })
    const soltar = () => {
      if (!segurando) return
      segurando = false
      f.classList.remove('segurando')
      gsap.to(f, { scale: 1, rotation: giro(), duration: 0.6, ease: 'back.out(2.5)' })
    }
    f.addEventListener('pointerup', soltar)
    f.addEventListener('pointercancel', soltar)
  })
}
