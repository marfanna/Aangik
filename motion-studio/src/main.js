import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { projects } from './data.js'

gsap.registerPlugin(ScrollTrigger)

const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = matchMedia('(pointer: fine)').matches
const pad = (n) => String(n).padStart(2, '0')

/* ------------------------------------------------------------------ */
/* Render content from data.js                                         */
/* ------------------------------------------------------------------ */
$('.work__list').innerHTML = projects.map((p, i) => `
  <a href="#work/${p.slug}" class="project" data-i="${i}">
    <div class="project__media"><img src="${p.img}" alt="${p.title}" loading="lazy" /></div>
    <div class="project__meta">
      <span class="project__num">${pad(i + 1)}</span>
      <h3>${p.title}</h3>
      <span>${p.cat} — ${p.year}</span>
    </div>
  </a>`).join('')
$('.work__count').textContent = `(${pad(projects.length)})`

$('.index__list').innerHTML = projects.map((p, i) => `
  <li class="index__row" data-i="${i}" data-hover>
    <span>${pad(i + 1)}</span><h3>${p.title}</h3><span>${p.cat}</span><span>${p.year}</span>
  </li>`).join('')

/* ------------------------------------------------------------------ */
/* Text splitting (no plugin needed)                                   */
/* ------------------------------------------------------------------ */
function splitChars(el) {
  const line = document.createElement('span')
  line.className = 'split-line'
  ;[...el.childNodes].forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      for (const ch of node.textContent.trim()) {
        const s = document.createElement('span')
        s.className = 'split-char'
        s.textContent = ch === ' ' ? ' ' : ch
        line.appendChild(s)
      }
    } else {
      node.classList.add('split-char')
      line.appendChild(node)
    }
  })
  el.textContent = ''
  el.appendChild(line)
  return $$('.split-char', line)
}

function splitWords(el) {
  el.innerHTML = el.textContent.trim().split(/\s+/)
    .map((w) => `<span class="word">${w}</span>`).join(' ')
  return $$('.word', el)
}

/* ------------------------------------------------------------------ */
/* Smooth scroll (Lenis) wired to GSAP's ticker + ScrollTrigger        */
/* ------------------------------------------------------------------ */
const lenis = reduceMotion ? null : new Lenis({ lerp: 0.09 })
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
const scrollTo = (target) => (lenis ? lenis.scrollTo(target, { duration: 1.6 }) : $(target)?.scrollIntoView())

// Anchor links scroll smoothly
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]:not(.project)')
  if (!a) return
  e.preventDefault()
  const target = a.getAttribute('href')
  if (menuOpen) toggleMenu()
  scrollTo(target === '#top' ? 0 : target)
})

/* ------------------------------------------------------------------ */
/* Live clock in the nav                                               */
/* ------------------------------------------------------------------ */
const clock = $('.nav__clock')
const tick = () => (clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
tick(); setInterval(tick, 1000)

/* ------------------------------------------------------------------ */
/* 1 + 2. Preloader → hero reveal                                      */
/* ------------------------------------------------------------------ */
const heroChars = $$('.hero__title [data-split]').flatMap(splitChars)
gsap.set(heroChars, { yPercent: 115 })
gsap.set('[data-fade]', { autoAlpha: 0, y: 24 })

document.body.classList.add('is-loading')
lenis?.stop()

const counter = { v: 0 }
const countEl = $('.preloader__count span')
const intro = gsap.timeline({ paused: true })
intro
  .to(counter, { v: 100, duration: 2, ease: 'power3.inOut', onUpdate: () => (countEl.textContent = Math.round(counter.v)) })
  .to('.preloader__bar i', { scaleX: 1, duration: 2, ease: 'power3.inOut' }, 0)
  .to('.preloader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' })
  .to(heroChars, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.025 }, '-=0.55')
  .to('[data-fade]', { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }, '-=0.9')
  .add(() => {
    $('.preloader').style.display = 'none'
    document.body.classList.remove('is-loading')
    lenis?.start()
  })

document.fonts.ready.then(() => {
  ScrollTrigger.refresh()
  reduceMotion ? intro.progress(1) : intro.play()
})

// Hero title drifts up slower than the page
gsap.to('.hero__title', {
  yPercent: -18, ease: 'none',
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
})

/* ------------------------------------------------------------------ */
/* Scroll reveals for every other [data-split] heading                 */
/* ------------------------------------------------------------------ */
$$('[data-split]').filter((el) => !el.closest('.hero')).forEach((el) => {
  const chars = splitChars(el)
  gsap.from(chars, {
    yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.03,
    scrollTrigger: { trigger: el, start: 'top 88%' },
  })
})

/* ------------------------------------------------------------------ */
/* Marquee that speeds up with scroll velocity                         */
/* ------------------------------------------------------------------ */
const marquee = gsap.to('.marquee__track', { xPercent: -50, duration: 22, ease: 'none', repeat: -1 })
lenis?.on('scroll', ({ velocity }) => {
  gsap.to(marquee, { timeScale: 1 + Math.min(Math.abs(velocity) * 0.25, 6), duration: 0.2, overwrite: true })
  gsap.to(marquee, { timeScale: 1, duration: 1, delay: 0.2 })
})

/* ------------------------------------------------------------------ */
/* 3. Work grid: clip-path reveal + image parallax                     */
/* ------------------------------------------------------------------ */
$$('.project').forEach((proj) => {
  const media = $('.project__media', proj)
  const img = $('img', media)

  gsap.fromTo(media, { clipPath: 'inset(100% 0% 0% 0%)' }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut',
    scrollTrigger: { trigger: media, start: 'top 85%' },
  })
  gsap.fromTo(img, { yPercent: -10, scale: 1.3 }, {
    yPercent: 10, scale: 1.12, ease: 'none',
    scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true },
  })
  gsap.from($$('.project__meta > *', proj), {
    y: 30, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.08,
    scrollTrigger: { trigger: proj, start: 'bottom 95%' },
  })

  proj.addEventListener('click', (e) => {
    e.preventDefault()
    openDetail(+proj.dataset.i, media)
  })
})

/* ------------------------------------------------------------------ */
/* 4. Index list + image preview that trails the cursor                */
/* ------------------------------------------------------------------ */
const preview = $('.preview')
const previewImg = $('img', preview)
const pX = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3' })
const pY = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3' })
const pR = gsap.quickTo(preview, 'rotation', { duration: 0.8, ease: 'power3' })
let lastX = 0

gsap.from('.index__row', {
  y: 40, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.07,
  scrollTrigger: { trigger: '.index__list', start: 'top 85%' },
})

$$('.index__row').forEach((row) => {
  row.addEventListener('mouseenter', () => {
    previewImg.src = projects[+row.dataset.i].img
    gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' })
  })
  row.addEventListener('click', () => openDetail(+row.dataset.i, finePointer ? preview : row))
})
$('.index__list').addEventListener('mouseleave', () => {
  gsap.to(preview, { autoAlpha: 0, scale: 0.6, duration: 0.4, ease: 'power3.in' })
})

/* ------------------------------------------------------------------ */
/* 5. About: words light up as you scroll                              */
/* ------------------------------------------------------------------ */
const words = splitWords($('[data-words]'))
gsap.fromTo(words, { opacity: 0.12 }, {
  opacity: 1, ease: 'none', stagger: 0.05,
  scrollTrigger: { trigger: '.about__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
})

/* ------------------------------------------------------------------ */
/* Custom cursor                                                       */
/* ------------------------------------------------------------------ */
const cursor = $('.cursor')
const label = $('.cursor__label')
const cX = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3' })
const cY = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3' })
const size = (s) => ({ width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })

window.addEventListener('mousemove', (e) => {
  cX(e.clientX); cY(e.clientY)
  pX(e.clientX); pY(e.clientY)
  pR(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6))
  lastX = e.clientX
})

document.addEventListener('mouseover', (e) => {
  const view = e.target.closest('.project')
  const hover = e.target.closest('[data-hover], a, button')
  cursor.classList.toggle('is-view', !!view)
  gsap.to(cursor, size(view ? 90 : hover ? 44 : 12))
  gsap.to(label, { opacity: view ? 1 : 0, duration: 0.3 })
})

/* ------------------------------------------------------------------ */
/* Full-screen menu                                                    */
/* ------------------------------------------------------------------ */
let menuOpen = false
const menuBtn = $('.nav__menu')
const menuTl = gsap.timeline({ paused: true })
  .set('.menu', { visibility: 'visible' })
  .to('.menu', { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' })
  .from('.menu__links span', { yPercent: 115, duration: 0.9, ease: 'expo.out', stagger: 0.07 }, '-=0.45')
  .from('.menu__foot', { autoAlpha: 0, y: 20, duration: 0.6 }, '-=0.6')

function toggleMenu() {
  menuOpen = !menuOpen
  menuBtn.textContent = menuOpen ? 'Close' : 'Menu'
  menuBtn.setAttribute('aria-expanded', menuOpen)
  $('.menu').setAttribute('aria-hidden', !menuOpen)
  menuOpen ? (menuTl.timeScale(1).play(), lenis?.stop()) : (menuTl.timeScale(1.6).reverse(), lenis?.start())
}
menuBtn.addEventListener('click', toggleMenu)

/* ------------------------------------------------------------------ */
/* 6. Project detail with FLIP-style image expansion                   */
/* ------------------------------------------------------------------ */
const detail = $('.detail')
let current = -1

function fillDetail(i) {
  const p = projects[i]
  $('.detail__media img', detail).src = p.img
  $('.detail__num', detail).textContent = pad(i + 1)
  $('.detail__cat', detail).textContent = `${p.cat} — ${p.year}`
  $('.detail__title', detail).textContent = p.title
  $('.detail__text', detail).textContent = p.text
  detail.scrollTop = 0
  current = i
}

function revealDetailText() {
  const chars = splitChars($('.detail__title', detail))
  return gsap.timeline()
    .from(chars, { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.03 })
    .from('.detail__meta, .detail__text, .detail__next, .detail__close', { y: 30, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, '-=0.8')
}

function openDetail(i, sourceEl) {
  if (current !== -1) return
  const r = sourceEl.getBoundingClientRect()
  fillDetail(i)
  lenis?.stop()
  history.pushState({ detail: i }, '', `#work/${projects[i].slug}`)
  detail.setAttribute('aria-hidden', 'false')

  // A clone of the image flies from its spot in the grid to the detail header
  const clone = new Image()
  clone.src = projects[i].img
  clone.className = 'flip-clone'
  Object.assign(clone.style, { top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px` })
  document.body.appendChild(clone)

  gsap.timeline()
    .to(clone, { top: 0, left: 0, width: innerWidth, height: innerHeight * 0.78, duration: 1.15, ease: 'expo.inOut' })
    .fromTo(detail, { autoAlpha: 0, clipPath: 'inset(0 0 0 0)' }, { autoAlpha: 1, duration: 0.5 }, 0.55)
    .add(() => clone.remove())
    .add(revealDetailText(), '-=0.3')
}

function closeDetail() {
  if (current === -1) return
  gsap.to(detail, {
    clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut',
    onComplete: () => {
      gsap.set(detail, { autoAlpha: 0, clipPath: 'inset(0 0 0 0)' })
      detail.setAttribute('aria-hidden', 'true')
      current = -1
      lenis?.start()
    },
  })
}

function nextProject() {
  const n = (current + 1) % projects.length
  history.replaceState({ detail: n }, '', `#work/${projects[n].slug}`)
  gsap.timeline()
    .to(detail, { autoAlpha: 0, duration: 0.45, ease: 'power2.in' })
    .add(() => fillDetail(n))
    .to(detail, { autoAlpha: 1, duration: 0.45 })
    .fromTo('.detail__media img', { scale: 1.2 }, { scale: 1, duration: 1.4, ease: 'expo.out' }, '<')
    .add(revealDetailText(), '<')
}

$('.detail__close').addEventListener('click', () => history.back())
$('.detail__next').addEventListener('click', nextProject)
window.addEventListener('popstate', closeDetail)
window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return
  if (current !== -1) history.back()
  else if (menuOpen) toggleMenu()
})
