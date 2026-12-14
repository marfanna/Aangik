// Script for about.html — content comes from `about` and `team` in data.js.
import { $, $$, pad, gsap, splitWords, heroIntro, splitHeads, footerCta, revealUp } from './page.js'
import { about, team } from './data.js'

/* ---------- render ---------- */
if (about.founded) {
  $('.ab-since').textContent = `— since ${about.founded}`
  const years = new Date().getFullYear() - about.founded
  if (years > 0) about.stats.unshift({ value: `${years}+`, label: 'Years in practice' })
}
$('.ab-lead').textContent = about.lead
$('.ab-story__text').innerHTML = about.story.map((p, i) => `<p class="${i ? '' : 'ab-story__first'}" ${i ? '' : 'data-words'}>${p}</p>`).join('')
$('.ab-stats').innerHTML = about.stats.map((s) => `
  <div class="ab-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')
$('.ab-approach__grid').innerHTML = about.approach.map((a, i) => `
  <article class="ab-card"><span class="ab-card__num">${pad(i + 1)}</span><h3>${a.title}</h3><p>${a.text}</p></article>`).join('')
$('.ab-process__list').innerHTML = about.process.map((s, i) => `
  <li class="ab-step"><span class="ab-step__num">${pad(i + 1)}</span><h3>${s.title}</h3><p>${s.text}</p></li>`).join('')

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
        </article>`).join('')}
    </div>
  </div>`).join('')

/* ---------- animation ---------- */
heroIntro()
gsap.fromTo('.ab-band img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.ab-band', start: 'top bottom', end: 'bottom top', scrub: true } })
gsap.from('.ab-band', { clipPath: 'inset(12% 8% 12% 8%)', duration: 1.6, ease: 'expo.inOut', delay: 0.3 })

const words = splitWords($('[data-words]'))
gsap.fromTo(words, { opacity: 0.12 }, {
  opacity: 1, ease: 'none', stagger: 0.05,
  scrollTrigger: { trigger: '.ab-story__first', start: 'top 80%', end: 'bottom 50%', scrub: true },
})
revealUp('.ab-story__text p:not(.ab-story__first)')

$$('.ab-stat').forEach((s, i) => {
  gsap.from(s, { y: 50, autoAlpha: 0, duration: 1, delay: i * 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.ab-stats', start: 'top 85%' } })
})
splitHeads()
gsap.from('.ab-card', { y: 50, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.ab-approach__grid', start: 'top 85%' } })
$$('.ab-step').forEach((s) => {
  gsap.from(s, { y: 30, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 90%' } })
})
// Process line fills as you scroll through the steps
gsap.fromTo('.ab-process__list', { '--fill': 0 }, { '--fill': 1, ease: 'none', scrollTrigger: { trigger: '.ab-process__list', start: 'top 70%', end: 'bottom 60%', scrub: true } })
gsap.from('.member', { y: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: '.team__grid', start: 'top 85%' } })
revealUp('.ab-next__link')
footerCta()
