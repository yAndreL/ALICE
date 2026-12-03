/**
 * main.js — espera as fontes das palavras gigantes, mede cada uma (data-fit), cria as animações
 * presas à rolagem, roda a abertura com a rolagem parada e só então libera a rolagem e toca a
 * entrada do hero.  ?pronto abre com tudo no lugar; ?tema=matcha|rosa troca a paleta.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { criarSmooth } from './motion/smooth.js'
import { ajustarTudo } from './motion/fit.js'
import { abertura } from './motion/loader.js'
import { prepararHero, esconderHero, entradaHero, parallaxHero, arrastarRecortes, atualizarHero } from './motion/hero.js'
import { iniciarPetalas } from './motion/petalas.js'
import { iniciarFaixas } from './motion/faixas.js'
import { iniciarDia } from './motion/dia.js'
import { iniciarPanorama } from './motion/panorama.js'
import { iniciarCardapio } from './motion/cardapio.js'
import { iniciarMural } from './motion/mural.js'
import { iniciarFecho } from './motion/fecho.js'
import { iniciarFresco } from './motion/fresco.js'

gsap.registerPlugin(ScrollTrigger)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

const raiz = document.documentElement
const pronto = raiz.classList.contains('pronto')
const reduzido = raiz.classList.contains('reduzido')

const carregar = (img) => (img.complete && img.naturalWidth ? Promise.resolve() : img.decode().catch(() => {}))

async function iniciar() {
  window.scrollTo(0, 0)
  await Promise.all([
    document.fonts.load('400 100px "Dela Gothic One"', 'LE CHÂTEAU'),
    document.fonts.load('700 16px "Zen Kaku Gothic New"'),
  ]).catch(() => {})
  await document.fonts.ready

  ajustarTudo()
  const lenis = criarSmooth()
  if (!pronto) { lenis.stop(); document.body.classList.add('travado') }

  prepararHero()
  if (!pronto && !reduzido) esconderHero()
  if (!reduzido) parallaxHero()
  arrastarRecortes()
  iniciarPetalas()
  iniciarFaixas({ reduzido })
  iniciarDia(lenis)
  iniciarPanorama({ reduzido })
  iniciarCardapio({ reduzido })
  iniciarMural({ reduzido })
  iniciarFecho({ reduzido })
  iniciarFresco()
  ScrollTrigger.refresh()

  const recortesHero = [...document.querySelectorAll('.hero img')].map(carregar)
  await abertura({ reduzido, esperar: recortesHero })

  document.body.classList.remove('travado')
  lenis.start()
  const ancora = location.hash && document.querySelector(decodeURIComponent(location.hash))
  if (ancora) { ScrollTrigger.refresh(); lenis.scrollTo(ancora, { immediate: true, force: true }) }
  if (!pronto && !reduzido) entradaHero()

  let espera
  window.addEventListener('resize', () => {
    clearTimeout(espera)
    espera = setTimeout(() => { ajustarTudo(); atualizarHero() }, 180)
  })
}

iniciar()
