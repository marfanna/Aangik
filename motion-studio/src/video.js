// Turns any video link (YouTube, Facebook, .mp4) into something we can embed,
// and provides a full-screen video player shared by every page.

export function parseVideo(url = '') {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/)
  if (yt) {
    const id = yt[1]
    return {
      kind: 'youtube',
      thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      embed: `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="3D walkthrough" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`,
    }
  }
  if (/facebook\.com|fb\.watch/.test(url)) {
    return {
      kind: 'facebook',
      thumb: null,
      embed: `<iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true" title="3D walkthrough" allow="autoplay; fullscreen" allowfullscreen></iframe>`,
    }
  }
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) {
    return { kind: 'file', thumb: null, embed: `<video src="${url}" controls autoplay playsinline></video>` }
  }
  return null
}

// Older project format { youtube } / { facebook } / { src } → one link
export const videoUrl = (v) => v?.url || (v?.youtube && `https://youtu.be/${v.youtube}`) || v?.facebook || v?.src || ''

let modal
export function openVideoModal(url, title = '') {
  const v = parseVideo(url)
  if (!v) return
  if (!modal) {
    modal = document.createElement('div')
    modal.className = 'vmodal'
    modal.innerHTML = `
      <div class="vmodal__frame"></div>
      <p class="vmodal__title"></p>
      <button class="vmodal__close" data-hover>Close ✕</button>`
    document.body.appendChild(modal)
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('.vmodal__close')) closeVideoModal() })
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeVideoModal() })
  }
  modal.querySelector('.vmodal__frame').innerHTML = v.embed
  modal.querySelector('.vmodal__title').textContent = title
  modal.classList.add('is-open')
  document.documentElement.classList.add('vmodal-open')
  window.dispatchEvent(new CustomEvent('vmodal', { detail: true }))
}

export function closeVideoModal() {
  if (!modal) return
  modal.classList.remove('is-open')
  document.documentElement.classList.remove('vmodal-open')
  modal.querySelector('.vmodal__frame').innerHTML = '' // stops playback
  window.dispatchEvent(new CustomEvent('vmodal', { detail: false }))
}

// Card used on the home preview and the walkthroughs page
export function walkCardHTML(w) {
  const v = parseVideo(w.url)
  const thumb = w.poster || v?.thumb
  const meta = [w.category, w.location, w.year].filter(Boolean).join(' — ')
  return `
    <article class="wcard" data-cat="${w.category || ''}">
      <button class="wcard__media" data-url="${w.url}" data-title="${w.title}" aria-label="Play ${w.title} walkthrough">
        ${thumb ? `<img src="${thumb}" alt="" loading="lazy" />` : `<span class="wcard__ph">${w.title}</span>`}
        <span class="wcard__play" aria-hidden="true">▶</span>
      </button>
      <h3>${w.title}</h3>
      ${meta ? `<p>${meta}</p>` : ''}
    </article>`
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('.wcard__media')
  if (b) openVideoModal(b.dataset.url, b.dataset.title)
})
