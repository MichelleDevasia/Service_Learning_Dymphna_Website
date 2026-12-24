const $ = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => Array.from(root.querySelectorAll(selector))
const menu = $('#menu')
const toggle = $('#toggle')
const navLinks = all('nav a')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const pause = $('.pause')
const motionOff = () => reduce.matches || document.body.classList.contains('paused')

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  menu.classList.toggle('open', open)
}
toggle.onclick = () => setMenu(!menu.classList.contains('open'))
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false)
    toggle.focus()
  }
})
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) setMenu(false)
})
matchMedia('(min-width:1100px)').addEventListener('change', () => setMenu(false))

all('[role=tablist]').forEach(list => {
  const tabs = all('[role=tab]', list)
  function select(tab) {
    tabs.forEach(item => {
      const selected = item === tab
      item.setAttribute('aria-selected', selected)
      item.tabIndex = selected ? 0 : -1
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected
    })
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => select(tab)
    tab.onkeydown = e => {
      const next = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:tabs.length-1}[e.key]
      if (next === undefined) return
      e.preventDefault()
      const target = tabs[(next + tabs.length) % tabs.length]
      select(target)
      target.focus()
    }
  })
})
const form = $('form')
all('[data-choice]').forEach(link => {
  link.onclick = () => {
    form.elements.programme.value = link.dataset.choice
    $('[role=status]').replaceChildren()
  }
})

const reveal = new IntersectionObserver(entries => {
  entries.forEach(({target,isIntersecting}) => {
    if (isIntersecting) {
      target.classList.remove('waiting')
      reveal.unobserve(target)
    }
  })
}, {rootMargin:'0px 0px 4% 0px'})
all('.reveal').forEach(el => {
  if (el.getBoundingClientRect().top > innerHeight && !motionOff()) {
    el.classList.add('waiting')
    reveal.observe(el)
  }
})
const hero = $('#home')
const scene = $('.scenery')
const story = $('.story')
const progress = $('#progress')
const vine = $('#vine')
const sections = all('main section, footer')
let frame
function update() {
  frame = null
  const end = document.documentElement.scrollHeight - innerHeight
  const y = Math.max(0, scrollY)
  progress.style.transform = 'scaleX(' + Math.min(y / end, 1) + ')'
  const active = y >= end - 2 ? 'contact' : sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .37).at(-1)?.id || 'home'
  navLinks.forEach(a => {
    if (a.hash === '#' + active) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
  const still = motionOff()
  if (y < hero.offsetHeight || still) {
    scene.style.setProperty('--drift', still || innerWidth < 740 ? '0px' : y * .12 + 'px')
  }
  const distance = innerHeight * .68 - story.getBoundingClientRect().top
  vine.style.setProperty('--length',still ? '100%' : Math.max(0, Math.min(distance, story.offsetHeight))+'px')
  vine.firstElementChild.style.visibility = still || distance < 18 ? 'hidden' : 'visible'
}
function schedule() { if (!frame) frame = requestAnimationFrame(update) }
addEventListener('scroll', schedule, {passive:true})
new ResizeObserver(schedule).observe(document.body)
update()

// Optional local videos replace the illustrated loops only after playback starts.
const videos = all('video').filter(v => v.dataset.src)
async function syncVideo(video) {
  if (motionOff() || !video.inView) {
    video.pause()
    return
  }
  if (!video.hasAttribute('src')) {
    video.poster = video.dataset.poster
    video.src = video.dataset.src
  }
  try {
    await video.play()
    video.parentElement.classList.add('playing')
  } catch {
    video.parentElement.classList.remove('playing')
  }
}
const viewport = new IntersectionObserver(entries => entries.forEach(entry => {
  entry.target.inView = entry.isIntersecting
  syncVideo(entry.target)
}))
videos.forEach(v => viewport.observe(v))
function syncMotion() {
  if (motionOff()) {
    all('.waiting').forEach(el => el.classList.remove('waiting'))
    all('.opening').forEach(el => el.hidden = true)
  }
  videos.forEach(syncVideo)
  schedule()
}
pause.onclick = () => {
  const stopped = document.body.classList.toggle('paused')
  pause.title = stopped ? 'Resume animations' : 'Pause animations'
  pause.setAttribute('aria-label', pause.title)
  syncMotion()
}
reduce.addEventListener('change', syncMotion)

const statusBox = $('[role=status]')
const submit = $('button[type=submit]',form)
form.addEventListener('submit', async e => {
  e.preventDefault()
  if (submit.disabled) return
  const data = Object.fromEntries(new FormData(form))
  if (data._honey) return
  if (!data.name.trim() || !data.message.trim() || data.phone.replace(/\D/g,'').length < 7) {
    statusBox.className = 'full error'
    statusBox.textContent = 'Please enter a name, a phone number with at least seven digits and a message.'
    return
  }
  submit.disabled = true
  statusBox.className = 'full'
  statusBox.textContent = 'Sending your enquiry…'
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 18000)
  try {
    const response = await fetch(form.action.replace('.co/', '.co/ajax/'), {
      method:'POST', headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify(data), signal:controller.signal
    })
    const result = await response.json()
    if (!response.ok || String(result.success) !== 'true' || /activat|confirm your email/i.test(result.message || '')) throw new Error()
    statusBox.textContent = 'Thank you. Your enquiry has been submitted.'
    form.reset()
  } catch {
    statusBox.className = 'full error'
    statusBox.textContent = 'We couldn’t confirm submission. Please try again or '
    const fallback = document.createElement('a')
    fallback.textContent = 'send your enquiry by email'
    fallback.href = $('.contact a[href^="mailto:"]').href + '&body=' +
      encodeURIComponent([data.name, data.email, data.phone, data.programme, '', data.message].join('\n'))
    statusBox.append(fallback, '.')
  } finally {
    clearTimeout(timeout)
    submit.disabled = false
  }
})


