// Full-screen menu for the inner pages (projects, walkthroughs, about, contact).
// Turns the nav's right-hand link into a "Menu" button and builds the same menu as the home page.
import gsap from 'gsap'
import { studio } from './data.js'

const links = [
  ['Home', '/'],
  ['All projects', '/projects.html'],
  ['About', '/about.html'],
  ['Services', '/#services'],
  ['Walkthroughs', '/walkthroughs.html'],
  ['Team', '/about.html#team'],
  ['Visit', '/contact.html#visit'],
  ['Contact', '/contact.html'],
]

export function initMenu(lenis) {
  const old = document.querySelector('.nav__menu')
  if (!old) return
  const btn = document.createElement('button')
  btn.className = 'nav__menu'
  btn.setAttribute('data-hover', '')
  btn.setAttribute('aria-expanded', 'false')
  btn.textContent = 'Menu'
  old.replaceWith(btn)

  const here = location.pathname.replace(/\/index\.html$/, '/')
  const menu = document.createElement('nav')
  menu.className = 'menu'
  menu.setAttribute('aria-hidden', 'true')
  menu.innerHTML = `
    <ul class="menu__links">
      ${links.map(([label, href]) => `<li><a href="${href}" data-hover ${href === here ? 'aria-current="page"' : ''}><span>${label}</span></a></li>`).join('')}
    </ul>
    <p class="menu__foot">${studio.phone} — ${studio.phone2} — ${studio.email} — Sylhet, Bangladesh</p>`
  document.querySelector('.nav').after(menu)

  let open = false
  const tl = gsap.timeline({ paused: true })
    .set(menu, { visibility: 'visible' })
    .to(menu, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' })
    .fromTo(menu.querySelectorAll('.menu__links span'), { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, '-=0.45')
    .from(menu.querySelector('.menu__foot'), { autoAlpha: 0, y: 20, duration: 0.6 }, '-=0.6')

  const toggle = () => {
    open = !open
    btn.textContent = open ? 'Close' : 'Menu'
    btn.setAttribute('aria-expanded', open)
    menu.setAttribute('aria-hidden', !open)
    open ? (tl.timeScale(1).play(), lenis?.stop()) : (tl.timeScale(1.6).reverse(), lenis?.start())
  }
  btn.addEventListener('click', toggle)
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) toggle() })

  // A link to a section of the page we're already on: close the menu and scroll there
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a')
    if (!a) return
    const url = new URL(a.href)
    if (url.pathname !== location.pathname || !url.hash) return
    e.preventDefault()
    toggle()
    const target = document.querySelector(url.hash)
    if (target) setTimeout(() => (lenis ? lenis.scrollTo(target, { duration: 1.4 }) : target.scrollIntoView()), 500)
  })
}
