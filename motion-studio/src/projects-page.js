// Script for projects.html — every project as a filterable, searchable grid.
// Each card opens the full project page on the home site (/#work/<slug>).
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { initMenu } from './menu.js'
import { studio, projects, imgPath, imgSrcset } from './data.js'
import { sizes } from './imageSizes.js'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const pad = (n) => String(n).padStart(2, '0')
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

/* smooth scroll */
const lenis = reduceMotion ? null : new Lenis({ lerp: 0.09 })
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
initMenu(lenis)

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

/* render cards */
const size = (p, n) => sizes[p.slug]?.[n] || [1600, 1000]
$('.wpage-count').textContent = `${projects.length} project${projects.length > 1 ? 's' : ''} so far.`
$('.pgrid').innerHTML = projects.map((p, i) => `
  <a href="/#work/${p.slug}" class="pcard" data-cat="${p.type}" data-q="${[p.title, p.type, p.location, p.year].join(' ').toLowerCase()}">
    <div class="pcard__media"><img src="${imgPath(p, p.cover)}" srcset="${imgSrcset(p, p.cover, size(p, p.cover))}" sizes="(max-width: 800px) 100vw, 33vw" alt="${p.title}" loading="lazy" /></div>
    <div class="pcard__meta">
      <span class="pcard__num">${pad(i + 1)}</span>
      <h3>${p.title}</h3>
      <span class="pcard__year">${p.year ?? ''}</span>
      <p>${p.type} — ${p.location}</p>
    </div>
  </a>`).join('')

const cats = [...new Set(projects.map((p) => p.type).filter(Boolean))]
if (cats.length > 1) {
  $('.wfilters').innerHTML = ['All', ...cats].map((c, i) =>
    `<button class="wfilter ${i ? '' : 'is-active'}" data-cat="${i ? c : ''}" role="tab" data-hover>${c}<sup>${i ? projects.filter((p) => p.type === c).length : projects.length}</sup></button>`).join('')
}

/* filter + search */
let cat = ''
let query = ''
function applyFilter() {
  const cards = $$('.pcard')
  gsap.to(cards, {
    autoAlpha: 0, y: 20, duration: 0.2, overwrite: true,
    onComplete: () => {
      cards.forEach((c) => { c.hidden = (cat && c.dataset.cat !== cat) || (query && !c.dataset.q.includes(query)) })
      const shown = cards.filter((c) => !c.hidden)
      $('.wempty').hidden = shown.length > 0
      gsap.to(shown, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.03, overwrite: true })
      ScrollTrigger.refresh()
    },
  })
}
$('.wfilters').addEventListener('click', (e) => {
  const btn = e.target.closest('.wfilter')
  if (!btn) return
  $$('.wfilter').forEach((b) => b.classList.toggle('is-active', b === btn))
  cat = btn.dataset.cat
  applyFilter()
})
let t
$('.psearch input').addEventListener('input', (e) => {
  clearTimeout(t)
  t = setTimeout(() => { query = e.target.value.trim().toLowerCase(); applyFilter() }, 180)
})

/* animations */
gsap.timeline()
  .from(splitChars($('.wpage-hero__title')), { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.03 })
  .from('.wpage-hero__tag, .wpage-hero__intro, .wfilter, .psearch', { y: 24, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.05 }, '-=0.9')

$$('.pcard').forEach((card) => {
  gsap.fromTo($('.pcard__media', card), { clipPath: 'inset(100% 0% 0% 0%)' }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut',
    scrollTrigger: { trigger: card, start: 'top 92%' },
  })
  gsap.from($('.pcard__meta', card), { y: 20, autoAlpha: 0, duration: 0.8, delay: 0.4, scrollTrigger: { trigger: card, start: 'top 92%' } })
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
  const view = e.target.closest('.pcard')
  const hover = e.target.closest('[data-hover], a, button, input')
  cursor.classList.toggle('is-view', !!view)
  gsap.to(cursor, dot(view ? 90 : hover ? 44 : 12))
  gsap.to(label, { opacity: view ? 1 : 0, duration: 0.3 })
})
