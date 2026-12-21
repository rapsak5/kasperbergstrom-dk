/* Fælles for forsideudkastene: videoer, emner og ikoner. Videolinks mangler stadig. */
const LI = 'https://www.linkedin.com/in/kasper-bergstrom';
const VIDEOS = [
  { t: 'Sådan kommer du i gang med AI i morgen', s: 'Kort oplæg, 3 min', u: '' },
  { t: 'AI som sparringspartner, ikke som tekstmaskine', s: 'Klip fra workshop', u: '' },
  { t: 'Fra AI i lommen til AI i kulturen', s: 'Arbejdsliv.ai, 5 min', u: '' }
];
const TOPICS = [
  ['spark', 'AI i dit arbejdsliv', 'Hands-on workshop, hvor deltagerne arbejder med deres egne mails, dokumenter og møder.'],
  ['cap', 'AI i undervisningen', 'Til undervisere og uddannelsesmiljøer: eksamen, feedback, AI-tutorer og ansvarlig brug.'],
  ['users', 'Fra individ til team', 'Når nogle bliver gode til AI, ændrer det arbejdsgangene. Så skal teamet tale om det.'],
  ['shield', 'Ansvarlig AI i praksis', 'AI-forordningen, GDPR og hvad man må lægge ind. Uden at det fylder hele dagen.']
];
const CLIENTS = ['ku', 'dtu', 'au', 'itu', 'glasgow', 'sdu', 'aau'];
const SITES = [['ai-workshop.dk', 'https://ai-workshop.dk', 'Workshops og oplæg om generativ AI'], ['universitetspædagogik.dk', 'https://universitetspædagogik.dk', 'Universitetspædagogik og AI'], ['projectmanagement.dk', 'https://projectmanagement.dk', 'Projektledelse, visuelt og med AI-prompts'], ['pixellearning.dk', 'https://pixellearning.dk', 'Små læringsspil i browseren']];
const ico = (n, c = 'ic') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
function icons() { document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${ICONS}</svg>`); }
function vids(cls) {
  return VIDEOS.map(v => `<a class="${cls}" ${v.u ? `href="${v.u}"` : `href="${LI}"`}><span class="thumb">${ico('video')}<i>Video kommer</i></span><b>${v.t}</b><span class="s">${v.s}</span></a>`).join('');
}
function udk() {
  const cur = location.pathname.replace(/\/$/, '').split('/').pop();
  document.body.insertAdjacentHTML('beforeend', `<div class="udk"><span>Udkast</span>${['a', 'b', 'c'].map(k => `<a href="../${k}/"${k === cur ? ' aria-current="page"' : ''}>${k.toUpperCase()}</a>`).join('')}</div>`);
  const st = document.createElement('style');
  st.textContent = `.udk{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:999;display:flex;align-items:center;gap:4px;padding:5px;border-radius:99px;background:#0d1a31;box-shadow:0 8px 30px #0006;font:700 14px Arial,Helvetica,sans-serif}.udk span{color:#a4b1c6;padding:0 10px 0 12px;font-weight:400}.udk a{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;color:#fff;text-decoration:none}.udk a[aria-current]{background:#e3a600;color:#0d1a31}`;
  document.head.appendChild(st);
}
