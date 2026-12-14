// Script for walkthroughs.html — the page listing every 3D walkthrough video.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { initMenu } from './menu.js'
import { studio } from './data.js'
import { walkthroughs } from './walkthroughs.js'
import { walkCardHTML } from './video.js'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

/* contact links + year */
$$('[data-wa]').forEach((a) => { a.href = `https://wa.me/${studio.whatsappRaw}` })
$$('[data-tel]').forEach((a) => { a.href = `tel:+${studio.phoneRaw}`; a.textContent = studio.phone })
$$('[data-tel2]').forEach((a) => { a.href = `tel:+${studio.phone2Raw}`; a.textContent = studio.phone2 })
$$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear() })

/* Sylhet clock */
const clock = $('.nav__clock')
const tick = () => (clock.textContent = `Sylhet ${new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit' })}`)
tick(); setInterval(tick, 1000)

/* smooth scroll (paused while a video is open) */
const lenis = reduceMotion ? null : new Lenis({ lerp: 0.09 })
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
initMenu(lenis)
window.addEventListener('vmodal', (e) => (e.detail ? lenis?.stop() : lenis?.start()))

/* split text into masked characters */
function splitChars(el) {
  const line = document.createElement('span')
  line.className = 'split-line'
  el.textContent.trim().split(/\s+/).forEach((word, i) => {
    if (i) line.appendChild(document.createTextNode(' '))
    const w = document.createElement('span')
    w.className = 'split-word'
    for (const ch of word) {
      const c = document.createElement('span')
      c.className = 'split-char'
      c.textContent = ch
      w.appendChild(c)
    }
    line.appendChild(w)
  })
  el.textContent = ''
  el.appendChild(line)
  return $$('.split-char', line)
}

/* render videos + category filters */
const grid = $('.wgrid')
const count = walkthroughs.length
$('.wpage-count').textContent = count ? `${count} walkthrough${count > 1 ? 's' : ''}.` : ''

if (!count) {
  $('.wempty').hidden = false
} else {
  grid.innerHTML = walkthroughs.map(walkCardHTML).join('')
  const cats = [...new Set(walkthroughs.map((w) => w.category).filter(Boolean))]
  if (cats.length > 1) {
    $('.wfilters').innerHTML = ['All', ...cats].map((c, i) =>
      `<button class="wfilter ${i ? '' : 'is-active'}" data-cat="${i ? c : ''}" role="tab" data-hover>${c}<sup>${i ? walkthroughs.filter((w) => w.category === c).length : count}</sup></button>`).join('')
  }
}

$('.wfilters').addEventListener('click', (e) => {
  const btn = e.target.closest('.wfilter')
  if (!btn) return
  $$('.wfilter').forEach((b) => b.classList.toggle('is-active', b === btn))
  const cat = btn.dataset.cat
  const cards = $$('.wcard')
  gsap.to(cards, {
    autoAlpha: 0, y: 20, duration: 0.25, stagger: 0.02,
    onComplete: () => {
      cards.forEach((c) => { c.hidden = !!cat && c.dataset.cat !== cat })
      gsap.to(cards.filter((c) => !c.hidden), { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.05 })
      ScrollTrigger.refresh()
    },
  })
})

/* animations */
const heroChars = splitChars($('.wpage-hero__title'))
gsap.timeline()
  .from(heroChars, { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.03 })
  .from('.wpage-hero__tag, .wpage-hero__intro, .wfilter', { y: 24, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06 }, '-=0.9')

$$('.wcard').forEach((card) => {
  gsap.fromTo($('.wcard__media', card), { clipPath: 'inset(100% 0% 0% 0%)' }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut',
    scrollTrigger: { trigger: card, start: 'top 90%' },
  })
  gsap.from($$('h3, p', card), { y: 20, autoAlpha: 0, duration: 0.8, delay: 0.4, stagger: 0.06, scrollTrigger: { trigger: card, start: 'top 90%' } })
})
const cta = $('.footer__cta [data-split]')
gsap.from(splitChars(cta), { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.03, scrollTrigger: { trigger: cta, start: 'top 90%' } })

/* cursor */
const cursor = $('.cursor')
const label = $('.cursor__label')
const cX = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3' })
const cY = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3' })
const dot = (s) => ({ width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })
window.addEventListener('mousemove', (e) => { cX(e.clientX); cY(e.clientY) })
document.addEventListener('mouseover', (e) => {
  const view = e.target.closest('.wcard__media')
  const hover = e.target.closest('[data-hover], a, button')
  cursor.classList.toggle('is-view', !!view)
  gsap.to(cursor, dot(view ? 90 : hover ? 44 : 12))
  gsap.to(label, { opacity: view ? 1 : 0, duration: 0.3 })
})
