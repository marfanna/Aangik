// Shared setup for the inner pages (about, contact): contact links, clock,
// smooth scroll, text splitting, cursor and the standard hero/footer animations.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { studio } from './data.js'
import { initMenu } from './menu.js'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger }
export const $ = (s, el = document) => el.querySelector(s)
export const $$ = (s, el = document) => [...el.querySelectorAll(s)]
export const pad = (n) => String(n).padStart(2, '0')
export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
export const waLink = (text) => `https://wa.me/${studio.whatsappRaw}${text ? `?text=${encodeURIComponent(text)}` : ''}`

/* contact links + year */
$$('[data-wa]').forEach((a) => { a.href = waLink() })
$$('[data-tel]').forEach((a) => { a.href = `tel:+${studio.phoneRaw}`; a.textContent = studio.phone })
$$('[data-tel2]').forEach((a) => { a.href = `tel:+${studio.phone2Raw}`; a.textContent = studio.phone2 })
$$('[data-mail]').forEach((a) => { a.href = `mailto:${studio.email}`; a.textContent = studio.email })
$$('[data-address]').forEach((el) => { el.textContent = studio.address })
$$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear() })
$$('[data-hours]').forEach((el) => { if (studio.hours) el.textContent = studio.hours; else el.closest('[data-hours-wrap]')?.remove() })

/* social links: rendered only for the ones filled in data.js */
const socialNames = { facebook: 'Facebook', youtube: 'YouTube', instagram: 'Instagram', linkedin: 'LinkedIn' }
$$('[data-socials]').forEach((el) => {
  const links = Object.entries(studio.socials || {}).filter(([, url]) => url)
  if (!links.length) return el.closest('[data-socials-wrap]')?.remove()
  el.innerHTML = links.map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener" data-hover>${socialNames[k] || k} ↗</a>`).join('')
})

/* Sylhet clock */
const clock = $('.nav__clock')
const tick = () => (clock.textContent = `Sylhet ${new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit' })}`)
tick(); setInterval(tick, 1000)

/* smooth scroll */
export const lenis = reduceMotion ? null : new Lenis({ lerp: 0.09 })
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
initMenu(lenis)

/* split text into masked characters (per-word masks, so words never break) */
export function splitChars(el) {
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

/* split a paragraph into words for the scroll-scrubbed reveal */
export function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/)
  el.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(' ')
  return $$('.word', el)
}

/* standard animations */
export function heroIntro(extra = '') {
  return gsap.timeline()
    .from(splitChars($('.wpage-hero__title')), { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.03 })
    .from(`.wpage-hero__tag, .wpage-hero__intro${extra ? `, ${extra}` : ''}`, { y: 24, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06 }, '-=0.9')
}
export function splitHeads() {
  $$('.section-head [data-split]').forEach((h) => {
    gsap.from(splitChars(h), { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.025, scrollTrigger: { trigger: h, start: 'top 88%' } })
  })
}
export function footerCta() {
  const cta = $('.footer__cta [data-split]')
  if (cta) gsap.from(splitChars(cta), { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.03, scrollTrigger: { trigger: cta, start: 'top 90%' } })
}
export function revealUp(selector) {
  $$(selector).forEach((el) => {
    gsap.from(el, { y: 40, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
  })
}

/* cursor */
const cursor = $('.cursor')
if (cursor) {
  const cX = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3' })
  const cY = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3' })
  const dot = (s) => ({ width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })
  window.addEventListener('mousemove', (e) => { cX(e.clientX); cY(e.clientY) })
  document.addEventListener('mouseover', (e) => {
    const hover = e.target.closest('[data-hover], a, button, input, select, textarea, label')
    gsap.to(cursor, dot(hover ? 44 : 12))
  })
}
