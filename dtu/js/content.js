/* Indhold til /dtu. Hjælpefunktioner som i itu/js/content.js. */
const IMG = window.IMG_BASE || '../itu/img/';
const C = {
  name: 'Kasper Bergstrøm',
  initials: 'KB',
  photo: true,
  job: 'Udviklingskonsulent',
  to: 'Ansøgning til DTU Learn for Life',
  short: 'DTU',
  appH: 'Fra forskning og behov til et kursus, folk vil betale for',
  h1: ['Fra forskning', 'til kursus.', 'Der bliver købt.'],
  lead: 'Jeg har designet kurser og e-læring på universiteter siden 2018 og sælger selv efteruddannelse. Nu vil jeg gøre det med DTU\u2019s forskning.',
  badge: ['E-læringskonsulent og kursusdesigner', 'Københavns Universitet siden 2020'],
  stats: [
    { n: 79, l: 'workshops og webinarer' },
    { n: 3593, l: 'deltagere' }
  ],
  kinds: [
    { k: 'Universiteter', i: 'cap', e: 'KU, DTU, ITU, RUC, AU og University of Glasgow' },
    { k: 'Offentlige', i: 'shield', e: 'Kommuner, Klimarådet og faglige organisationer' },
    { k: 'Private', i: 'brief', e: 'Pharma, produktion, finans og forsikring' }
  ],
  facts: [
    'Seks år som e-læringskonsulent på Københavns Universitet',
    'Designer kurser, onlineforløb og e-læring sammen med undervisere',
    'Var med til at teste og implementere Brightspace, platformen bag DTU Learn',
    'Sælger, prissætter og evaluerer selv efteruddannelse via AI Workshop'
  ],
  letter: {
    to: 'Til Jeanette Irene Nielsen og DTU Learn for Life',
    p: [
      'Jeg søger stillingen som udviklingskonsulent, fordi den samler det, jeg har lavet i mange år: at designe kurser, der virker for dem, der skal lære, og at lave et tilbud, folk vil betale for.',
      'Siden 2020 har jeg været e-læringskonsulent på Københavns Universitet, SCIENCE. Her designer jeg kurser, forløb og e-læring sammen med undervisere. Det spænder fra kompetenceudvikling for VIP og TAP til et kursusforløb for instruktorer i Absalon og udvikling af streaming og hybrid undervisning. Før det var jeg pædagogisk konsulent på SDU, hvor jeg koordinerede og underviste på universitetspædagogikum og udviklede instruktorpædagogikum.',
      'DTU kender jeg indefra. Jeg var med til at teste og implementere Brightspace, den platform DTU Learn bygger på, og skrev mit speciale om implementeringen af det nye LMS. Siden har jeg holdt AI-workshops for DTU-forskere og DTU Library.',
      'Ved siden af mit job driver jeg AI Workshop. Jeg har holdt 79 workshops og webinarer for 3.593 deltagere på universiteter, i kommuner, faglige organisationer, pharma og private virksomheder. Hvert forløb starter med en samtale om deltagernes arbejde og ender med et tilbud med format, pris og udbytte. Jeg har også bygget et onlinekursus i Articulate Rise for University of Glasgow. Så jeg ved, hvad der sælger, og hvad der ikke gør.',
      'Et godt kursus starter i forskningen, men forskerne har sjældent tid til at pakke det til et marked. Den oversættelse vil jeg gerne stå for hos jer: spørge, kvalificere, designe, regne på det og få det lanceret.',
      'I skriver omkring 10 års erfaring. Jeg har otte år med kursusdesign på universiteter, tiden på DTU og et firma, der lever af at sælge efteruddannelse. Så jeg kender både den faglige, den digitale og den kommercielle side.',
      'Jeg fortæller gerne mere til en samtale.'
    ],
    note: 'Denne ansøgning er (selvfølgelig) udarbejdet med AI som sparringspartner til idéudvikling og korrekturlæsning.'
  },
  match: [
    { t: 'Følge tendenser og se muligheder', i: 'spark', e: ['Tester nye AI-værktøjer i praksis hver uge', 'Opdaterer mine forløb, når værktøjerne ændrer sig', 'Med i KU\u2019s AI-processer, herunder CRAFT'] },
    { t: 'Opsøgende dialog med virksomheder', i: 'ear', e: ['Sælger selv til virksomheder, kommuner og organisationer', 'Behovssamtale før hvert forløb', 'Kunder i pharma, produktion og finans'] },
    { t: 'Koncepter sammen med fagmiljøer', i: 'users', e: ['Seks år som e-læringskonsulent tæt på undervisere, KU', 'Universitetspædagogikum og instruktorpædagogikum, SDU', 'Kompetenceudvikling for VIP og TAP, KU'] },
    { t: 'Kursusdesign og e-læring', i: 'layers', e: ['Designer kurser og onlineforløb på KU siden 2020', 'Onlinekursus i Articulate Rise, University of Glasgow', 'Fra 30 minutter til halve dage og webinarserier'] },
    { t: 'Business case og pris', i: 'target', e: ['Prissætter og sælger mine egne forløb', 'Driver egne virksomheder med eget regnskab', 'Tilbud på workshops og onlinekurser til Erhvervshus Fyn'] },
    { t: 'Fra test til drift', i: 'route', e: ['Test og implementering af Brightspace på DTU', 'Speciale: implementering af nyt LMS på DTU', 'Arbejdsliv.ai: kursuskoncept om AI i arbejdslivet'] },
    { t: 'Partnerskaber', i: 'share', e: ['Udvikler kurser og e-læring sammen med andre konsulenter', 'Bestyrelsesmedlem i DUN og DM Selvstændig', 'Fællestillidsrepræsentant for omkring 150'] },
    { t: 'Evaluering og opfølgning', i: 'check', e: ['Evaluering efter hvert forløb', 'Fører opgørelse over oplæg og deltagere', 'Retter næste forløb til ud fra feedback'] }
  ],
  flowH: 'Sådan bliver en idé til et kursus',
  flowLead: 'Fem trin. Tryk på et.',
  flow: [
    { k: 'Signal', i: 'bulb', d: 'En ny forskningsidé, en tendens eller et spørgsmål fra en virksomhed.', x: 'Generativ AI: jeg så behovet tidligt og byggede et forretningsområde op om det.' },
    { k: 'Behov', i: 'ear', d: 'Jeg taler med dem, der skal købe og bruge kurset.', x: 'En behovssamtale før hver workshop: hvad laver deltagerne, og hvad skal de kunne bagefter?' },
    { k: 'Koncept', i: 'users', d: 'Vi former indholdet sammen med forskerne. De ejer fagligheden.', x: 'Seks år med kursusdesign sammen med undervisere på KU.' },
    { k: 'Business case', i: 'target', d: 'Målgruppe, pris, betalingsvillighed, ressourcer og økonomi.', x: 'Jeg prissætter og sælger selv mine forløb. Regnestykket skal hænge sammen.' },
    { k: 'Lancering', i: 'route', d: 'Første hold, evaluering og justering. Så skalerer vi.', x: 'Brightspace på DTU: test, justering og udrulning til hele universitetet.' }
  ],
  flowBar: 'Forskningen er fundamentet. Markedet bestemmer formen.',
  bc: {
    h: 'Sådan regner jeg på et nyt kursus',
    lead: 'Et lille eksempel på det første regnestykke. Træk i skyderne.',
    fields: [
      { id: 'pris', l: 'Pris pr. deltager', min: 1000, max: 30000, step: 500, v: 7500, u: 'kr.' },
      { id: 'delt', l: 'Deltagere pr. hold', min: 6, max: 40, step: 1, v: 18, u: '' },
      { id: 'hold', l: 'Hold pr. år', min: 1, max: 12, step: 1, v: 4, u: '' },
      { id: 'ohold', l: 'Omkostning pr. hold', min: 10000, max: 150000, step: 5000, v: 55000, u: 'kr.' },
      { id: 'udv', l: 'Udvikling, én gang', min: 0, max: 400000, step: 10000, v: 150000, u: 'kr.' }
    ],
    note: 'Tallene er et eksempel, ikke DTU\u2019s priser.'
  },
  cv: [
    { g: 'Joberfaring', i: 'brief', items: [
      { t: 'Pædagogisk konsulent og e-læringskonsulent', s: 'Københavns Universitet, SCIENCE, Læringsenheden', y: '2020 til nu', l: ['ku-mark'], d: ['Design af kurser, forløb og e-læring sammen med undervisere', 'Kursusforløb for instruktorer i Absalon', 'Kompetenceudvikling for VIP og TAP, også i generativ AI', 'Med i de fleste af KU\u2019s AI-processer, herunder CRAFT', 'Superbruger og projektdeltager i Absalon (Canvas)', 'Udvikling af streaming og hybrid undervisning', 'Bestyrelsesmedlem i DUN, Dansk Universitetspædagogisk Netværk', 'Gode erfaringer med fondsansøgninger'] },
      { t: 'Pædagogisk konsulent', s: 'Syddansk Universitet', y: '2018 til 2020', l: ['sdu'], d: ['Koordinator og underviser på universitetspædagogikum med 40 til 60 deltagere', 'Udvikling og afholdelse af instruktorpædagogikum', 'Workshops om peer feedback'] },
      { t: 'Test og implementering af Brightspace', s: 'Danmarks Tekniske Universitet', y: 'Under kandidaten', l: ['dtu'], d: ['Test af Brightspace, den platform DTU Learn bygger på', 'Med i implementeringen af det nye LMS på DTU', 'Speciale om implementeringen', 'Projekt: LMS-implementering for DTU LearningLab'] },
      { t: 'AI Workshop', s: 'Egen virksomhed, ai-workshop.dk', y: 'Sideløbende', l: ['aiw-mark'], d: ['Udvikler, prissætter og sælger workshops, webinarer og forløb om generativ AI', 'Kunder blandt andet KU, ITU, DTU, RUC, Aarhus Universitet og University of Glasgow', 'Også kommuner, faglige organisationer, pharma og private virksomheder', 'Onlinekursus i Articulate Rise for University of Glasgow', 'Desuden Berg-Streaming og PharmaConsulting.ai'] },
      { t: 'Bestyrelser og tillidsposter', s: 'DM Selvstændig, DUN og KU', y: 'Sideløbende', ic: 'users', d: ['Bestyrelsesmedlem i DM Selvstændig, DM\u2019s sektorbestyrelse for selvstændige, i to valgperioder', 'Bestyrelsesmedlem i DUN, Dansk Universitetspædagogisk Netværk', 'Fællestillidsrepræsentant for omkring 150 AC-medarbejdere på Frederiksberg Campus, KU, siden 2025'] },
      { t: 'Tidligere jobs', s: 'Studenterjob, lærervikar og andet', y: 'Før 2018', l: ['aau-mark', 'ku-mark'], d: ['Studievejleder på Aalborg Universitet', 'Lærervikar', 'Oplæg for gymnasieelever'] }
    ]},
    { g: 'Uddannelse', i: 'cap', items: [
      { t: 'Cand.it. i IT, Læring og Organisatorisk Omstilling', s: 'Aalborg Universitet', y: '2016 til 2018', l: ['aau-mark'], d: ['Speciale: implementering af et nyt LMS på DTU', 'Projekt: LMS-design for University of Jordan', 'Projekt: LMS-implementering for DTU LearningLab'] },
      { t: 'BA i pædagogik', s: 'Københavns Universitet', y: '2011 til 2015', l: ['ku-mark'], d: ['Valgfag i Project Management, Digital Design, Virksomhedsretorik og HRM'] },
      { t: 'Efteruddannelse', s: 'FutureLearn og Google', y: '4 kurser', ic: 'book', d: ['The Online Educator: People and Pedagogy', 'Making Blended Education Work', 'The Power of Podcasting for Storytelling', 'Grundlæggende digital marketing (Google)'] }
    ]},
    { g: 'Personligt', i: 'heart', items: [
      { t: 'Sprog', s: 'Dansk og engelsk', y: '2 sprog', ic: 'lang', d: ['Dansk: førstesprog', 'Engelsk: flydende, også som undervisningssprog'] },
      { t: 'Værktøjer', s: 'Det jeg bruger i hverdagen', y: '16+', ic: 'monitor', tools: ['Absalon / Canvas', 'Articulate Rise', 'MS365 og Copilot', 'ChatGPT', 'Claude', 'NotebookLM', 'Zoom', 'FeedbackFruits', 'Canva', 'Premiere Pro', 'OBS', 'ElevenLabs', 'WordPress', 'GitHub', 'DeepL', 'e-conomic'] },
      { t: 'Familie, friluftsliv og nørderi', s: 'Amager, København', y: '', ic: 'heart', d: ['Bor på Amager med min kone og vores to børn', 'Glad for udstyr og nørderi, både friluftsudstyr og teknologi', 'Foto og video er både hobby og arbejde'] }
    ]}
  ],
  sitesLead: 'Mine firmaer, værktøjer og sites. De fleste er bygget med AI. Jeg bruger selv det, jeg underviser i.',
  sites: [
    { n: 'AI Workshop', u: 'https://ai-workshop.dk', img: 'aiworkshop', p: 'Mit firma. Hands-on AI-workshops.' },
    { n: 'PharmaConsulting.ai', u: 'https://pharmaconsulting.ai', img: 'pharma', p: 'AI-workshops til pharma og life science.' },
    { n: 'universitetspædagogik.dk', u: 'https://universitetspædagogik.dk', img: 'univ', p: 'Videnssite om universitetspædagogik og AI.' },
    { n: 'StemplerInd', u: 'https://stemplerind.dk', img: 'stemplerind', p: 'Tidsregistrering med NFC ved døren.' },
    { n: 'Round QR', u: 'https://roundqr.dk', img: 'roundqr', p: 'Gratis generator til runde QR-koder.' },
    { n: 'PixelLearning', u: 'https://pixellearning.dk', img: 'pixellearning', p: 'Små læringsspil i browseren.' }
  ],
  projects: [
    { n: 'Onlinekursus for University of Glasgow', p: 'Kursus i Articulate Rise og opfølgende webinar.', logo: 'org/glasgow.png', u: '' },
    { n: 'Arbejdsliv.ai', p: 'Kursuskoncept om AI for individ, team og organisation.', icon: 'users', mark: 'AI', u: '' },
    { n: 'Vidensassistent for ADHD-foreningen', p: 'Behovsafdækning og kravspec til AI-løsninger.', icon: 'ear', mark: 'ADHD', u: 'https://adhd.dk', d: 'adhd.dk' },
    { n: 'CRAFT, Københavns Universitet', p: 'Ansvarlig brug af generativ AI i undervisningen.', logo: 'org/ku.png', u: '' }
  ],
  contact: {
    h: 'Skal vi tage en snak?',
    p: 'Jeg kan starte 1. april 2027, som I ønsker.',
    phone: '+45 24 42 54 25', tel: '+4524425425', mail: 'kasper@ai-workshop.dk', web: 'ai-workshop.dk'
  },
  foot: ['Kasper Bergstrøm · Amager, København', 'Lavet til DTU Learn for Life, januar 2027']
};

const ico = (n, c = 'ic') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => n.toLocaleString('da-DK');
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
}
