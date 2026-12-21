/* Fælles indhold for de tre designudkast. Samme tekst og elementer i alle tre. */
const IMG = window.IMG_BASE || '../../img/';
const C = {
  name: 'Kasper Bergstrøm',
  job: 'Pædagogisk konsulent, Learning Support',
  to: 'Ansøgning til IT-Universitetet',
  h1: ['Universitetspædagogik først.', 'Teknologi og AI', 'som redskab.'],
  lead: 'Jeg har været pædagogisk konsulent på KU og SDU i otte år. Jeg har undervist på pædagogikum, vejledt undervisere og lært mere end 3.500 mennesker at bruge AI i deres arbejde. Det vil jeg gerne gøre for ITU\u2019s undervisere.',
  badge: ['Pædagogisk konsulent', 'KU og SDU siden 2018'],
  stats: [
    { n: 8, l: 'år med universitetspædagogik' },
    { n: 79, l: 'AI-workshops og webinarer' },
    { n: 3593, l: 'deltagere' },
    { n: 6, l: 'universiteter som kunder, ITU inklusive' }
  ],
  facts: [
    'Pædagogisk konsulent på KU og SDU siden 2018',
    'Har koordineret og undervist på universitetspædagogikum',
    'Underviser undervisere i AI, på dansk og engelsk',
    'Har holdt oplæg for ITU\u2019s administration'
  ],
  letter: {
    to: 'Til Learning Support og ansættelsesudvalget, IT-Universitetet',
    p: [
      'Kære Learning Support',
      'Vi kender jo lidt til hinanden og mødtes sidst i Malmø. Så jeg går direkte til sagen.',
      'Jeg har været pædagogisk konsulent på KU siden 2020, i Læringsenheden på SCIENCE, og før det på SDU. På SDU koordinerede og underviste jeg på universitetspædagogikum med 40 til 60 deltagere og udviklede instruktorpædagogikum. På KU vejleder jeg undervisere og underviser instruktorer.',
      'Derfor søger jeg stillingen i Learning Support. Den samler det, jeg har arbejdet med i otte år: universitetspædagogik, læringsteknologi og kompetenceudvikling af undervisere.',
      'Men den største grund er nærheden. ITU har en størrelse, hvor man kan lære de enkelte forskningsgrupper og undervisere at kende og forstå, hvad der skaber værdi lige for dem. Det savner jeg. På et stort universitet som KU er der mange led og processer mellem mig og den enkelte underviser, og det kan være svært at se, hvor arbejdet gør en forskel. Jeg vil gerne tættere på en flok undervisere og have en klar fornemmelse af, at det, jeg laver, hjælper dem og organisationen.',
      'AI fylder meget i mit arbejde. Jeg har været med i de fleste af KU\u2019s AI-processer, blandt andet CRAFT om AI i undervisningen, og har holdt 79 workshops og webinarer for 3.593 deltagere, også hos jer. Min tilgang er lavpraktisk: deltagerne arbejder med egne opgaver og går hjem med noget, de kan bruge mandag morgen.',
      'Systemer er jeg tryg ved. Jeg er superbruger i Absalon (Canvas), har været med til at implementere et nyt LMS på DTU og har bygget onlinekurser i Articulate Rise til University of Glasgow.',
      'Jeg vil rigtig gerne være en del af jeres team. Resten kan du se her på siden.',
      'Jeg glæder mig til at fortsætte snakken.'
    ],
    note: 'Denne ansøgning er (selvfølgelig) udarbejdet med AI som sparringspartner til idéudvikling og korrekturlæsning.'
  },
  match: [
    { t: 'Kompetenceudvikling og kursusplanlægning', i: 'users', lvl: 5, e: ['Universitetspædagogikum på SDU', 'Instruktorpædagogikum', '79 AI-workshops', 'AI-kompetenceudvikling for VIP og TAP'] },
    { t: 'Forskellige systemer', i: 'monitor', lvl: 5, e: ['Superbruger i Absalon, MS365 og Zoom', 'Speciale: nyt LMS på DTU', 'LMS-design, University of Jordan', 'Rise-kurser, University of Glasgow'] },
    { t: 'Hvordan studerende lærer med AI', i: 'spark', lvl: 5, e: ['De fleste af KU\u2019s AI-processer, bl.a. CRAFT', 'Workshops på KU, DTU, RUC og AU', 'Bygger selv AI-tutorer'] },
    { t: 'Rådgive ledere i strategiske projekter', i: 'bulb', lvl: 4, e: ['Utallige indstillinger til ledelsen', 'Strategiske projekter om streaming, Absalon og medieproduktion', 'Fællestillidsrepræsentant for 150'] },
    { t: 'Formidle god praksis', i: 'share', lvl: 5, e: ['Utallige tutorials og guides', 'Med til at opbygge OBL-siden og større Absalon-projekter', 'Workshops fra 30 minutter til halve dage'] },
    { t: 'Planlægning, detaljer og egen administration', i: 'cal', lvl: 4, e: ['Koordinerer studentermedhjælpere og medieproduktion', 'Har drevet et pædagogikum', 'Driver egen virksomhed'] },
    { t: 'Engelsk i det daglige', i: 'lang', lvl: 4, e: ['Engelsksprogede workshops', 'Kursus og webinar for University of Glasgow', 'Arbejdssprog hos mange kunder'] },
    { t: 'Kandidatgrad i pædagogik og læring', i: 'cap', lvl: 5, e: ['BA i pædagogik, KU', 'Cand.it., Aalborg Universitet'] }
  ],
  cv: [
    { g: 'Joberfaring', i: 'brief', items: [
      { t: 'Pædagogisk konsulent og e-læringskonsulent', s: 'Københavns Universitet, SCIENCE, Læringsenheden', y: '2020 til nu', l: ['ku-mark'], d: ['AI-specialist med kompetenceudvikling for VIP og TAP', 'Med i de fleste af KU\u2019s AI-processer, herunder CRAFT', 'Superbruger og projektdeltager i Absalon (Canvas)', 'Undervisning af instruktorer i Absalon og ved semesterstart', 'Udvikling af streaming og hybrid undervisning', 'Koordinering af medieproduktion og studentermedhjælpere', 'Bestyrelsesmedlem i DUN, Dansk Universitetspædagogisk Netværk', 'Gode erfaringer med fondsansøgninger'] },
      { t: 'Pædagogisk konsulent', s: 'Syddansk Universitet', y: '2018 til 2020', l: ['sdu'], d: ['Koordinator og underviser på universitetspædagogikum med 40 til 60 deltagere', 'Udvikling og afholdelse af instruktorpædagogikum', 'Workshops om peer feedback'] },
      { t: 'AI Workshop', s: 'Egen virksomhed, ai-workshop.dk', y: 'Sideløbende', l: ['aiw-mark'], d: ['79 workshops og webinarer om generativ AI for 3.593 deltagere', 'Kunder blandt andet KU, ITU, DTU, RUC, Aarhus Universitet og University of Glasgow', 'Også kommuner, faglige organisationer, pharma og private virksomheder', 'Fokus på deltagernes egne opgaver: prøv, reflektér, justér', 'Desuden Berg-Streaming og PharmaConsulting.ai'] },
      { t: 'Bestyrelser og tillidsposter', s: 'DM Selvstændig, DUN og KU', y: 'Sideløbende', ic: 'users', d: ['Bestyrelsesmedlem i DM Selvstændig, DM\u2019s sektorbestyrelse for selvstændige, i to valgperioder', 'Bestyrelsesmedlem i DUN, Dansk Universitetspædagogisk Netværk', 'Fællestillidsrepræsentant for omkring 150 AC-medarbejdere på Frederiksberg Campus, KU, siden 2025', 'Budgetter, strategi, kongresforslag og ledelsesdialog: projekter med mange ejere'] },
      { t: 'Tidligere jobs', s: 'Studenterjob, lærervikar og andet', y: 'Før 2018', l: ['aau-mark', 'dtu', 'ku-mark'], d: ['Studievejleder på Aalborg Universitet', 'Implementering af LMS på DTU', 'Lærervikar', 'AV, print og kopi på KU', 'Oplæg for gymnasieelever'] }
    ]},
    { g: 'Uddannelse', i: 'cap', items: [
      { t: 'Cand.it. i IT, Læring og Organisatorisk Omstilling', s: 'Aalborg Universitet', y: '2016 til 2018', l: ['aau-mark'], d: ['Speciale: implementering af et nyt LMS på DTU', 'Projekt: LMS-design for University of Jordan', 'Projekt: LMS-implementering for DTU LearningLab'] },
      { t: 'BA i pædagogik', s: 'Københavns Universitet', y: '2011 til 2015', l: ['ku-mark'], d: ['Valgfag i Project Management, Digital Design, Virksomhedsretorik og HRM'] },
      { t: 'Efteruddannelse', s: 'FutureLearn og Google', y: '4 kurser', ic: 'book', d: ['The Online Educator: People and Pedagogy', 'Making Blended Education Work', 'The Power of Podcasting for Storytelling', 'Grundlæggende digital marketing (Google)'] }
    ]},
    { g: 'Personligt', i: 'heart', items: [
      { t: 'Sprog', s: 'Dansk og engelsk', y: '2 sprog', ic: 'lang', d: ['Dansk: førstesprog', 'Engelsk: flydende, også som undervisningssprog'] },
      { t: 'Værktøjer', s: 'Det jeg bruger i hverdagen', y: '16+', ic: 'monitor', tools: ['Absalon / Canvas', 'Articulate Rise', 'MS365 og Copilot', 'ChatGPT', 'Claude', 'NotebookLM', 'Zoom', 'FeedbackFruits', 'Canva', 'Premiere Pro', 'OBS', 'ElevenLabs', 'WordPress', 'GitHub', 'Synthesia', 'DeepL'] },
      { t: 'Familie, friluftsliv og nørderi', s: 'Amager, København', y: '', ic: 'heart', d: ['Bor på Amager med min kone og vores to børn', 'Glad for udstyr og nørderi, både friluftsudstyr og teknologi', 'Foto og video er både hobby og arbejde'] }
    ]}
  ],
  sitesLead: 'Mine firmaer, værktøjer og sites. De fleste er bygget med AI.',
  sites: [
    { n: 'universitetspædagogik.dk', u: 'https://universitetspædagogik.dk', d: 'universitetspædagogik.dk', img: 'univ', p: 'Videnssite om universitetspædagogik og AI.' },
    { n: 'PixelLearning', u: 'https://pixellearning.dk', d: 'pixellearning.dk', img: 'pixellearning', p: 'Små læringsspil i browseren.' },
    { n: 'AI Workshop', u: 'https://ai-workshop.dk', d: 'ai-workshop.dk', img: 'aiworkshop', p: 'Mit firma. Hands-on AI-workshops.' },
    { n: 'Round QR', u: 'https://roundqr.dk', d: 'roundqr.dk', img: 'roundqr', p: 'Gratis generator til runde QR-koder.' },
    { n: 'Plejer', u: 'https://plejer.dk', d: 'plejer.dk', img: 'plejer', p: 'NFC-mærker, der husker hjemmets opgaver.' },
    { n: 'StemplerInd', u: 'https://stemplerind.dk', d: 'stemplerind.dk', img: 'stemplerind', p: 'Tidsregistrering med NFC ved døren.' },
    { n: 'PharmaConsulting.ai', u: 'https://pharmaconsulting.ai', d: 'pharmaconsulting.ai', img: 'pharma', p: 'AI-rådgivning for pharma og life science.' },
    { n: 'Berg-Streaming', u: 'https://berg-streaming.dk', d: 'berg-streaming.dk', img: 'berg', p: 'Video, podcast og streaming.' },
    { n: 'Forlaget Uldahl', u: 'https://forlagetuldahl.dk', d: 'forlagetuldahl.dk', img: 'uldahl', p: 'Bøger om naturen og livet i den.' }
  ],
  projects: [
    { n: 'AI på KU', p: 'De fleste af KU\u2019s AI-processer, blandt andet CRAFT.', logo: 'org/ku.png', u: '' },
    { n: 'Rise-kursus, University of Glasgow', p: 'Onlinekursus i Articulate Rise med webinar.', logo: 'org/glasgow.png', u: '' },
    { n: 'Vidensassistent for ADHD-foreningen', p: 'Kravspec til en AI-chatbot på foreningens egen viden.', icon: 'ear', mark: 'ADHD', u: 'https://adhd.dk', d: 'adhd.dk' }
  ],
  contact: {
    h: 'Lad os fortsætte snakken.',
    p: 'Jeg kan stille til samtale i uge 1, 2 og 3 og kan tiltræde senest 1. marts 2027.',
    phone: '+45 24 42 54 25', tel: '+4524425425', mail: 'kasper@ai-workshop.dk', web: 'ai-workshop.dk'
  },
  foot: ['Kasper Bergstrøm · Amager, København', 'Lavet til IT-Universitetet, december 2026']
};

const ico = (n, c = 'ic') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => n.toLocaleString('da-DK');
const dots = n => `<span class="dots" aria-label="${n} af 5">${[1,2,3,4,5].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
const logos = x => x.l ? x.l.map(n => `<img src="${IMG}org/${n}.png" alt="">`).join('') : ico(x.ic || 'check');

function countUp() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, to = +el.dataset.n, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 1100); el.textContent = fmt(Math.round(to * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }));
  document.querySelectorAll('[data-n]').forEach(el => io.observe(el));
}
function reveal() {
  const els = document.querySelectorAll('.rv');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
}
function boot() {
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${ICONS}</svg>`);
  if (window.NO_UDK) return;
  const cur = location.pathname.replace(/\/$/, '').split('/').pop();
  document.body.insertAdjacentHTML('beforeend', `<div class="udk" role="navigation" aria-label="Skift udkast"><span>Udkast</span>${['a', 'b', 'c', 'd'].map(k => `<a href="../${k}/"${k === cur ? ' aria-current="page"' : ''}>${k.toUpperCase()}</a>`).join('')}</div>`);
  const st = document.createElement('style');
  st.textContent = `.udk{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:999;display:flex;align-items:center;gap:4px;padding:5px;border-radius:99px;background:#0d1a31;box-shadow:0 8px 30px #0006;font:700 14px Arial,Helvetica,sans-serif}.udk span{color:#a4b1c6;padding:0 10px 0 12px;font-weight:400}.udk a{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;color:#fff;text-decoration:none}.udk a[aria-current]{background:#e3a600;color:#0d1a31}@media print{.udk{display:none}}`;
  document.head.appendChild(st);
}
