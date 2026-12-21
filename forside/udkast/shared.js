/* Fælles data for forsideudkastene (portfolio). Specifikke videolinks mangler stadig. */
const IMGB = '../../../itu/img/';
const LI = 'https://www.linkedin.com/in/kasper-bergstrom';
const LIV = 'https://www.linkedin.com/in/kasper-bergstrom/recent-activity/videos/';
const ME = {
  name: 'Kasper Bergstrøm',
  line: 'Oplægsholder, e-læringskonsulent og iværksætter',
  intro: 'Jeg arbejder i krydsfeltet mellem læring, teknologi og organisationer. Til daglig er jeg e-læringskonsulent på Københavns Universitet. Ved siden af holder jeg oplæg og workshops, sidder i bestyrelser og bygger små sites og værktøjer.',
  mail: 'kasper@ai-workshop.dk', phone: '+45 24 42 54 25', tel: '+4524425425'
};
const ROLES = [
  ['users', 'Oplæg og workshops', 'Om AI i arbejdslivet og i undervisningen. Fra 30 minutter til halve dage, på dansk og engelsk.'],
  ['cap', 'Læring og pædagogik', 'Pædagogisk konsulent på KU og SDU siden 2018. Pædagogikum, undervisere og kompetenceudvikling.'],
  ['route', 'Projekter og systemer', 'Implementering af digitale værktøjer, kravspecifikationer og mine egne PRINCE2- og BPMN-værktøjer.'],
  ['video', 'Video og podcast', 'Medieproduktion siden mit første firma, Berg-Streaming. Optager, klipper og streamer selv.']
];
const BOARDS = [
  { t: 'DM Selvstændig', r: 'Bestyrelsesmedlem i DM\u2019s sektorbestyrelse for selvstændige', y: 'To valgperioder', l: '' },
  { t: 'Dansk Universitetspædagogisk Netværk', r: 'Bestyrelsesmedlem i DUN', y: 'Universitetspædagogik', l: '' },
  { t: 'Københavns Universitet', r: 'Fællestillidsrepræsentant for omkring 150 AC-medarbejdere', y: 'Siden 2025', l: 'ku-mark' }
];
const VIDEOS = [
  { t: 'AI i dit arbejdsliv på tre minutter', s: 'Kort video fra LinkedIn', u: '' },
  { t: 'AI som sparringspartner', s: 'Klip fra en workshop', u: '' },
  { t: 'Fra AI i lommen til AI i kulturen', s: 'Oplæg om individ, team og organisation', u: '' }
];
const SITES = [
  ['AI Workshop', 'https://ai-workshop.dk', 'aiworkshop', 'Workshops og oplæg om generativ AI'],
  ['universitetspædagogik.dk', 'https://universitetspædagogik.dk', 'univ', 'Videnssite om universitetspædagogik og AI'],
  ['PixelLearning', 'https://pixellearning.dk', 'pixellearning', 'Små læringsspil i browseren'],
  ['Berg-Streaming', 'https://berg-streaming.dk', 'berg', 'Video, podcast og streaming'],
  ['Round QR', 'https://roundqr.dk', 'roundqr', 'Gratis generator til runde QR-koder'],
  ['Forlaget Uldahl', 'https://forlagetuldahl.dk', 'uldahl', 'Bøger om naturen og livet i den'],
  ['StemplerInd', 'https://stemplerind.dk', 'stemplerind', 'Tidsregistrering med NFC ved døren'],
  ['Plejer', 'https://plejer.dk', 'plejer', 'NFC-mærker, der husker hjemmets opgaver'],
  ['PharmaConsulting.ai', 'https://pharmaconsulting.ai', 'pharma', 'AI-rådgivning for pharma og life science']
];
const CLIENTS = ['ku', 'dtu', 'au', 'itu', 'glasgow', 'sdu', 'aau'];
const ico = (n, c = 'ic') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
function icons() { document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${ICONS}</svg>`); }
function vids(cls) {
  return VIDEOS.map(v => `<a class="${cls}" href="${v.u || LIV}"><span class="thumb">${ico('video')}${v.u ? '' : '<i>Link kommer</i>'}</span><b>${v.t}</b><span class="s">${v.s}</span></a>`).join('');
}
function fill(id, html) { const e = document.getElementById(id); if (e) e.innerHTML = html; }
function udk() {
  const cur = location.pathname.replace(/\/$/, '').split('/').pop();
  document.body.insertAdjacentHTML('beforeend', `<div class="udk"><span>Udkast</span>${['a', 'b', 'c'].map(k => `<a href="../${k}/"${k === cur ? ' aria-current="page"' : ''}>${k.toUpperCase()}</a>`).join('')}</div>`);
  const st = document.createElement('style');
  st.textContent = `.udk{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:999;display:flex;align-items:center;gap:4px;padding:5px;border-radius:99px;background:#0d1a31;box-shadow:0 8px 30px #0006;font:700 14px Arial,Helvetica,sans-serif}.udk span{color:#a4b1c6;padding:0 10px 0 12px;font-weight:400}.udk a{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;color:#fff;text-decoration:none}.udk a[aria-current]{background:#e3a600;color:#0d1a31}`;
  document.head.appendChild(st);
}
