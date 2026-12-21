const select = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const header = select('header')
const menu = select('#menu')
const language = select('#language')
const choices = select('#choices')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const translations = {
  en: {
    title: 'Kedai Ubat Wey Cang | Chinese Herbal Shop in Batu Pahat',
    description: 'Traditional Chinese herbs, soup packs and flower teas in Batu Pahat, Johor. Find our hours, directions and WhatsApp number.',
    home: 'Home', story: 'Our story', selection: 'Our herbs', visit: 'Visit us', contact: 'Contact us',
    place: 'Batu Pahat, Johor · Malaysia', line1: 'Chinese herbs,', line2: 'a living tradition',
    intro: 'At Wey Cang, we still weigh each herb by hand on a traditional balance.',
    explore: 'Our story', watch: 'Watch film', storyTitle: 'Behind the counter',
    storyOne: 'Step past the bamboo blinds on Jalan Kundang 2 in Batu Pahat. Rows of wooden drawers line the wall behind the glass counter, each labelled with the name of a herb. A framed newspaper clipping recalls practitioner Siew Kon Sin’s connection to Lam Wah Ee Hospital in Penang.',
    storyTwo: 'Watch the hands at the counter. A drawer slides open, herbs go into the pan and a small weight moves along the beam. Only when it rests level do we tip the herbs onto paper and fold the parcel.',
    herbs: 'Loose herbs', herbsText: 'From fine ginseng roots to dong quai, we weigh herbs to order. Bring your ingredient list to the counter and ask us what’s available.',
    soup: 'Herbal soup packs', soupText: 'Choose from Si Shen, Liu Wei or peanut root soup. Tell us how many people you’re cooking for and we’ll help you choose a portion.',
    tea: 'Flowers & herbal teas', teaText: 'From fragrant chrysanthemum to Eight Treasures herbal tea, ask us how much to use for a single cup or a whole pot.',
    availability: 'Ask about availability', week: 'Monday – Saturday', sunday: 'Sunday', phone: 'Telephone', directions: 'Directions',
    film: 'Wey Cang · A day at the counter', menu: 'Menu', prev: 'Previous photo', next: 'Next photo', top: 'Back to top', close: 'Close',
    deskAlt: 'An elder seated at the desk inside Wey Cang', archiveAlt: 'A framed newspaper clipping about Siew Kon Sin', storeAlt: 'Wey Cang shopfront with bamboo blinds'
  },
  ms: {
    title: 'Kedai Ubat Wey Cang | Kedai Ubat Cina di Batu Pahat',
    description: 'Herba Cina, ramuan sup dan teh bunga di Batu Pahat, Johor. Semak waktu operasi, lokasi dan nombor WhatsApp kami.',
    home: 'Utama', story: 'Kisah kami', selection: 'Pilihan herba', visit: 'Lokasi kedai', contact: 'Hubungi kami',
    place: 'Batu Pahat, Johor · Malaysia', line1: 'Herba Cina,', line2: 'warisan kita',
    intro: 'Di Wey Cang, kami masih menimbang setiap ramuan dengan dacing tradisional.',
    explore: 'Kisah kami', watch: 'Tonton video', storyTitle: 'Di sebalik kaunter',
    storyOne: 'Di sebalik bidai buluh di Jalan Kundang 2, Batu Pahat, tersusun deretan laci kayu berlabel nama herba. Di dinding kedai, keratan akhbar lama merakam kisah tabib Siew Kon Sin dan Hospital Lam Wah Ee di Pulau Pinang.',
    storyTwo: 'Di kaunter, kami membuka laci dan meletakkan herba di atas piring dacing. Anak timbang digerakkan sedikit demi sedikit. Apabila dacing sudah seimbang, barulah herba dituang ke atas kertas dan dibungkus rapi.',
    herbs: 'Herba timbang', herbsText: 'Daripada akar ginseng hingga dang gui, kami menimbang mengikut kuantiti yang diperlukan. Bawa senarai ramuan anda ke kaunter untuk semakan stok.',
    soup: 'Ramuan sup', soupText: 'Antara pilihan kami ialah sup Si Shen, Liu Wei dan akar kacang tanah. Beritahu kami bilangan orang yang akan makan supaya kami dapat membantu menentukan sukatan.',
    tea: 'Teh bunga dan herba', teaText: 'Kami menyediakan bunga kekwa dan ramuan teh herba Ba Bao. Tanyakan sukatan dan cara penyediaan untuk secawan atau seteko teh.',
    availability: 'Tanya tentang stok', week: 'Isnin – Sabtu', sunday: 'Ahad', phone: 'Telefon', directions: 'Arah jalan',
    film: 'Wey Cang · Suasana di kaunter', menu: 'Menu', prev: 'Foto sebelumnya', next: 'Foto seterusnya', top: 'Kembali ke atas', close: 'Tutup',
    deskAlt: 'Seorang warga emas di meja kedai Wey Cang', archiveAlt: 'Keratan akhbar tentang tabib Siew Kon Sin', storeAlt: 'Bahagian depan Kedai Ubat Wey Cang dengan bidai buluh'
  }
}
const fields = { t: 'textContent', alt: 'alt', label: 'ariaLabel' }
const description = select('meta[name="description"]')
translations.zh = {title: document.title, description: description.content}
for (const [key, prop] of Object.entries(fields)) {
  for (const element of all('[data-' + key + ']')) translations.zh[element.dataset[key]] = element[prop]
}
function setLanguage(code) {
  if (!['zh','en','ms'].includes(code)) code = 'zh'
  const strings = translations[code]
  document.documentElement.lang = code === 'zh' ? 'zh-Hans' : code
  document.title = strings.title
  description.content = strings.description
  for (const [key, prop] of Object.entries(fields)) {
    for (const element of all('[data-' + key + ']')) element[prop] = strings[element.dataset[key]]
  }
  select('#language span').textContent = {zh:'中文',en:'EN',ms:'BM'}[code]
  for (const item of all('[data-lang]')) item.setAttribute('aria-pressed', item.dataset.lang === code)
  try { localStorage.setItem('weycang-language',code) } catch {}
}
let saved
try { saved = localStorage.getItem('weycang-language') } catch {}
setLanguage(saved)
function toggleLanguage(open) {
  language.setAttribute('aria-expanded',open)
  choices.hidden = !open
}
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',open)
  header.classList.toggle('open',open)
}
language.onclick = () => toggleLanguage(choices.hidden)
menu.onclick = () => toggleMenu(!header.classList.contains('open'))
for (const option of all('[data-lang]')) option.onclick = () => {
  setLanguage(option.dataset.lang)
  toggleLanguage(false)
  language.focus()
}
function closeOutside(event) {
  if (!event.target.closest('.languages')) toggleLanguage(false)
  if (!event.target.closest('#menu,nav') || event.target.closest('nav a')) toggleMenu(false)
}
document.addEventListener('click',closeOutside)
document.addEventListener('focusin',event => {
  if (!event.target.closest('.languages')) toggleLanguage(false)
  if (!event.target.closest('header')) toggleMenu(false)
})
document.addEventListener('keydown',event => {
  if (event.key !== 'Escape') return
  if (!choices.hidden) { toggleLanguage(false); language.focus() }
  if (header.classList.contains('open')) { toggleMenu(false); menu.focus() }
})
const links = all('nav a')
const sections = all('main section')
function updateHeader() {
  header.classList.toggle('solid',scrollY > 45)
  const active = sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .38)
  links.forEach((link,i) => {
    if (i === active) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',updateHeader,{passive:true})
window.addEventListener('resize',updateHeader)
updateHeader()
select('#year').textContent = new Date().getFullYear()

const scenes = all('.scene')
let slide = 0
function changePhoto(step) {
  scenes[slide].classList.remove('current')
  slide = (slide + step + scenes.length) % scenes.length
  scenes[slide].classList.add('current')
  select('output').textContent = String(slide + 1).padStart(2,'0')
  select('#track i').style.transform = 'translateX(' + slide*100 + '%)'
}
select('.prev').onclick = () => changePhoto(-1)
select('.next').onclick = () => changePhoto(1)
let start
select('#home').addEventListener('touchstart',e => { start = e.touches[0] },{passive:true})
select('#home').addEventListener('touchend',e => {
  if (!start) return
  const x = e.changedTouches[0].clientX - start.clientX
  const y = e.changedTouches[0].clientY - start.clientY
  if (Math.abs(x) > Math.max(55,Math.abs(y)*1.5)) changePhoto(x < 0 ? 1 : -1)
  start = null
})
const dialog = select('dialog')
const video = select('video')
for (const button of all('.watch')) button.onclick = () => {
  dialog.showModal()
  video.play().catch(() => {})
}
select('dialog button').onclick = () => dialog.close()
dialog.onclick = event => { if(event.target === dialog) dialog.close() }
dialog.onclose = () => { video.pause(); video.currentTime = 0 }

if ('IntersectionObserver' in window && !reduced.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if(entry.isIntersecting) {
      entry.target.classList.remove('waiting')
      observer.unobserve(entry.target)
    }
  },{rootMargin:'0px 0px -5% 0px'})
  for (const block of all('.reveal')) {
    block.classList.add('waiting')
    observer.observe(block)
  }
}

// Fine contour lines along the lower edge, in the style of a landscape engraving.
function drawHills() {
  const canvas = select('#hills')
  const ctx = canvas.getContext('2d')
  const scale = Math.min(devicePixelRatio,2)
  const w = canvas.width = canvas.offsetWidth * scale
  const h = canvas.height = canvas.offsetHeight * scale
  ctx.lineWidth = scale * .65
  for (let layer=0; layer<3; layer++) {
    for (let line=0; line<32; line++) {
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(196,150,79,' + (.64-line*.017) + ')'
      for (let x=0; x<=w; x+=scale*1.5) {
        const t = x/w
        const phase = t*14+layer*3.5+line*.027
        const crest = .135*Math.sin(phase)+.05*Math.sin(phase*2.9)+.022*Math.cos(phase*6.5)+.009*Math.sin(phase*17)
        const y = h*(.28+.37*t+.18*layer+.013*line+crest*(1-line/46)+.004*Math.sin(x*1.1+line))
        ctx.lineTo(x,y)
      }
      ctx.stroke()
    }
  }
}
new ResizeObserver(drawHills).observe(select('#hills'))
