import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { projects, studio, team, office, imgPath, imgSrcset } from './data.js'
import { walkthroughs } from './walkthroughs.js'
import { parseVideo, videoUrl, walkCardHTML } from './video.js'
import { sizes } from './imageSizes.js'
import { palettes } from './palettes.js'

// Long-form project stories: one Markdown file per project in src/content/<slug>.md
const storyFiles = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true })
function parseStory(md) {
  const chapters = []
  let cur = null
  let buf = []
  const flush = () => { if (cur && buf.length) { cur.paras.push(buf.join(' ')); buf = [] } }
  md.split(/\r?\n/).forEach((line) => {
    const t = line.trim()
    if (t.startsWith('## ')) { flush(); cur = { title: t.slice(3), imgs: [], paras: [] }; chapters.push(cur) }
    else if (!cur) return
    else if (/^!\[[\d\s]+\]$/.test(t)) cur.imgs.push(...t.slice(2, -1).trim().split(/\s+/))
    else if (!t) flush()
    else buf.push(t)
  })
  flush()
  return chapters
}
const stories = Object.fromEntries(Object.entries(storyFiles).map(([path, md]) => [path.split('/').pop().replace('.md', ''), parseStory(md)]))

// 3D walkthrough player: shows a poster first, loads the real video only on click
const videoHTML = (v, poster, title) => `
  <div class="vplayer" data-video="${encodeURIComponent(videoUrl(v))}">
    <img src="${poster}" alt="" loading="lazy" />
    <button class="vplayer__play" aria-label="Play the ${title} walkthrough"><span>▶</span> Play walkthrough</button>
  </div>`
function playVideo(el) {
  const v = parseVideo(decodeURIComponent(el.dataset.video))
  if (!v) return
  el.innerHTML = v.embed
  el.classList.add('is-playing')
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('.vplayer:not(.is-playing)')
  if (el) playVideo(el)
})

gsap.registerPlugin(ScrollTrigger)
// Phones: don't recalculate every time the address bar shows/hides (stops scroll jumps)
ScrollTrigger.config({ ignoreMobileResize: true })

const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = matchMedia('(pointer: fine)').matches
const pad = (n) => String(n).padStart(2, '0')
const size = (p, n) => sizes[p.slug]?.[n] || [1600, 1000]
const isPortrait = (p, n) => { const [w, h] = size(p, n); return h > w }
const waLink = `https://wa.me/${studio.whatsappRaw}`

/* ------------------------------------------------------------------ */
/* Contact details                                                     */
/* ------------------------------------------------------------------ */
$$('[data-tel]').forEach((a) => { a.href = `tel:+${studio.phoneRaw}`; a.textContent = studio.phone })
$$('[data-tel2]').forEach((a) => { a.href = `tel:+${studio.phone2Raw}`; a.textContent = studio.phone2 })
$$('[data-mail]').forEach((a) => { a.href = `mailto:${studio.email}`; a.textContent = studio.email })
$$('[data-wa]').forEach((a) => { a.href = waLink })
$$('[data-address]').forEach((el) => { el.textContent = studio.address })
$$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear() })
$$('[data-contact-line]').forEach((el) => { el.textContent = `${studio.phone} — ${studio.phone2} — ${studio.email} — Sylhet, Bangladesh` })

/* ------------------------------------------------------------------ */
/* Render work grid + index                                            */
/* ------------------------------------------------------------------ */
// Home shows only the first HOME_WORK projects (order in data.js); the rest live on /projects.html
const HOME_WORK = 4
const HOME_INDEX = 10
$('.work__list').innerHTML = projects.slice(0, HOME_WORK).map((p, i) => {
  const [w, h] = size(p, p.cover)
  return `
  <a href="#work/${p.slug}" class="project ${h > w ? 'project--portrait' : ''}" data-i="${i}">
    <div class="project__media" style="aspect-ratio:${w}/${h}"><img src="${imgPath(p, p.cover)}" srcset="${imgSrcset(p, p.cover, [w, h])}" sizes="(max-width: 800px) 100vw, 60vw" alt="${p.title}" width="${w}" height="${h}" loading="lazy" /></div>
    <div class="project__meta">
      <span class="project__num">${pad(i + 1)}</span>
      <h3>${p.title}</h3>
      <span>${p.type} — ${p.location}</span>
    </div>
  </a>`
}).join('')
$('.work__count').textContent = `(${pad(projects.length)})`
$$('.work__all, .index__all').forEach((a) => { a.textContent = `See all ${projects.length} projects →` })

$('.index__list').innerHTML = projects.slice(0, HOME_INDEX).map((p, i) => `
  <li class="index__row" data-i="${i}" data-hover>
    <span>${pad(i + 1)}</span><h3>${p.title}</h3><span>${p.location}</span><span>${p.year ?? '—'}</span>
  </li>`).join('')

/* ------------------------------------------------------------------ */
/* Team + office map                                                   */
/* ------------------------------------------------------------------ */
// Initials skip titles like "Ar." / "Engr." / "Md."
const initials = (name) => name.replace(/\b(Ar|Engr|Md|Dr|Mr|Ms|Mrs)\.\s*/gi, '').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
$('.team__grid').innerHTML = team.map((g) => `
  <div class="team__group">
    <h3 class="team__group-title">${g.group}</h3>
    <div class="team__members">
      ${g.members.map((m) => `
        <article class="member">
          <div class="member__photo">
            ${m.photo ? `<img src="${m.photo}" alt="${m.name}" loading="lazy" />` : `<span class="member__initials" aria-hidden="true">${initials(m.name)}</span>`}
          </div>
          <h4 class="member__name">${m.name}</h4>
          ${m.role ? `<p class="member__role">${m.role}${m.creds ? `,<br>${m.creds}` : ''}</p>` : ''}
          ${m.phone ? `<a class="member__phone" href="tel:${m.phone.replace(/[^+\d]/g, '')}" data-hover>${m.phone}</a>` : ''}
        </article>`).join('')}
    </div>
  </div>`).join('')

const mapQ = encodeURIComponent(office.mapQuery)
$('.visit__map iframe').src = `https://maps.google.com/maps?q=${mapQ}&z=17&output=embed`
$$('[data-maplink]').forEach((a) => { a.href = office.mapLink || `https://www.google.com/maps/search/?api=1&query=${mapQ}` })

// Home preview of the walkthroughs page: newest 3 videos + "see all"
if (walkthroughs.length) {
  $('.walks').hidden = false
  $('.walks__grid').innerHTML = walkthroughs.slice(0, 3).map(walkCardHTML).join('')
  $('.walks__all').textContent = `See all ${walkthroughs.length} walkthrough${walkthroughs.length > 1 ? 's' : ''} →`
}
// Pause smooth scrolling while a video is open full screen
window.addEventListener('vmodal', (e) => (e.detail ? lenis?.stop() : lenis?.start()))

/* ------------------------------------------------------------------ */
/* Text splitting                                                      */
/* ------------------------------------------------------------------ */
function splitChars(el) {
  const line = document.createElement('span')
  line.className = 'split-line'
  ;[...el.childNodes].forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      // Each word is its own mask so long titles wrap between words, never inside one
      node.textContent.trim().split(/\s+/).filter(Boolean).forEach((word, wi) => {
        if (wi > 0 || line.childNodes.length) line.appendChild(document.createTextNode(' '))
        const w = document.createElement('span')
        w.className = 'split-word'
        for (const ch of word) {
          const s = document.createElement('span')
          s.className = 'split-char'
          s.textContent = ch
          w.appendChild(s)
        }
        line.appendChild(w)
      })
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
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="word">${w}</span>`).join(' ')
  return $$('.word', el)
}

/* ------------------------------------------------------------------ */
/* Smooth scroll                                                       */
/* ------------------------------------------------------------------ */
const lenis = reduceMotion ? null : new Lenis({ lerp: 0.09 })
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
const scrollTo = (target) => (lenis ? lenis.scrollTo(target, { duration: 1.6 }) : (target === 0 ? window.scrollTo(0, 0) : $(target)?.scrollIntoView()))

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]:not(.project)')
  if (!a) return
  e.preventDefault()
  const target = a.getAttribute('href')
  if (menuOpen) toggleMenu()
  scrollTo(target === '#top' ? 0 : target)
})

/* ------------------------------------------------------------------ */
/* Sylhet clock                                                        */
/* ------------------------------------------------------------------ */
const clock = $('.nav__clock')
const tick = () => (clock.textContent = `Sylhet ${new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit' })}`)
tick(); setInterval(tick, 1000)

/* ------------------------------------------------------------------ */
/* Preloader → hero                                                    */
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
  .from('.preloader__name', { autoAlpha: 0, y: 20, duration: 0.6 })
  .to(counter, { v: 100, duration: 2, ease: 'power3.inOut', onUpdate: () => (countEl.textContent = Math.round(counter.v)) }, 0)
  .to('.preloader__bar i', { scaleX: 1, duration: 2, ease: 'power3.inOut' }, 0)
  .to('.preloader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' })
  .to(heroChars, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.02, clearProps: 'transform' }, '-=0.55')
  .fromTo('.hero__media', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' }, '<0.2')
  .from('.hero__media img', { scale: 1.3, duration: 1.8, ease: 'expo.out' }, '<')
  .to('[data-fade]', { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }, '-=0.9')
  .add(() => {
    $('.preloader').style.display = 'none'
    document.body.classList.remove('is-loading')
    lenis?.start()
    openFromHash()
  })

document.fonts.ready.then(() => {
  ScrollTrigger.refresh()
  reduceMotion ? intro.progress(1) : intro.play()
})

gsap.to('.hero__media img', {
  yPercent: 12, ease: 'none',
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
})
gsap.to('.hero__title', {
  yPercent: -18, ease: 'none',
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
})

/* ------------------------------------------------------------------ */
/* Page reveals                                                        */
/* ------------------------------------------------------------------ */
$$('[data-split]').filter((el) => !el.closest('.hero')).forEach((el) => {
  gsap.from(splitChars(el), {
    yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.03,
    scrollTrigger: { trigger: el, start: 'top 88%' },
  })
})

const marquee = gsap.to('.marquee__track', { xPercent: -50, duration: 26, ease: 'none', repeat: -1 })
lenis?.on('scroll', ({ velocity }) => {
  gsap.to(marquee, { timeScale: 1 + Math.min(Math.abs(velocity) * 0.25, 6), duration: 0.2, overwrite: true })
  gsap.to(marquee, { timeScale: 1, duration: 1, delay: 0.2 })
})

$$('.project').forEach((proj) => {
  const media = $('.project__media', proj)
  const img = $('img', media)
  gsap.fromTo(media, { clipPath: 'inset(100% 0% 0% 0%)' }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut',
    scrollTrigger: { trigger: media, start: 'top 85%' },
  })
  gsap.fromTo(img, { yPercent: -8, scale: 1.25 }, {
    yPercent: 8, scale: 1.1, ease: 'none',
    scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true },
  })
  gsap.from($$('.project__meta > *', proj), {
    y: 30, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.08,
    scrollTrigger: { trigger: proj, start: 'bottom 95%' },
  })
  proj.addEventListener('click', (e) => { e.preventDefault(); openDetail(+proj.dataset.i, media) })
})

gsap.from('.member', {
  y: 60, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.12,
  scrollTrigger: { trigger: '.team__grid', start: 'top 85%' },
})
gsap.fromTo('.visit__map', { clipPath: 'inset(0% 0% 100% 0%)' }, {
  clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut',
  scrollTrigger: { trigger: '.visit__grid', start: 'top 80%' },
})
gsap.from('.visit__info > *', {
  y: 24, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06,
  scrollTrigger: { trigger: '.visit__grid', start: 'top 80%' },
})

gsap.from('.service', {
  y: 50, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.1,
  scrollTrigger: { trigger: '.services__list', start: 'top 85%' },
})

/* ------------------------------------------------------------------ */
/* Index + trailing preview                                            */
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
// The preview shows only while the pointer is really over an index row.
// Checked on every mouse move AND scroll, so it can never get stuck on screen.
let previewRow = -1
let pointer = { x: -1, y: -1 }
function hidePreview() {
  if (previewRow === -1) return
  previewRow = -1
  gsap.to(preview, { autoAlpha: 0, scale: 0.6, duration: 0.35, ease: 'power3.in', overwrite: 'auto' })
}
function syncPreview() {
  if (!finePointer || current !== -1 || pointer.x < 0) return hidePreview()
  const row = document.elementFromPoint(pointer.x, pointer.y)?.closest('.index__row')
  if (!row) return hidePreview()
  const i = +row.dataset.i
  if (i === previewRow) return
  previewRow = i
  previewImg.src = imgPath(projects[i], projects[i].cover)
  gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
}
lenis ? lenis.on('scroll', syncPreview) : window.addEventListener('scroll', syncPreview, { passive: true })
document.addEventListener('mouseleave', hidePreview)

$$('.index__row').forEach((row) => {
  row.addEventListener('click', () => {
    openDetail(+row.dataset.i, finePointer && previewRow !== -1 ? preview : row)
    gsap.set(preview, { autoAlpha: 0, scale: 0.6 })
    previewRow = -1
  })
})

const words = splitWords($('[data-words]'))
gsap.fromTo(words, { opacity: 0.12 }, {
  opacity: 1, ease: 'none', stagger: 0.05,
  scrollTrigger: { trigger: '.about__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
})

/* ------------------------------------------------------------------ */
/* Cursor                                                              */
/* ------------------------------------------------------------------ */
const cursor = $('.cursor')
const label = $('.cursor__label')
const cX = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3' })
const cY = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3' })
const dot = (s) => ({ width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })

window.addEventListener('mousemove', (e) => {
  cX(e.clientX); cY(e.clientY)
  // Preview sits in the empty band between the location and year columns
  // (never over a title); it only follows the pointer vertically.
  pX(innerWidth * 0.76)
  pY(gsap.utils.clamp(190, innerHeight - 190, e.clientY))
  pR(gsap.utils.clamp(-4, 4, (e.clientX - lastX) * 0.3))
  lastX = e.clientX
  pointer = { x: e.clientX, y: e.clientY }
  syncPreview()
})
document.addEventListener('mouseover', (e) => {
  const view = e.target.closest('.project, .d-fig, .d-chapter__img, .d-next, .vplayer:not(.is-playing)')
  const hover = e.target.closest('[data-hover], a, button')
  const text = e.target.closest('.d-fig, .d-chapter__img') ? 'Zoom' : e.target.closest('.d-next') ? 'Next' : e.target.closest('.vplayer') ? 'Play' : 'View'
  label.textContent = text
  cursor.classList.toggle('is-view', !!view)
  gsap.to(cursor, dot(view ? 90 : hover ? 44 : 12))
  gsap.to(label, { opacity: view ? 1 : 0, duration: 0.3 })
})

/* ------------------------------------------------------------------ */
/* Menu                                                                */
/* ------------------------------------------------------------------ */
let menuOpen = false
const menuBtn = $('.nav__menu')
const menuTl = gsap.timeline({ paused: true })
  .set('.menu', { visibility: 'visible' })
  .to('.menu', { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' })
  .fromTo('.menu__links span', { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, '-=0.45')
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
/* Project detail page                                                 */
/* ------------------------------------------------------------------ */
const detail = $('.detail')
const inner = $('.detail__inner')
let current = -1
let detailCtx = null

const fmtNum = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })

function detailHTML(i) {
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]
  const [cw, ch] = size(p, p.cover)
  return `
    <header class="d-hero">
      <div class="d-hero__media"><img src="${imgPath(p, p.cover)}" srcset="${imgSrcset(p, p.cover, [cw, ch])}" sizes="100vw" alt="${p.title}" width="${cw}" height="${ch}" /></div>
      <div class="d-hero__caption">
        <span class="d-kicker">(${pad(i + 1)}) ${p.type} — ${p.location}</span>
        <h2 class="d-title">${p.title}</h2>
      </div>
    </header>

    <section class="d-intro">
      <p class="d-summary">${p.summary}</p>
      <dl class="d-facts">
        ${[...p.facts, ...p.moreFacts].map(([k, v]) => `<div class="d-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
      </dl>
    </section>

    ${p.stats.length ? `
    <section class="d-stats">
      ${p.stats.map((s) => `
        <div class="d-stat">
          <span class="d-stat__num" data-n="${s.n}" data-d="${s.decimals || 0}" data-prefix="${s.prefix || ''}">${s.prefix || ''}${fmtNum(s.n, s.decimals || 0)}</span>
          <span class="d-stat__label">${s.label}</span>
        </div>`).join('')}
    </section>` : ''}

    <section class="d-concept">
      <span class="d-label">(Concept)</span>
      <div class="d-concept__text">${p.concept.map((c) => `<p>${c}</p>`).join('')}</div>
    </section>

    ${p.video ? `
    <section class="d-video">
      <span class="d-label">(3D walkthrough)</span>
      ${videoHTML(p.video, p.video.poster || imgPath(p, p.cover), p.title)}
    </section>` : ''}

    ${p.highlights.length ? `
    <section class="d-highlights">
      <span class="d-label">(Design highlights)</span>
      <ol class="d-highlights__list">
        ${p.highlights.map((h, k) => `<li><span class="d-highlights__num">${pad(k + 1)}</span><p>${h}</p></li>`).join('')}
      </ol>
    </section>` : ''}

    ${stories[p.slug]?.length ? `
    <section class="d-story">
      <span class="d-label">(The story)</span>
      ${stories[p.slug].map((c, k) => `
        <div class="d-chapter ${k % 2 ? 'd-chapter--flip' : ''}">
          <div class="d-chapter__media">
            ${c.imgs.filter((n) => sizes[p.slug]?.[n]).map((n) => {
              const [w, h] = size(p, n)
              return `<figure class="d-chapter__img" data-n="${n}"><img src="${imgPath(p, n)}" srcset="${imgSrcset(p, n, [w, h])}" sizes="(max-width: 800px) 100vw, 55vw" alt="${p.captions[n] || p.title}" width="${w}" height="${h}" loading="lazy" /></figure>`
            }).join('')}
          </div>
          <div class="d-chapter__text">
            <span class="d-chapter__num">${pad(k + 1)} / ${pad(stories[p.slug].length)}</span>
            <h3>${c.title}</h3>
            ${c.paras.map((t) => `<p>${t}</p>`).join('')}
          </div>
        </div>`).join('')}
    </section>` : ''}

    ${p.program.length ? `
    <section class="d-program">
      <span class="d-label">(Layout)</span>
      <div class="d-program__cols">
        ${p.program.map((g) => `
          <div class="d-program__col">
            <h4>${g.title}</h4>
            <ul>${g.items.map((it) => `<li>${it}</li>`).join('')}</ul>
          </div>`).join('')}
      </div>
    </section>` : ''}

    ${p.materials.length || palettes[p.slug] ? `
    <section class="d-materials">
      <span class="d-label">(Materials &amp; palette)</span>
      <div>
        <ul class="d-chips">${p.materials.map((m) => `<li>${m}</li>`).join('')}</ul>
        ${palettes[p.slug] ? `<div class="d-palette">${palettes[p.slug].map((c) => `<span class="d-swatch" style="--c:${c}"><i></i><em>${c.toUpperCase()}</em></span>`).join('')}</div>` : ''}
      </div>
    </section>` : ''}

    <section class="d-gallery">
      <span class="d-label">(Gallery — ${pad(p.gallery.length)} images)</span>
      <div class="d-gallery__grid">
        ${p.gallery.map((n, k) => {
          const [w, h] = size(p, n)
          // Tall photos sit two per row; an odd one out is centred so no half-row is left empty
          const portraits = p.gallery.filter((g) => isPortrait(p, g))
          const solo = h > w && portraits.length % 2 === 1 && n === portraits[portraits.length - 1]
          return `<figure class="d-fig ${h > w ? 'd-fig--portrait' : ''} ${solo ? 'd-fig--solo' : ''}" data-k="${k}">
            <div class="d-fig__inner"><img src="${imgPath(p, n)}" srcset="${imgSrcset(p, n, [w, h])}" sizes="(max-width: 800px) 100vw, ${h > w ? 50 : 100}vw" alt="${p.captions[n] || `${p.title} — image ${k + 1}`}" width="${w}" height="${h}" loading="lazy" /></div>
            <figcaption><span>${pad(k + 1)} / ${pad(p.gallery.length)}</span>${p.captions[n] ? ` ${p.captions[n]}` : ''}</figcaption>
          </figure>`
        }).join('')}
      </div>
    </section>

    ${p.plans.length ? `
    <section class="d-plans">
      <span class="d-label">(Drawings)</span>
      <div class="d-plans__grid">${p.plans.map((src) => `<img src="${src}" alt="${p.title} drawing" loading="lazy" />`).join('')}</div>
    </section>` : ''}

    ${p.testimonial ? `
    <section class="d-quote">
      <blockquote>“${p.testimonial.quote}”</blockquote>
      <cite>— ${p.testimonial.by}</cite>
    </section>` : ''}

    <section class="d-credits">
      <span class="d-label">(Credits)</span>
      <dl>
        ${p.credits.map(([k, v]) => `<div class="d-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
      </dl>
      <a class="d-cta" href="${waLink}" target="_blank" rel="noopener" data-hover>Planning something similar? Talk to us →</a>
    </section>

    <button class="d-next" data-hover>
      <span class="d-next__label">Next project</span>
      <span class="d-next__title">${next.title}</span>
      <span class="d-next__media"><img src="${imgPath(next, next.cover)}" srcset="${imgSrcset(next, next.cover, size(next, next.cover))}" sizes="100vw" alt="" loading="lazy" /></span>
    </button>`
}

function animateDetail() {
  detailCtx?.revert()
  detailCtx = gsap.context(() => {
    const st = (trigger, extra = {}) => ({ trigger, scroller: detail, start: 'top 85%', ...extra })

    gsap.from(splitChars($('.d-title', inner)), { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.03 })
    gsap.from('.d-kicker, .detail__close', { autoAlpha: 0, y: 20, duration: 0.8, delay: 0.3 })
    gsap.to('.d-hero__media img', { yPercent: 18, ease: 'none', scrollTrigger: st('.d-hero', { start: 'top top', end: 'bottom top', scrub: true }) })

    gsap.from('.d-summary', { y: 40, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: st('.d-intro') })
    gsap.from('.d-intro .d-row', { y: 24, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, scrollTrigger: st('.d-facts') })

    $$('.d-stat__num', inner).forEach((el) => {
      const n = +el.dataset.n, d = +el.dataset.d, pre = el.dataset.prefix
      const o = { v: 0 }
      gsap.to(o, {
        v: n, duration: 2, ease: 'power3.out',
        onUpdate: () => (el.textContent = pre + fmtNum(o.v, d)),
        scrollTrigger: st(el, { start: 'top 90%' }),
      })
    })

    gsap.from('.d-concept__text p, .d-program__col', { y: 40, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.12, scrollTrigger: st('.d-concept') })
    if ($('.d-program', inner)) gsap.from('.d-program li', { x: -20, autoAlpha: 0, duration: 0.7, stagger: 0.05, scrollTrigger: st('.d-program') })

    $$('.d-fig', inner).forEach((fig) => {
      gsap.fromTo(fig, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: st(fig, { start: 'top 90%' }) })
      gsap.fromTo($('img', fig), { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: st(fig, { start: 'top bottom', end: 'bottom top', scrub: true }) })
    })

    if ($('.d-highlights', inner)) gsap.from('.d-highlights li', { y: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: st('.d-highlights') })
    if ($('.d-materials', inner)) {
      gsap.from('.d-chips li', { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.05, scrollTrigger: st('.d-materials') })
      gsap.from('.d-swatch i', { scaleY: 0, transformOrigin: 'bottom', duration: 0.9, ease: 'expo.out', stagger: 0.06, scrollTrigger: st('.d-palette') })
    }
    $$('.d-chapter', inner).forEach((ch) => {
      $$('.d-chapter__img', ch).forEach((f) => {
        gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: st(f, { start: 'top 88%' }) })
        gsap.fromTo($('img', f), { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: st(f, { start: 'top bottom', end: 'bottom top', scrub: true }) })
      })
      gsap.from($$('.d-chapter__text > *', ch), { y: 40, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.1, scrollTrigger: st(ch, { start: 'top 75%' }) })
    })
    if ($('.d-video', inner)) gsap.fromTo('.d-video .vplayer', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: st('.d-video') })
    if ($('.d-quote', inner)) gsap.from('.d-quote > *', { y: 40, autoAlpha: 0, duration: 1, stagger: 0.15, scrollTrigger: st('.d-quote') })
    gsap.from('.d-credits .d-row, .d-cta', { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.08, scrollTrigger: st('.d-credits') })
  }, inner)

  $$('.d-fig', inner).forEach((fig) => fig.addEventListener('click', () => openLightbox(+fig.dataset.k)))
  $$('.d-chapter__img', inner).forEach((f) => f.addEventListener('click', () => openLightbox(projects[current].gallery.indexOf(f.dataset.n))))
  $('.d-next', inner).addEventListener('click', nextProject)
}

function openDetail(i, sourceEl) {
  if (current !== -1) return
  current = i
  const p = projects[i]
  const r = sourceEl.getBoundingClientRect()
  inner.innerHTML = detailHTML(i)
  detail.scrollTop = 0
  lenis?.stop()
  history.pushState({ detail: i }, '', `#work/${p.slug}`)
  detail.setAttribute('aria-hidden', 'false')

  const clone = new Image()
  clone.src = imgPath(p, p.cover)
  clone.className = 'flip-clone'
  Object.assign(clone.style, { top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px` })
  document.body.appendChild(clone)

  gsap.timeline()
    .to(clone, { top: 0, left: 0, width: innerWidth, height: innerHeight, duration: 1.15, ease: 'expo.inOut' })
    .fromTo(detail, { autoAlpha: 0, clipPath: 'inset(0 0 0 0)' }, { autoAlpha: 1, duration: 0.5 }, 0.55)
    .add(() => { clone.remove(); animateDetail() })
}

function closeDetail() {
  if (current === -1) return
  closeLightbox()
  gsap.to(detail, {
    clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut',
    onComplete: () => {
      detailCtx?.revert(); detailCtx = null
      gsap.set(detail, { autoAlpha: 0, clipPath: 'inset(0 0 0 0)' })
      detail.setAttribute('aria-hidden', 'true')
      inner.innerHTML = ''
      current = -1
      lenis?.start()
    },
  })
}

function nextProject() {
  const n = (current + 1) % projects.length
  history.replaceState({ detail: n }, '', `#work/${projects[n].slug}`)
  gsap.timeline()
    .to(inner, { autoAlpha: 0, y: -40, duration: 0.5, ease: 'power2.in' })
    .add(() => {
      detailCtx?.revert()
      inner.innerHTML = detailHTML(n)
      detail.scrollTop = 0
      current = n
    })
    .fromTo(inner, { autoAlpha: 0, y: 0 }, { autoAlpha: 1, duration: 0.5 })
    .fromTo('.d-hero__media img', { scale: 1.2 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, '<')
    .add(animateDetail, '<')
}

function openFromHash() {
  const m = location.hash.match(/^#work\/(.+)$/)
  if (!m) return
  const i = projects.findIndex((p) => p.slug === m[1])
  if (i === -1) return
  history.replaceState(null, '', location.pathname)
  // Projects not shown on the home page grow from the centre of the screen
  openDetail(i, $(`.project[data-i="${i}"] .project__media`) || $('.detail__center'))
}

window.addEventListener('hashchange', () => { if (current === -1) openFromHash() })
$('.detail__close').addEventListener('click', () => history.back())
window.addEventListener('popstate', closeDetail)

/* ------------------------------------------------------------------ */
/* Lightbox                                                            */
/* ------------------------------------------------------------------ */
const lb = $('.lightbox')
const lbImg = $('.lightbox__img')
let lbIndex = -1

function showLightbox(k, dir = 0) {
  const p = projects[current]
  lbIndex = (k + p.gallery.length) % p.gallery.length
  gsap.timeline()
    .to(lbImg, { autoAlpha: 0, x: -40 * dir, duration: dir ? 0.2 : 0 })
    .add(() => {
      lbImg.src = imgPath(p, p.gallery[lbIndex])
      lbImg.alt = `${p.title} — image ${lbIndex + 1}`
      const cap = p.captions[p.gallery[lbIndex]]
      $('.lightbox__count').textContent = `${pad(lbIndex + 1)} / ${pad(p.gallery.length)}${cap ? ` — ${cap}` : ''}`
    })
    .fromTo(lbImg, { autoAlpha: 0, x: 40 * dir, scale: dir ? 1 : 0.94 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.5, ease: 'power3.out' })
}
function openLightbox(k) {
  lb.setAttribute('aria-hidden', 'false')
  gsap.to(lb, { autoAlpha: 1, duration: 0.4 })
  showLightbox(k)
}
function closeLightbox() {
  if (lbIndex === -1) return
  lbIndex = -1
  lb.setAttribute('aria-hidden', 'true')
  gsap.to(lb, { autoAlpha: 0, duration: 0.3 })
}
$('.lightbox__prev').addEventListener('click', () => showLightbox(lbIndex - 1, -1))
$('.lightbox__next').addEventListener('click', () => showLightbox(lbIndex + 1, 1))
$('.lightbox__close').addEventListener('click', closeLightbox)
lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox() })

// Swipe left/right on phones
let touchX = null
lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX }, { passive: true })
lb.addEventListener('touchend', (e) => {
  if (touchX === null) return
  const dx = e.changedTouches[0].clientX - touchX
  touchX = null
  if (Math.abs(dx) > 50) dx < 0 ? showLightbox(lbIndex + 1, 1) : showLightbox(lbIndex - 1, -1)
})

window.addEventListener('keydown', (e) => {
  if (lbIndex !== -1) {
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowRight') showLightbox(lbIndex + 1, 1)
    if (e.key === 'ArrowLeft') showLightbox(lbIndex - 1, -1)
    return
  }
  if (e.key !== 'Escape') return
  if (current !== -1) history.back()
  else if (menuOpen) toggleMenu()
})
