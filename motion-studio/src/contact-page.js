// Script for contact.html — the enquiry form.
// Send on WhatsApp: opens a chat with the office, the message already written.
// Email: posts to Web3Forms when studio.web3formsKey is set, otherwise opens the
// visitor's email app with the message filled in.
import { $, $$, gsap, heroIntro, waLink } from './page.js'
import { studio, office } from './data.js'

/* map */
const mapQ = encodeURIComponent(office.mapQuery)
$('.ct-map iframe').src = `https://maps.google.com/maps?q=${mapQ}&z=16&output=embed`
$$('[data-maplink]').forEach((a) => { a.href = office.mapLink || `https://www.google.com/maps/search/?api=1&query=${mapQ}` })

const form = $('.ct-form')
const done = $('.ct-done')
const errorBox = $('.ct-error')
const hasKey = !!studio.web3formsKey
if (hasKey) {
  // With email delivery set up, email is the main action and WhatsApp the alternative
  $('.ct-send__label').textContent = 'Send enquiry'
  $('.ct-mail').textContent = 'or send on WhatsApp'
}

const fields = [
  ['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['type', 'Project'],
  ['location', 'Location'], ['size', 'Size'], ['stage', 'Stage'], ['budget', 'Budget'], ['message', 'Details'],
]
function readForm() {
  const d = Object.fromEntries(new FormData(form))
  Object.keys(d).forEach((k) => { d[k] = String(d[k]).trim() })
  return d
}
function messageText(d) {
  const lines = fields.filter(([k]) => d[k]).map(([k, label]) => `${label}: ${d[k]}`)
  return `Hello Aangik, I'd like to discuss a project.\n\n${lines.join('\n')}`
}

function validate(d) {
  $$('.ct-field.is-invalid', form).forEach((f) => f.classList.remove('is-invalid'))
  const bad = []
  if (!d.name) bad.push('name')
  if ((d.phone.match(/\d/g) || []).length < 7) bad.push('phone')
  if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) bad.push('email')
  bad.forEach((n) => form.elements[n].closest('.ct-field').classList.add('is-invalid'))
  if (bad.length) {
    errorBox.textContent = bad.includes('name') || bad.includes('phone')
      ? 'Please add your name and a phone number so we can reach you.'
      : 'That email address doesn\'t look right.'
    errorBox.hidden = false
    form.elements[bad[0]].focus()
    return false
  }
  errorBox.hidden = true
  return true
}

function showDone(text) {
  $('.ct-done__text').textContent = text
  gsap.to(form, {
    autoAlpha: 0, y: -20, duration: 0.4,
    onComplete: () => {
      form.hidden = true
      done.hidden = false
      gsap.fromTo(done, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    },
  })
}

function sendWhatsApp(d) {
  window.open(waLink(messageText(d)), '_blank', 'noopener')
  showDone('WhatsApp has opened with your message — just press send. We\'ll reply as soon as we can.')
}

async function sendEmail(d) {
  if (!hasKey) {
    location.href = `mailto:${studio.email}?subject=${encodeURIComponent(`Project enquiry — ${d.name}`)}&body=${encodeURIComponent(messageText(d))}`
    showDone('Your email app has opened with the message ready — just press send.')
    return
  }
  const btn = $('.ct-send')
  btn.disabled = true
  btn.classList.add('is-busy')
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: studio.web3formsKey,
        subject: `Website enquiry — ${d.name}${d.type ? ` (${d.type})` : ''}`,
        from_name: 'Aangik website',
        botcheck: d.botcheck,
        ...Object.fromEntries(fields.filter(([k]) => d[k]).map(([k, label]) => [label, d[k]])),
        ...(d.email ? { replyto: d.email } : {}),
      }),
    })
    const json = await res.json()
    if (!json.success) throw new Error(json.message)
    showDone('Your enquiry has reached our office. We\'ll call or message you soon.')
  } catch {
    errorBox.textContent = 'Sorry, that didn\'t send. Please try WhatsApp or call us instead.'
    errorBox.hidden = false
  } finally {
    btn.disabled = false
    btn.classList.remove('is-busy')
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault()
  const d = readForm()
  if (d.botcheck) return
  if (!validate(d)) return
  hasKey ? sendEmail(d) : sendWhatsApp(d)
})
$('.ct-form .ct-mail').addEventListener('click', () => {
  const d = readForm()
  if (d.botcheck || !validate(d)) return
  hasKey ? sendWhatsApp(d) : sendEmail(d)
})
form.addEventListener('input', (e) => e.target.closest('.ct-field')?.classList.remove('is-invalid'))
$('.ct-again').addEventListener('click', () => {
  form.reset()
  done.hidden = true
  form.hidden = false
  gsap.fromTo(form, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6 })
})

/* animation */
heroIntro()
gsap.from('.ct-form > *, .ct-info > *', { y: 30, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.04, delay: 0.5 })
