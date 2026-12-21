/* Indhold til /hvidovre. Hjælpefunktioner som i itu/js/content.js. */
const IMG = window.IMG_BASE || '../itu/img/';
const C = {
  name: 'Kasper Bergstrøm',
  job: 'Digitaliseringskonsulent med AI-kompetencer',
  to: 'Ansøgning til Hvidovre Kommune',
  short: 'Hvidovre',
  appH: 'Jeg vil gerne blive, når workshoppen er slut.',
  h1: ['AI, der virker', 'i hverdagen.', 'Også bagefter.'],
  lead: 'Jeg har lært 3.593 medarbejdere og ledere at bruge generativ AI i deres eget arbejde. Nu vil jeg gerne være med hele vejen: finde værdien, afprøve den og forankre den.',
  badge: ['AI-specialist og e-læringskonsulent', 'Københavns Universitet siden 2020'],
  stats: [
    { n: 79, l: 'AI-workshops og webinarer' },
    { n: 3593, l: 'deltagere' },
    { n: 8, l: 'år med implementering af digitale værktøjer' },
    { n: 9, l: 'sites og værktøjer, de fleste bygget med AI' }
  ],
  facts: [
    'Har lært tusindvis af medarbejdere og ledere at bruge generativ AI',
    'Har skrevet kravspecifikation til en AI-løsning fra behov til leverandør',
    'Underviser i AI-forordningen, GDPR og hvad man må lægge ind',
    'Bor på Amager, en kort tur fra Rådhuset'
  ],
  letter: {
    to: 'Til Hanne Fjorbak Rasmussen og Hanna Mutic, Digitalisering, Kommunikation og Erhverv',
    p: [
      'Kære Hanne Fjorbak Rasmussen og Hanna Mutic',
      'Jeg søger stillingen som digitaliseringskonsulent, fordi jeg gerne vil blive, når workshoppen er slut.',
      'De seneste år har jeg holdt 79 workshops og webinarer om generativ AI for 3.593 deltagere, også i kommuner. Jeg starter altid med deltagernes egne opgaver: mails, notater, sagsakter og møder. Men når jeg pakker sammen efter tre timer, er det op til andre at få det til at hænge ved. Det er den del, jeg savner, og det er den del, jeres stilling handler om: at finde, hvor AI skaber værdi, afprøve det og forankre det.',
      'Derfor Hvidovre. En kommune har en størrelse, hvor man kan lære fagområderne at kende og se, om en løsning faktisk bliver brugt tre måneder efter. Og tiden, en medarbejder sparer på et notat, kan bruges på en borger. Det er en god grund til at gå på arbejde.',
      'Jeg arbejder med AI-løsninger fra idé til drift. Sammen med ADHD-foreningen har jeg afdækket behovene, skrevet kravspecifikationen til et transskriptionsværktøj og arbejder på en vidensassistent bygget på foreningens egen viden. På Københavns Universitet har jeg været med i CRAFT om ansvarlig brug af generativ AI og skrevet indstillinger til ledelsen. Jeg bygger også selv værktøjer med Claude, ChatGPT og Copilot, så jeg kender begrænsningerne indefra.',
      'Jeg er cand.it. i IT, Læring og Organisatorisk Omstilling fra Aalborg Universitet og har en bachelor i pædagogik fra KU med valgfag i projektledelse. Mit speciale handlede om at implementere et nyt LMS på DTU. AI-forordningen og GDPR er en fast del af min undervisning: det skal være let at gøre det rigtige.',
      'Jeg har arbejdet seks år i en stor offentlig organisation. Som fællestillidsrepræsentant for omkring 150 AC-medarbejdere kender jeg beslutningsveje, ledelsesdialog og forandringer, der skal forankres, før de virker. Og jeg er god til at oversætte tekniske muligheder til noget, en sagsbehandler kan bruge dagen efter.',
      'I søger en makker til jeres digitaliseringskonsulent. Det vil jeg meget gerne være. Jeg glæder mig til at høre fra jer.'
    ],
    note: 'Denne ansøgning er (selvfølgelig) udarbejdet med AI som sparringspartner til idéudvikling og korrekturlæsning.'
  },
  match: [
    { t: 'Viden om generativ AI og sprogmodeller', i: 'spark', e: ['79 workshops og webinarer for 3.593 deltagere', 'Med i de fleste af KU\u2019s AI-processer, bl.a. CRAFT', 'Bruger ChatGPT, Claude, Copilot og NotebookLM dagligt'] },
    { t: 'Praktisk erfaring med AI-løsninger', i: 'monitor', e: ['Kravspec til transskription og vidensassistent, ADHD-foreningen', 'Bygger egne AI-tutorer og agenter', 'Ni sites og værktøjer bygget med AI'] },
    { t: 'AI-forordningen og GDPR', i: 'shield', e: ['Fast del af mine workshops', 'Hvad må man lægge ind, og hvorfor', 'Data og sikkerhed i leverandørvalg'] },
    { t: 'Projektledelse', i: 'route', e: ['Valgfag i projektledelse, CBS', 'Speciale: implementering af nyt LMS på DTU', 'Har bygget egne systemer til PRINCE2 og BPMN'] },
    { t: 'Lytte- og dialogevner', i: 'ear', e: ['Fællestillidsrepræsentant for omkring 150', 'Behovsafdækning med medarbejdere og ledelse', 'Pædagogisk uddannet'] },
    { t: 'Formidle AI til ledere og medarbejdere', i: 'share', e: ['Workshops fra 30 minutter til halve dage', 'Tutorials, guides og video', 'Dansk og engelsk'] },
    { t: 'Workshops og behovsafdækning', i: 'users', e: ['Deltagerne arbejder med egne opgaver', 'Kommuner, faglige organisationer og virksomheder', 'Fra behov til krav hos ADHD-foreningen'] },
    { t: 'Store offentlige organisationer', i: 'bulb', e: ['Seks år på Københavns Universitet', 'Indstillinger til ledelsen', 'Ledelsesdialog som tillidsvalgt'] }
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
  sitesLead: 'Mine firmaer, værktøjer og sites. De fleste er bygget med AI. Jeg bruger selv det, jeg underviser i.',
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
    { n: 'Vidensassistent for ADHD-foreningen', p: 'Behovsafdækning og kravspec til AI-løsninger.', icon: 'ear', mark: 'ADHD', u: 'https://adhd.dk', d: 'adhd.dk' },
    { n: 'CRAFT, Københavns Universitet', p: 'Ansvarlig brug af generativ AI i undervisningen.', logo: 'org/ku.png', u: '' },
    { n: 'PRINCE2- og BPMN-system', p: 'Mine egne AI-understøttede projektværktøjer.', icon: 'route', mark: 'PM', u: 'https://xn--kasperbergstrm-2qb.dk/ruc/prince/', d: 'kasperbergstrøm.dk/ruc/prince' }
  ],
  contact: {
    h: 'Lad os tage en kop kaffe.',
    p: 'Jeg bor tæt på, så en snak på Rådhuset er hurtigt aftalt. Jeg kan tiltræde 1. marts 2027.',
    phone: '+45 24 42 54 25', tel: '+4524425425', mail: 'kasper@ai-workshop.dk', web: 'ai-workshop.dk'
  },
  foot: ['Kasper Bergstrøm · Amager, København', 'Lavet til Hvidovre Kommune, december 2026']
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
