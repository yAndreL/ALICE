/**
 * dia.js — a seção presa que conta o dia em horas.
 * Cada <article class="hora"> diz o fundo e o texto pelo papel (data-cor, data-texto) e o rótulo da pílula.
 * Descendo com roda/trackpad: um gesto = uma hora (~0,9 s), a inércia do mesmo gesto é ignorada,
 * e quem chega rápido de cima para na primeira hora. Subindo: rolagem livre. No toque: encaixe na hora mais próxima.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { aoRolar } from './smooth.js'
import { cor } from './cores.js'

export function iniciarDia(lenis) {
  const palco = document.querySelector('.dia__palco')
  if (!palco) return
  const horas = [...palco.querySelectorAll('.hora')]
  const n = horas.length
  const pilulasNav = palco.querySelector('.dia__pilulas')
  const toque = window.matchMedia('(pointer: coarse)').matches
  let atual = -1

  const pilulas = horas.map((h, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'dia__pilula'
    b.textContent = h.dataset.rotulo
    b.addEventListener('click', () => lenis.scrollTo(posicao(i), { duration: 1 }))
    pilulasNav.append(b)
    return b
  })

  const passo = () => window.innerHeight
  let st = null
  st = ScrollTrigger.create({
    trigger: palco,
    start: 'top top',
    end: () => `+=${(n - 1) * passo()}`,
    pin: true,
    snap: toque ? { snapTo: 1 / (n - 1), duration: { min: 0.3, max: 0.7 }, delay: 0.08, ease: 'power2.inOut' } : false,
    onUpdate: (self) => mostrar(Math.round(self.progress * (n - 1))),
    onToggle: () => contrasteNav(),
  })
  const posicao = (i) => st.start + i * passo()

  function contrasteNav() {
    const escura = !!st?.isActive && horas[atual]?.dataset.cor === 'tinta'
    if (escura) document.body.dataset.navContraste = ''
    else delete document.body.dataset.navContraste
  }

  function mostrar(i, imediato = false) {
    if (i === atual) return
    const velha = horas[atual]
    const nova = horas[i]
    const desce = i > atual
    atual = i
    pilulas.forEach((p, j) => p.setAttribute('aria-current', j === i ? 'true' : 'false'))
    contrasteNav()
    const d = imediato ? 0 : 1
    gsap.to(palco, {
      backgroundColor: cor(nova.dataset.cor),
      '--dia-texto': cor(nova.dataset.texto),
      '--dia-fundo': cor(nova.dataset.cor),
      duration: 0.7 * d, ease: 'power2.out', overwrite: true,
    })
    if (velha) {
      const fotos = velha.querySelectorAll('.hora__fotos img')
      gsap.to(velha.querySelectorAll('.hora__num, .hora__texto'), { yPercent: desce ? -60 : 60, opacity: 0, duration: 0.45 * d, ease: 'power2.in', overwrite: true })
      gsap.to(fotos, {
        rotation: (k) => (k ? 28 : -28) * (desce ? 1 : -1), x: (k) => (k ? 80 : -80), filter: 'blur(14px)', opacity: 0,
        duration: 0.55 * d, ease: 'power2.in', overwrite: true,
        onComplete: () => velha !== horas[atual] && velha.classList.remove('ativa'),
      })
    }
    nova.classList.add('ativa')
    gsap.fromTo(nova.querySelectorAll('.hora__num, .hora__texto'),
      { yPercent: imediato ? 0 : desce ? 60 : -60, opacity: imediato ? 1 : 0 },
      { yPercent: 0, opacity: 1, duration: 0.6 * d, ease: 'power3.out', stagger: 0.06 * d, delay: 0.15 * d, overwrite: true })
    gsap.fromTo(nova.querySelectorAll('.hora__fotos img'),
      { rotation: (k) => (k ? -28 : 28) * (desce ? 1 : -1), x: (k) => (k ? 80 : -80), filter: imediato ? 'blur(0px)' : 'blur(14px)', opacity: imediato ? 1 : 0 },
      { rotation: 0, x: 0, filter: 'blur(0px)', opacity: 1, duration: 0.7 * d, ease: 'power3.out', stagger: 0.08 * d, delay: 0.2 * d, overwrite: true })
  }
  mostrar(0, true)

  // Roda e trackpad, só descendo
  let animando = false, fimAnim = 0, ultimoEvento = 0, deltaAnterior = 0
  aoRolar(({ deltaY, event }) => {
    if (!event.type.includes('wheel') || deltaY <= 0) { deltaAnterior = deltaY; return true }
    const agora = performance.now()
    const intervalo = agora - ultimoEvento
    ultimoEvento = agora
    const y = lenis.animatedScroll
    const inicio = st.start, fim = st.end
    const gestoNovo = !animando && (intervalo > 170 || (agora - fimAnim > 120 && Math.abs(deltaY) >= 40 && Math.abs(deltaY) >= Math.abs(deltaAnterior)))
    deltaAnterior = deltaY

    const irPara = (alvo) => {
      animando = true
      lenis.scrollTo(alvo, { duration: 0.9, lock: true, force: true, easing: (t) => 1 - Math.pow(1 - t, 3), onComplete: () => { animando = false; fimAnim = performance.now() } })
    }

    // vindo de cima: não passa da primeira hora
    if (y < inicio - 2) {
      if (lenis.targetScroll + deltaY > inicio) {
        if (event.cancelable) event.preventDefault()
        if (!animando) irPara(inicio)
        return false
      }
      return true
    }
    // dentro da seção, antes da última hora: uma hora por gesto
    if (y < fim - 2) {
      if (event.cancelable) event.preventDefault()
      if (animando) return false
      const agoraIdx = Math.round((y - inicio) / passo())
      if (agoraIdx >= n - 1) return true
      if (gestoNovo || Math.abs(y - posicao(agoraIdx)) > 4) irPara(posicao(Math.min(n - 1, Math.floor((y - inicio) / passo() + 0.02) + 1)))
      return false
    }
    // na última hora e depois: livre (mas a inércia do gesto que trouxe até aqui é ignorada)
    if (Math.abs(y - fim) < 4 && !gestoNovo && agora - fimAnim < 600) {
      if (event.cancelable) event.preventDefault()
      return false
    }
    return true
  })
}
