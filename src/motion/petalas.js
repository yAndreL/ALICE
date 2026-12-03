/**
 * petalas.js — o que cai no hero, em três camadas de canvas ([data-camada] fundo, meio, frente).
 * data-forma no hero troca o desenho: "confete" (granulado), "petala" ou "folha".
 * As cores vêm da paleta. No celular, metade; com movimento reduzido, nada; param fora da tela.
 */
import { cor, escurecer } from './cores.js'

const CAMADAS = {
  fundo:  { qtd: 46, tam: [3, 5.5],  vel: [18, 34],  cor: () => escurecer(cor('hero'), 0.72) },
  meio:   { qtd: 28, tam: [5, 8.5],  vel: [34, 60],  cor: () => cor('quente') },
  frente: { qtd: 10, tam: [9, 14],   vel: [70, 110], cor: () => cor('papel') },
}

const acaso = (a, b) => a + Math.random() * (b - a)

function desenhar(ctx, forma, t) {
  ctx.beginPath()
  if (forma === 'petala') {
    ctx.moveTo(0, -t)
    ctx.bezierCurveTo(t * 0.9, -t * 0.6, t * 0.7, t * 0.7, 0, t)
    ctx.bezierCurveTo(-t * 0.7, t * 0.7, -t * 0.9, -t * 0.6, 0, -t)
  } else if (forma === 'folha') {
    ctx.moveTo(0, -t)
    ctx.quadraticCurveTo(t * 0.8, 0, 0, t)
    ctx.quadraticCurveTo(-t * 0.8, 0, 0, -t)
  } else {
    // granulado: bastãozinho de pontas redondas
    const w = t * 0.42, h = t * 1.25, r = w / 2
    ctx.roundRect(-w / 2, -h / 2, w, h, r)
  }
  ctx.fill()
}

export function iniciarPetalas() {
  const hero = document.getElementById('hero')
  if (!hero || document.documentElement.classList.contains('reduzido')) return
  const forma = hero.dataset.forma || 'confete'
  const celular = window.innerWidth <= 760
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const telas = [...hero.querySelectorAll('canvas[data-camada]')].map((canvas) => {
    const conf = CAMADAS[canvas.dataset.camada]
    const ctx = canvas.getContext('2d')
    return { canvas, ctx, conf, itens: [], cor: conf.cor(), verso: escurecer(rgbParaHex(conf.cor()), 0.8) }
  })

  let L = 0, A = 0
  const medir = () => {
    L = hero.clientWidth; A = hero.clientHeight
    telas.forEach((t) => {
      t.canvas.width = L * dpr; t.canvas.height = A * dpr
      t.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    })
  }
  const nova = (conf, topo) => ({
    x: acaso(0, L), y: topo ? acaso(-A * 0.2, -20) : acaso(-A * 0.1, A),
    t: acaso(...conf.tam), vy: acaso(...conf.vel), balanco: acaso(10, 40), fase: acaso(0, 6.28),
    giro: acaso(0, 6.28), vgiro: acaso(-2.2, 2.2), vira: acaso(0, 6.28), vvira: acaso(1.5, 4),
  })
  medir()
  telas.forEach((t) => {
    const n = Math.round(t.conf.qtd * (celular ? 0.5 : 1))
    for (let i = 0; i < n; i++) t.itens.push(nova(t.conf, false))
  })

  let rodando = false, antes = 0, quadro = 0
  const passo = (agora) => {
    const dt = Math.min(0.05, (agora - antes) / 1000 || 0.016)
    antes = agora
    telas.forEach((t) => {
      const { ctx } = t
      ctx.clearRect(0, 0, L, A)
      t.itens.forEach((p, i) => {
        p.y += p.vy * dt
        p.fase += dt * 1.2
        p.giro += p.vgiro * dt
        p.vira += p.vvira * dt
        const x = p.x + Math.sin(p.fase) * p.balanco
        if (p.y > A + 30) t.itens[i] = nova(t.conf, true)
        const v = Math.cos(p.vira)
        ctx.save()
        ctx.translate(x, p.y)
        ctx.rotate(p.giro)
        ctx.scale(1, Math.max(0.08, Math.abs(v)))
        ctx.fillStyle = v < 0 ? t.verso : t.cor
        desenhar(ctx, forma, p.t)
        ctx.restore()
      })
    })
    if (rodando) quadro = requestAnimationFrame(passo)
  }
  const ligar = (sim) => {
    if (sim === rodando) return
    rodando = sim
    if (sim) { antes = performance.now(); quadro = requestAnimationFrame(passo) } else cancelAnimationFrame(quadro)
  }
  new IntersectionObserver(([e]) => ligar(e.isIntersecting)).observe(hero)
  window.addEventListener('resize', medir)
}

function rgbParaHex(c) {
  if (c.startsWith('#')) return c
  const m = c.match(/\d+/g) || [0, 0, 0]
  return '#' + m.slice(0, 3).map((n) => (+n).toString(16).padStart(2, '0')).join('')
}
