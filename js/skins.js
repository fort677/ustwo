/* Us Two — themes, shared by the landing page and the app.
   Each theme sets colours, a heading font, a header picture and a page background.
   Pink is the default and uses the colours written in each page's CSS. */
window.US_SKINS = (() => {
  const svg = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const heart = (x, y, s, fill, op) => `<path transform='translate(${x} ${y}) scale(${s})' d='M0 7C-9 0-10-6-6-8.5-3-10.4-1-8.5 0-7 1-8.5 3-10.4 6-8.5 10-6 9 0 0 7z' fill='${fill}' opacity='${op}'/>`;
  const spark = (x, y, s, fill, op) => `<path transform='translate(${x} ${y}) scale(${s})' d='M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10z' fill='${fill}' opacity='${op}'/>`;

  const decoPink = `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='160'>${heart(40, 40, 1.6, '#ff7a9a', .5)}${heart(130, 110, 1, '#ffc533', .55)}${heart(220, 34, 1.2, '#fff', .18)}${heart(290, 120, 2, '#ff7a9a', .35)}${heart(84, 132, .8, '#fff', .25)}${heart(180, 70, .7, '#ffd7e1', .4)}</svg>`;

  const decoDark = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='150'><g fill='none' stroke='#ff7a9a' stroke-width='1.6' opacity='.45'><path d='M50 58C38 49 37 41 42 38c4-2 7 0 8 2 1-2 4-4 8-2 5 3 4 11-8 20z'/><path d='M226 112c-9-7-10-13-6-15 3-1.5 5 0 6 1.5 1-1.5 3-3 6-1.5 4 2 3 8-6 15z'/></g>${heart(150, 40, .7, '#ff7a9a', .35)}${heart(270, 46, .5, '#fff', .3)}${heart(100, 120, .5, '#fff', .2)}</svg>`;

  const decoWhite = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='140'><g fill='#fff' opacity='.12'>${[...Array(8)].map((_, r) => [...Array(13)].map((_, c) => `<circle cx='${c * 20 + (r % 2) * 10}' cy='${r * 20}' r='1.6'/>`).join('')).join('')}</g>${heart(200, 80, 2.2, '#ff7a9a', .9)}</svg>`;

  const decoLav = (() => {
    const sprig = (x, y, r) => `<g transform='translate(${x} ${y}) rotate(${r})'><path d='M0 0V-70' stroke='#9fd3a8' stroke-width='2' opacity='.6'/>${[...Array(7)].map((_, i) => `<ellipse cx='${i % 2 ? 4 : -4}' cy='${-18 - i * 8}' rx='4' ry='6.5' fill='${i % 3 ? '#c9a7ff' : '#e6d4ff'}' opacity='.85' transform='rotate(${i % 2 ? 25 : -25} ${i % 2 ? 4 : -4} ${-18 - i * 8})'/>`).join('')}</g>`;
    return `<svg xmlns='http://www.w3.org/2000/svg' width='360' height='180'>${sprig(40, 180, -12)}${sprig(60, 185, 6)}${sprig(300, 180, 10)}${sprig(318, 190, -6)}${spark(170, 50, .7, '#fff', .4)}${spark(240, 120, .5, '#ffc8e1', .6)}</svg>`;
  })();

  const decoRose = `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='160'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#fff1d6'/><stop offset='.5' stop-color='#e8c07d'/><stop offset='1' stop-color='#c99a52'/></linearGradient></defs>${spark(40, 40, 1.4, 'url(#g)', .9)}${spark(120, 120, .8, 'url(#g)', .8)}${spark(210, 50, 1, '#fff', .35)}${spark(285, 110, 1.7, 'url(#g)', .85)}${spark(250, 20, .5, '#fff', .5)}<circle cx='80' cy='90' r='2' fill='#fff1d6' opacity='.7'/><circle cx='170' cy='140' r='1.6' fill='#fff1d6' opacity='.6'/></svg>`;

  const decoNight = `<svg xmlns='http://www.w3.org/2000/svg' width='420' height='200'><g fill='#fff'>${[[20, 30, 1.2], [70, 150, .8], [110, 60, 1.4], [160, 120, .9], [200, 25, 1], [240, 170, 1.2], [60, 90, .7], [150, 180, .6], [190, 80, .8]].map(([x, y, r]) => `<circle cx='${x}' cy='${y}' r='${r}' opacity='.7'/>`).join('')}</g>${spark(130, 32, .6, '#ffe08a', .9)}${spark(30, 120, .45, '#ffa8c5', .9)}<g transform='translate(350 100)'><circle r='52' fill='#ffe08a'/><circle cx='22' cy='-14' r='48' fill='#080c22'/><circle cx='-28' cy='12' r='5' fill='#e8c86a' opacity='.6'/></g></svg>`;

  const S = {
    pink: { name: 'Pink', sw: ['#7a1240', '#fff4f6', '#ff7a9a'], deco: decoPink, decoFit: 'repeat' },
    dark: {
      name: 'Dark', dark: true,
      sw: ['#0a090b', '#121014', '#ff7a9a'], deco: decoDark, decoFit: 'repeat',
      v: { bg: '#121014', ink: '#f3eef2', mute: '#a99fa8', card: '#1c191e', line: '#332d35', berry: '#0a090b', pri: '#ff7a9a', onpri: '#1a0a12', sun: '#ffc533', blush: '#241d24', paper: '#211c22', subc: '#e8c9d3' },
      body: 'radial-gradient(circle at 100% 0,rgba(255,122,154,.10),transparent 45%),#121014'
    },
    white: {
      name: 'White',
      sw: ['#2b2629', '#ffffff', '#ff7a9a'], deco: decoWhite, decoFit: 'right',
      v: { bg: '#ffffff', ink: '#1d1a1c', mute: '#6e676c', card: '#ffffff', line: '#ece6ea', berry: '#2b2629', pri: '#2b2629', onpri: '#ffffff', sun: '#ff9ab3', blush: '#f7f3f5', paper: '#ffffff', subc: '#f3d7e0' },
      body: '#ffffff'
    },
    lavender: {
      name: 'Lavender', font: 'Cormorant+Garamond:wght@600;700', fd: "'Cormorant Garamond',Georgia,serif",
      sw: ['#5b3f8c', '#f6f2fd', '#c9a7ff'], deco: decoLav, decoFit: 'repeat',
      v: { bg: '#f6f2fd', ink: '#2a1f3d', mute: '#74668d', card: '#ffffff', line: '#e4daf5', berry: '#5b3f8c', pri: '#6d4bb0', onpri: '#ffffff', sun: '#ffc8e1', blush: '#efe6fb', paper: '#fffdff', subc: '#e3d4ff' },
      body: 'radial-gradient(#e4daf5 1.1px,transparent 1.5px) 0 0/24px 24px,#f6f2fd'
    },
    rosegold: {
      name: 'Rose gold', font: 'Playfair+Display:wght@600;700', fd: "'Playfair Display',Georgia,serif",
      sw: ['#a35d68', '#fbf3ee', '#e8c07d'], deco: decoRose, decoFit: 'repeat',
      v: { bg: '#fbf3ee', ink: '#3a2420', mute: '#8a665e', card: '#fffaf7', line: '#f0dcd2', berry: '#a35d68', pri: '#a35d68', onpri: '#ffffff', sun: '#e8c07d', blush: '#f7e4dc', paper: '#fffaf6', subc: '#fde6dc' },
      body: 'linear-gradient(160deg,#fdf6f1,#f8ebe4)'
    },
    midnight: {
      name: 'Midnight blue', dark: true,
      sw: ['#080c22', '#0e1430', '#ffa8c5'], deco: decoNight, decoFit: 'right',
      v: { bg: '#0e1430', ink: '#eef0ff', mute: '#a3a9cf', card: '#161d3f', line: '#2a3366', berry: '#080c22', pri: '#ffa8c5', onpri: '#0e1430', sun: '#ffe08a', blush: '#1a2250', paper: '#18204a', subc: '#c9cff5' },
      body: 'radial-gradient(rgba(255,255,255,.35) .8px,transparent 1.2px) 0 0/46px 46px,radial-gradient(rgba(255,255,255,.18) .8px,transparent 1.2px) 23px 23px/46px 46px,#0e1430'
    }
  };
  for (const k in S) S[k].decoUrl = svg(S[k].deco);

  const KEYS = ['bg', 'ink', 'mute', 'card', 'line', 'berry', 'pri', 'onpri', 'sun', 'blush', 'paper', 'subc'];
  const PROPS = [...KEYS.map(k => '--' + k), '--fd', '--fh', '--topbg', '--bodybg'];
  const STORE = 'ust-skin';
  function apply(key) {
    const t = S[key] || S.pink, r = document.documentElement.style;
    PROPS.forEach(p => r.removeProperty(p));
    r.removeProperty('color-scheme');
    document.documentElement.dataset.skin = S[key] ? key : 'pink';
    const band = t.v ? t.v.berry : 'var(--berry)';
    r.setProperty('--topbg', t.decoFit === 'right'
      ? `${t.decoUrl} var(--decopos,right -10px center)/auto var(--decor,120%) no-repeat, ${band}`
      : `${t.decoUrl} var(--decotpos,0 0)/auto var(--decoh,100%) var(--decorep,repeat-x), ${band}`);
    if (t.v) {
      KEYS.forEach(k => t.v[k] && r.setProperty('--' + k, t.v[k]));
      if (t.fd) r.setProperty('--fd', t.fd);
      r.setProperty('--bodybg', t.body || t.v.bg);
      r.setProperty('color-scheme', t.dark ? 'dark' : 'light');
    }
    if (t.font && !document.getElementById('font-' + key)) {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'font-' + key;
      l.href = `https://fonts.googleapis.com/css2?family=${t.font}&display=swap`; document.head.append(l);
    }
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t.sw[0];
    try { localStorage.setItem(STORE, key) } catch (_) {}
  }
  let saved = 'pink'; try { saved = localStorage.getItem(STORE) || 'pink' } catch (_) {}
  apply(saved);
  return { list: S, apply, current: () => document.documentElement.dataset.skin || 'pink' };
})();
