/* Indhold til /kp. Hjælpefunktioner som i itu/js/content.js. */
const IMG = window.IMG_BASE || '../itu/img/';
const C = {
  name: 'Kasper Bergstrøm',
  initials: 'KB',
  /* KP beder om ansøgninger uden profilbillede. Sæt til true for at vise portrættet. */
  photo: false,
  job: 'Projektleder til Forretnings-IT',
  to: 'Ansøgning til Københavns Professionshøjskole',
  short: 'KP',
  appH: 'I lærer, mens I gør det. Det gør jeg også.',
  h1: ['AI fra pilot', 'til hverdag.', 'Med brugerne.'],
  lead: 'Jeg har lært 3.593 medarbejdere og ledere at bruge generativ AI. Nu vil jeg lede de projekter, der får løsningerne helt ind i hverdagen på KP.',
  badge: ['AI-specialist og e-læringskonsulent', 'Københavns Universitet siden 2020'],
  stats: [
    { n: 79, l: 'AI-workshops og webinarer' },
    { n: 3593, l: 'deltagere' },
    { n: 8, l: 'år med digitale løsninger på universiteter' },
    { n: 9, l: 'sites og værktøjer, de fleste bygget med AI' }
  ],
  rolesH: 'Ét opslag. To stillinger.',
  roles: [
    { k: 'AI og data', tag: 'Mit førstevalg', i: 'spark', e: ['79 AI-workshops for 3.593 deltagere', 'Kravspecifikation til AI-løsninger', 'AI-forordningen og GDPR i al undervisning'] },
    { k: 'Digital læring', tag: 'Passer også', i: 'cap', e: ['Superbruger og projektdeltager i Canvas på KU', 'Speciale: nyt LMS på DTU', 'Tæt på undervisere og studerende siden 2018'] }
  ],
  facts: [
    'Har lært 3.593 medarbejdere og ledere at bruge generativ AI',
    'Har taget en AI-løsning fra behov til kravspecifikation og leverandør',
    'Otte år med digitale løsninger til undervisere og studerende',
    'Underviser i AI-forordningen, GDPR og hvad man må lægge ind'
  ],
  letter: {
    to: 'Til Birgitte Basse Gade, leder af Forretnings-IT',
    p: [
      'Kære Birgitte Basse Gade',
      'Jeg søger stillingen som projektleder med fokus på AI og data. Den brede digitale stilling ligger også tæt på det, jeg laver i dag, så jeg er åben for begge.',
      'I skriver, at I lærer, mens I gør det. Sådan arbejder jeg også. Jeg har holdt 79 workshops og webinarer om generativ AI for 3.593 deltagere, og de starter altid med deltagernes egne opgaver: prøv, reflektér, justér. Men når jeg pakker sammen efter tre timer, er det op til andre at få det til at hænge ved. Jeres stilling handler om netop den del: at afprøve AI-løsninger og få dem helt ind i hverdagen.',
      'Derfor KP. I uddanner lærere, pædagoger, sygeplejersker og socialrådgivere. Når en løsning virker hos jer, giver den tid tilbage til dem, der underviser, og de studerende tager gode vaner med ud i praksis.',
      'Jeg arbejder med AI-løsninger fra behov til drift. Sammen med ADHD-foreningen har jeg afdækket behovene, skrevet kravspecifikationen til et transskriptionsværktøj og arbejder på en vidensassistent bygget på foreningens egen viden. Det er et AI-fundament i lille skala: Hvilke data må løsningen bruge? Hvordan beskytter vi dem? Og hvordan kommer den ind i hverdagen? På Københavns Universitet har jeg været med i CRAFT om ansvarlig brug af generativ AI og skrevet indstillinger til ledelsen.',
      'Projektledelsen har jeg både fra uddannelsen og fra praksis: valgfag i projektledelse på CBS, en cand.it. i IT, Læring og Organisatorisk Omstilling og et speciale om at implementere et nyt LMS på DTU. Mine egne produkter bygger jeg i korte forløb og retter til efter brugernes feedback. StemplerInd startede som mit eget behov på KU og er i dag et produkt.',
      'Jeg har arbejdet otte år på universiteter, seks af dem på Københavns Universitet. Jeg er vant til at stå mellem undervisere, studerende, administration, it og leverandører. Som fællestillidsrepræsentant for omkring 150 AC-medarbejdere kender jeg beslutningsveje og forandringer, der skal forankres, før de virker.',
      'Jeg vil meget gerne fortælle mere til en samtale.'
    ],
    note: 'Denne ansøgning er (selvfølgelig) udarbejdet med AI som sparringspartner til idéudvikling og korrekturlæsning.'
  },
  match: [
    { t: 'Projektledelse, gerne agilt', i: 'route', e: ['Valgfag i projektledelse, CBS', 'Egne produkter bygget i korte forløb', 'Har bygget egne systemer til PRINCE2 og BPMN'] },
    { t: 'Fra pilot til drift', i: 'target', e: ['Speciale: implementering af nyt LMS på DTU', 'StemplerInd: fra eget behov til produkt', 'Nye værktøjer taget i brug på KU siden 2020'] },
    { t: 'Afprøve og indføre AI-løsninger', i: 'spark', e: ['Kravspec til transskription og vidensassistent, ADHD-foreningen', 'Med i CRAFT om generativ AI på KU', 'Bygger egne AI-tutorer og agenter'] },
    { t: 'Data og sikkerhed fra start', i: 'shield', e: ['AI-forordningen og GDPR er fast del af mine workshops', 'Hvad må man lægge ind, og hvorfor', 'Data og sikkerhed i leverandørvalg'] },
    { t: 'Brugerbehov og brugertest', i: 'ear', e: ['Behovsafdækning med medarbejdere og ledelse', 'Retter til efter feedback fra deltagerne', 'Pædagogisk uddannet'] },
    { t: 'Workshops', i: 'users', e: ['79 workshops og webinarer', 'Deltagerne arbejder med egne opgaver', 'Fra 30 minutter til halve dage'] },
    { t: 'Leverandører, udviklere og brugere', i: 'share', e: ['Står til daglig mellem undervisere, administration og it', 'Fra behov til krav til leverandør', 'Fællestillidsrepræsentant for omkring 150'] },
    { t: 'Større uddannelsesorganisation', i: 'cap', e: ['Seks år på Københavns Universitet', 'To år på Syddansk Universitet', 'Kunder: ITU, DTU, RUC og Aarhus Universitet'] }
  ],
  flowH: 'Sådan får jeg en løsning i brug',
  flowLead: 'Fem trin. Tryk på et.',
  flow: [
    { k: 'Behov', i: 'ear', d: 'Jeg spørger dem, der skal bruge løsningen.', x: 'ADHD-foreningen: behov afdækket i hele organisationen.' },
    { k: 'Data', i: 'layers', d: 'Hvilke data må løsningen bruge? Det afgør vi først.', x: 'Fast punkt i mine workshops: Hvad må man lægge ind?' },
    { k: 'Pilot', i: 'spark', d: 'Lille, hurtig og med rigtige opgaver.', x: 'StemplerInd startede som mit eget behov på KU.' },
    { k: 'Brugertest', i: 'users', d: 'Studerende og medarbejdere prøver. Vi retter til.', x: '79 workshops efter samme opskrift: prøv, reflektér, justér.' },
    { k: 'Hverdag', i: 'check', d: 'Udrulning, oplæring og opfølgning i praksis.', x: 'Nye værktøjer taget i brug på KU siden 2020.' }
  ],
  flowBar: 'Sikkerhed og stabil drift er med fra første trin',
  quote: ['Vi lærer, mens vi gør det.', 'Fra jeres opslag. Sådan er mine workshops også bygget.'],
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
    { n: 'StemplerInd', u: 'https://stemplerind.dk', d: 'stemplerind.dk', img: 'stemplerind', p: 'Tidsregistrering med NFC ved døren.' },
    { n: 'Plejer', u: 'https://plejer.dk', d: 'plejer.dk', img: 'plejer', p: 'NFC-mærker, der husker hjemmets opgaver.' },
    { n: 'Round QR', u: 'https://roundqr.dk', d: 'roundqr.dk', img: 'roundqr', p: 'Gratis generator til runde QR-koder.' },
    { n: 'AI Workshop', u: 'https://ai-workshop.dk', d: 'ai-workshop.dk', img: 'aiworkshop', p: 'Mit firma. Hands-on AI-workshops.' },
    { n: 'universitetspædagogik.dk', u: 'https://universitetspædagogik.dk', d: 'universitetspædagogik.dk', img: 'univ', p: 'Videnssite om universitetspædagogik og AI.' },
    { n: 'PixelLearning', u: 'https://pixellearning.dk', d: 'pixellearning.dk', img: 'pixellearning', p: 'Små læringsspil i browseren.' }
  ],
  projects: [
    { n: 'Vidensassistent for ADHD-foreningen', p: 'Behovsafdækning og kravspec til AI-løsninger.', icon: 'ear', mark: 'ADHD', u: 'https://adhd.dk', d: 'adhd.dk' },
    { n: 'CRAFT, Københavns Universitet', p: 'Ansvarlig brug af generativ AI i undervisningen.', logo: 'org/ku.png', u: '' },
    { n: 'PRINCE2- og BPMN-system', p: 'Mine egne AI-understøttede projektværktøjer.', icon: 'route', mark: 'PM', u: 'https://xn--kasperbergstrm-2qb.dk/ruc/prince/', d: 'kasperbergstrøm.dk/ruc/prince' }
  ],
  contact: {
    h: 'Skal vi tage en snak?',
    p: 'Tagensvej er en cykeltur fra Amager. Jeg kan starte 1. marts 2027.',
    phone: '+45 24 42 54 25', tel: '+4524425425', mail: 'kasper@ai-workshop.dk', web: 'ai-workshop.dk'
  },
  foot: ['Kasper Bergstrøm · Amager, København', 'Lavet til Københavns Professionshøjskole, december 2026']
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
