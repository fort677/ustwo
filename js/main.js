/* Us Two landing page: mood demo, open-when letters, theme switcher.
   The faces are drawn the same way as in the app (app.js). */
(() => {
  const $ = s => document.querySelector(s);

  /* ---------- faces ---------- */
  const INK = '#2a0b16';
  const st = `stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const dot = (x, y, r = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
  const hp = (cx, cy, s, f) => `<path d="M${cx} ${cy + 4 * s}C${cx - 9 * s} ${cy - 2 * s} ${cx - 4 * s} ${cy - 9 * s} ${cx} ${cy - 3 * s}C${cx + 4 * s} ${cy - 9 * s} ${cx + 9 * s} ${cy - 2 * s} ${cx} ${cy + 4 * s}Z" fill="${f}"/>`;
  const EYES = {
    dot: dot(36, 44) + dot(64, 44),
    happy: `<path d="M30 46q6-8 12 0M58 46q6-8 12 0" ${st}/>`,
    heart: hp(36, 44, 1.4, '#b0002a') + hp(64, 44, 1.4, '#b0002a'),
    closed: `<path d="M30 45q6 5 12 0M58 45q6 5 12 0" ${st}/>`,
    lidded: `<path d="M29 42h14M57 42h14" ${st}/>` + dot(36, 46, 3.5) + dot(64, 46, 3.5),
    up: dot(39, 39) + dot(67, 39),
    sad: dot(36, 46) + dot(64, 46) + `<path d="M28 38l12-5M72 38l-12-5" ${st}/>`,
    angry: dot(36, 46) + dot(64, 46) + `<path d="M28 34l14 6M72 34l-14 6" ${st}/>`
  };
  const MOUTH = {
    smile: `<path d="M34 62q16 16 32 0" ${st}/>`,
    big: `<path d="M32 60q18 24 36 0z" fill="${INK}"/>`,
    frown: `<path d="M36 72q14-12 28 0" ${st}/>`,
    flat: `<path d="M38 68h24" ${st}/>`,
    wavy: `<path d="M34 68q4-5 8 0t8 0t8 0t8 0" ${st}/>`,
    o: `<ellipse cx="50" cy="68" rx="5" ry="6" fill="${INK}"/>`,
    tongue: `<path d="M34 62q16 16 32 0" ${st}/><path d="M45 68q5 12 10 0z" fill="#ff5d7a"/>`
  };
  const EXTRA = {
    blush: `<circle cx="25" cy="58" r="6.5" fill="#ff3d6e" opacity=".35"/><circle cx="75" cy="58" r="6.5" fill="#ff3d6e" opacity=".35"/>`,
    tear: `<path d="M68 52q5 9 0 12q-5-3 0-12z" fill="#d6f0ff" stroke="${INK}" stroke-width="1.5"/>`,
    sweat: `<path d="M79 28q5 8 0 10q-5-2 0-10z" fill="#d6f0ff" stroke="${INK}" stroke-width="1.5"/>`
  };

  // [key, label, colour, eyes, mouth, extra, partner's mood, partner's reply]
  const MOODS = [
    ['happy', 'Happy', '#ffc533', 'happy', 'big', '', 'loved', 'Your smile is my favourite notification.'],
    ['loved', 'In love', '#ff7a9a', 'heart', 'smile', 'blush', 'loved', 'Stop it, I\'m blushing. I love you more.', 'Feeling loved', 'Aww. You know I\'ve got you, always.'],
    ['playful', 'Playful', '#3cc6a0', 'dot', 'tongue', '', 'playful', 'Uh oh. Tic-tac-toe? Loser plans the next date.'],
    ['missing', 'Missing you', '#a493ff', 'up', 'o', '', 'missing', 'Come here then. Video call in 5?', '', 'Come over then. I\'ll bring the snacks.'],
    ['hug', 'Need a hug', '#f5a3c7', 'closed', 'smile', 'blush', 'hug', 'Sending the biggest, tightest hug.'],
    ['sad', 'Sad', '#5b8def', 'sad', 'frown', 'tear', 'hug', 'I\'m here. Want to talk, or just company?'],
    ['tired', 'Tired', '#b2aecb', 'closed', 'flat', '', 'loved', 'Abeg go and sleep. I\'ll text you first thing.'],
    ['stressed', 'Stressed', '#ff9f43', 'dot', 'wavy', 'sweat', 'hug', 'Breathe. One thing at a time. You\'ve got this.'],
    ['angry', 'Angry', '#c0392b', 'angry', 'frown', '', 'missing', 'Okay. Tell me what happened, I\'m listening.'],
    ['bored', 'Bored', '#7fb7a4', 'lidded', 'flat', '', 'playful', 'Would you rather: cook together, or order in and lie on the floor?']
  ];
  const MOOD = {};
  MOODS.forEach(([k, l, c, e, m, x, p, r, fl, fr]) => (MOOD[k] = { k, l, c, e, m, x, p, r, fl: fl || l, fr: fr || r }));
  let WHO = 'couple';
  const lab = m => WHO === 'friends' ? m.fl : m.l;
  const said = m => WHO === 'friends' ? m.fr : m.r;
  MOOD.none = { k: 'none', l: 'No check-in yet', c: '#e3cfd6', e: 'dot', m: 'flat' };

  const face = k => {
    const m = MOOD[k] || MOOD.none;
    return `<svg viewBox="0 0 100 100" width="100" height="100" role="img" aria-label="${m.l}"><circle cx="50" cy="50" r="40" fill="${m.c}"/><ellipse cx="37" cy="30" rx="13" ry="7" fill="#fff" opacity=".3"/>${EYES[m.e]}${MOUTH[m.m]}${m.x ? EXTRA[m.x] : ''}</svg>`;
  };

  const faceMe = $('#faceMe'), faceThem = $('#faceThem'), reply = $('#reply'), moods = $('#moods');
  let timer;

  const setFace = (el, k) => {
    el.innerHTML = face(k);
    el.classList.remove('pop');
    void el.offsetWidth; // restart the pop animation
    el.classList.add('pop');
  };

  const drawMoods = () => {
    const cur = moods.querySelector('[aria-pressed="true"]')?.dataset.mood;
    moods.innerHTML = MOODS.map(([k]) => `<button type="button" data-mood="${k}" aria-pressed="${k === cur}">${face(k)}${lab(MOOD[k])}</button>`).join('');
  };
  drawMoods();
  $('#who').addEventListener('click', e => {
    const b = e.target.closest('button[data-who]');
    if (!b) return;
    WHO = b.dataset.who;
    $('#who').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#themCap').textContent = WHO === 'friends' ? 'Your friend' : 'Your person';
    drawMoods();
    const cur = moods.querySelector('[aria-pressed="true"]');
    if (cur) reply.textContent = said(MOOD[cur.dataset.mood]);
  });
  faceMe.innerHTML = face('none');
  faceThem.innerHTML = face('happy');

  moods.addEventListener('click', e => {
    const b = e.target.closest('button[data-mood]');
    if (!b) return;
    const m = MOOD[b.dataset.mood];
    moods.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    setFace(faceMe, m.k);
    clearTimeout(timer);
    reply.textContent = 'typing…';
    timer = setTimeout(() => {
      setFace(faceThem, m.p);
      reply.textContent = said(m);
    }, 900);
  });

  /* ---------- open-when letters ---------- */
  const LETTERS = [
    { when: "you're sad", seal: '#5b8def', body: "My love,\nWhatever it is, it won't feel like this forever. Lie down, drink some water, and call me. I'll stay on the line as long as you need.\nYours, always" },
    { when: 'you miss me', seal: '#a493ff', body: "Hi you,\nClose your eyes and remember the last time I laughed at your joke even though it wasn't funny. I'm counting down too.\nSee you soon" },
    { when: "you can't sleep", seal: '#b2aecb', body: "Sleepyhead,\nPut the phone down after this. Three slow breaths. Think of our next date and what you'll wear. I'm right here in the morning.\nGoodnight" },
    { when: "it's your birthday", seal: '#ffc533', body: "Happy birthday!\nAnother year of you is the best gift I could get. Check the love jar today. I may have filled it up.\nWith all my heart" }
  ];
  const envSvg = c => `<svg viewBox="0 0 200 130" aria-hidden="true"><rect x="4" y="8" width="192" height="118" rx="10" fill="var(--paper)" stroke="var(--line)" stroke-width="3"/><path d="M8 14l92 64 92-64" fill="none" stroke="var(--line)" stroke-width="3" stroke-linejoin="round"/><path d="M8 122l70-50M192 122l-70-50" stroke="var(--line)" stroke-width="3"/><path d="M100 92C86 82 84 72 91 68c4-2 7 0 9 3 2-3 5-5 9-3 7 4 5 14-9 24z" fill="${c}"/></svg>`;

  const envWrap = $('#envelopes'), paper = $('#paper');
  envWrap.innerHTML = LETTERS.map((l, i) => `<button class="env" type="button" data-i="${i}" aria-expanded="false" aria-controls="paper">${envSvg(l.seal)}<span>Open when ${l.when}</span></button>`).join('');

  const closePaper = () => {
    paper.hidden = true;
    envWrap.querySelectorAll('.env').forEach(x => x.setAttribute('aria-expanded', 'false'));
  };
  envWrap.addEventListener('click', e => {
    const b = e.target.closest('.env');
    if (!b) return;
    if (b.getAttribute('aria-expanded') === 'true') { closePaper(); return; }
    const l = LETTERS[b.dataset.i];
    envWrap.querySelectorAll('.env').forEach(x => x.setAttribute('aria-expanded', x === b));
    $('#paperWhen').textContent = 'Open when ' + l.when;
    $('#paperBody').textContent = l.body;
    paper.hidden = false;
    paper.style.animation = 'none'; void paper.offsetWidth; paper.style.animation = '';
    paper.focus({ preventScroll: true });
    paper.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  });
  $('#paperClose').addEventListener('click', () => {
    const open = envWrap.querySelector('[aria-expanded="true"]');
    closePaper();
    if (open) open.focus();
  });

  /* ---------- themes (from the app's skins.js) ---------- */
  const SK = window.US_SKINS;
  const sw = $('#swatches'), now = $('#themeNow');
  if (SK) {
    const list = SK.list;
    sw.innerHTML = Object.keys(list).map(k => {
      const t = list[k];
      return `<button class="sw" type="button" data-skin="${k}" aria-pressed="false"><span class="chips">${t.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span>${t.name}</button>`;
    }).join('');
    const mark = () => {
      const cur = SK.current();
      sw.querySelectorAll('.sw').forEach(b => b.setAttribute('aria-pressed', b.dataset.skin === cur));
      now.textContent = 'Showing: ' + list[cur].name;
    };
    sw.addEventListener('click', e => {
      const b = e.target.closest('.sw');
      if (!b) return;
      SK.apply(b.dataset.skin);
      mark();
    });
    mark();
  }
})();
