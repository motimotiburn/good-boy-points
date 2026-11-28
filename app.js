/* ====== 1. ВСТАВЬ СВОИ ДАННЫЕ (Supabase → Project Settings → API) ====== */
const SUPABASE_URL = 'https://ctmoljmhvkaihgohudwc.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0bW9sam1odmthaWhnb2h1ZHdjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2ODcwNzAsImV4cCI6MjExMTI2MzA3MH0.J11QRhdFxEBRADAA3Nc9NKoCtyT2cyzMxFKWFokui-g';
/* ======================================================================= */

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const $ = s => document.querySelector(s);
let balance = 0, skins = [], mode = 'add';

/* ---------- пиксель-арт ---------- */
function px(rows, pal, mirror = false, oy = 0, ox = 0) {
  let out = '';
  rows.forEach((r, y) => {
    const row = mirror ? r + [...r].reverse().join('') : r;
    for (let x = 0; x < row.length;) {
      const ch = row[x], c = pal[ch]; let n = 1;
      while (x + n < row.length && row[x + n] === ch) n++;
      if (c) out += `<rect x="${x + ox}" y="${y + oy}" width="${n + 0.02}" height="1.02" fill="${c}"/>`;
      x += n;
    }
  });
  return out;
}
const BARS_PAL = {
  K: '#4a3b45', W: '#fffafa', S: '#f6e6ec', D: '#e8d0da', G: '#a9929f',
  P: '#ffb8cb', N: '#8c7480',
  E: '#3b2433', I: '#8e4468', J: '#d9779a', H: '#ffffff', R: '#ffd9e3'
};
const BARS = [
  "................................................................",
  "................................................................",
  "................................................................",
  "................................................................",
  "................................................................",
  "................................................................",
  "...........KKKK..............................KKKK...............",
  "..........KWWWWK............................KWWWWK..............",
  ".........KWWPPWWK........KKKKKKKKKK........KWWPPWWK.............",
  "........KWWPPPPWWKKKKKKKKWWWWWWWWWWKKKKKKKKWWPPPPWWK............",
  ".......KWWPPPPPPWWWWWWWWWWWWWWWWWWWWWWWWWWWWPPPPPPWWK...........",
  ".......KWWPPPPPPWWWWWWWWWWWWWWWWWWWWWWWWWWWWPPPPPPWWK...........",
  ".......KWWPPPPPPWWWWWWGGWWWWWWWWGGWWWWWWWWWWPPPPPPWWK...........",
  ".......KWWWWWWWWWWWWWWWWWWWGGWWWWWWWWWWWWWWWWWWWWWWWK...........",
  ".......KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWGGWWWWWWWWWWWWWK...........",
  ".......KWWWWWWWWWWWGGWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK...........",
  ".......KWWWWWWWWWWWWWWWWWWGWWWGWWWWWWWWWWWWWWWWWWWWWK...........",
  ".......KWWWWWGGWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK...........",
  ".......KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWGGWWWWWK...........",
  ".......KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK...........",
  ".......KWWWWWWWWWKWWKKKKWWWWWWWWWWWWKKKKWWKWWWWWWWWWK...........",
  ".......KWWWWWWWWWKWEEEEEEWWWWWWWWWWEEEEEEWKWWWWWWWWWK...........",
  ".......KWWGGWWWWWWEEHHEEEWWWWWWWWWWEEEHHEEWWWWWWWWWWK...........",
  "........KWWWWWWWWWEEHHEEEWWWWWWWWWWEEEHHEEWWWWWWWWWK............",
  "........KWWWWWWWWWEEEEEEEWWWWWWWWWWEEEEEEEWWWWWWGGWK............",
  "........KWWWWWWWWWEIIIIIIWWWWWWWWWWIIIIIIEWWWWWWWWWK............",
  ".........KSSWWWWWWWIJJRJIWWWWWWWWWWIJRJJIWWWWWWWSSK.............",
  ".........KSSWWWWWWWWIIIIWWWWWWWWWWWWIIIIWWWWWWWWSSK.............",
  "..........KSSWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWSSK..............",
  "...........KSSWWWWWWWWWWWWWWNNNNWWWWWWWWWWWWWWSSK...............",
  "............KSSWWWWWWWWWWWWWWNNWWWWWWWWWWWWWWSSK................",
  "..............KSSSSSSSSSSSSSSKKSSSSSSSSSSSSSSK..................",
  "................KSSSSSSSSSSKKSSKKSSSSSSSSSSK....................",
  "..................KSSSSSSSSSSSSSSSSSSSSSSK......................",
  "...................KKKKKKKKKKKKKKKKKKKKKK.......................",
  "..................KDDDDDDDDDDDDDDDDDDDDDDK......................",
  ".................KWWWWWDDDDDDDDDDDDDDWWWWWK.....................",
  ".................KWWWWWWWWWWWWWWWWWWWWWWWWK.....................",
  "................KWWWGGWWWWWWWWWWWWWWWWWWWWWK....................",
  "................KWWWGWWWWWWWWWWWWWWWGGWWWWWK....................",
  "...............KWWWWWWWWWWWWWWWWWWWWWGWWWWWWK...................",
  "...............KWWWWWWWWWWWWWWWWGGWWWWWWWWWWK...................",
  "..............KWWWWWWWWGGWWWWWWWWWWWWWWWWWWWWK..................",
  "..............KWWWWWWWWWWWWWWDDWWWWWWWWWWWWWWK..................",
  ".............KWWWWWWWWWWWWWWWDDWWWWWWWWWWWWWWWK.................",
  "............KWWWWWWKWWWWWWWWWDDWWWWWWWWWKWWWWWWK................",
  "...........KWWGGWWWKWWWWWWWWWDDWWWWWWWWWKWWGGWWWK...............",
  "...........KSSGSGSSKWGWWWWWWWDDWWWWWWWGWKSSSGSSSK...............",
  "...........KSSSGGSSKWWWWWWWWWDDWWWWWWWWWKSSGSSSSK...............",
  "...........KSSSSSSSKWWWWWWWWWDDWWWWWWWWWKSSSSSSSK...............",
  "............KSSSSSKWWWWWWWWWWDDWWWWWWWWWWKSSSSSK................",
  "............KSSKSSKWWWKWWKWWWDDWWWKWWKWWWKSSKSSK................",
  ".............KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK................."
];
const TAIL = [
  { ox: 43, oy: 33, rows: [
    "...KK.......",
    "..KDDKKK....",
    ".KDDDDDGKK..",
    ".KDDDDDGGK..",
    "..KDDDDGGGK.",
    "...KKKGGWWK.",
    "......KWWWWK",
    "......KWWWWK",
    ".......KWWWK",
    ".......KGGGK",
    ".......KGGGK",
    ".......KGGGK",
    ".......KWWWK",
    "..KK..KWWWWK",
    ".KWWKKGGWWWK",
    "KWWWWWGGGGK.",
    "KWWWWWGGGK..",
    ".KWWWWGGK...",
    "..KKKKKKK..."
] },
  { ox: 43, oy: 25, rows: [
    "........KK...",
    ".......KDDK..",
    "......KDDDDK.",
    "......KDDDDK.",
    ".......KDDDK.",
    ".......KDDDK.",
    ".......KGGGK.",
    ".......KWWWWK",
    ".......KWWWWK",
    "........KWWWK",
    "........KGGGK",
    "........KGGGK",
    "........KGGGK",
    "........KWWWK",
    "........KWWWK",
    "........KWWWK",
    "........KWWWK",
    "........KGGGK",
    "........KGGGK",
    ".......KWGGGK",
    ".......KWWWWK",
    "..KK..KWWWWK.",
    ".KWWKKGGWWK..",
    "KWWWWWGGGGK..",
    "KWWWWWGGGK...",
    ".KWWWWGGK....",
    "..KKKKKKK...."
] },
  { ox: 43, oy: 38, rows: [
    "....KKKK.....",
    "....KDDDKK...",
    "...KDDDDDDK..",
    "....KDDDDWWK.",
    "....KKDDWWWK.",
    "......KWWGGGK",
    ".......KGGGGK",
    ".......KGGGGK",
    "..KK...KWWWWK",
    ".KWWKKKWWWWWK",
    "KWWWWWGGWWWK.",
    "KWWWWWGGGWWK.",
    ".KWWWWGGGGK..",
    "..KKKKKGGK...",
    ".......KK...."
] }
];
const BLINK = { ox: 16, oy: 19, rows: [
    "WWWWWWWWWWW......WWWWWWWWWWW",
    "WWWWWWWWWWW......WWWWWWWWWWW",
    "WWWWWWWWWWW......WWWWWWWWWWW",
    "WWWWWWWWWWW......WWWWWWWWWWW",
    "WWWWWWWWWWW......WWWWWWWWWWW",
    "WKWKKKKKWWW......WWWKKKKKWKW",
    "WWKWWWWWKWW......WWKWWWWWKWW",
    "WWWWWWWWWWW......WWWWWWWWWWW",
    "WWWWWWWWWWW......WWWWWWWWWWW",
    "WWWWWWWWWWW......WWWWWWWWWWW"
] };
const PAW_ROWS = {
  "add": [
    "..............................",
    "..........KKKKKKKKKK..........",
    "........KKWWWWWWWWWWKK........",
    ".......KWWWWWWWWWWWWWWK.......",
    "......KWWWWGGWWWWGGWWWWK......",
    ".....KWWWWGGGGWWGGGGWWWWK.....",
    ".....KWWWWGGGGWWGGGGWWWWK.....",
    ".....KWWWWWGGWWWWGGWWWWWK.....",
    "....KWWWWWWWWWWWWWWWWWWWWK....",
    "....KWWWGGWWWWWWWWWWGGWWWK....",
    "...KWWWGGGGWWWWWWWWGGGGWWWK...",
    "...KWWWWGGGWWGGGGWWGGGWWWWK...",
    "..KWWWWWWWWWGGGGGGWWWWWWWWWK..",
    "..KWWWWWWWWGGGGGGGGWWWWWWWWK..",
    "..KWWWWWWWGGGGGGGGGGWWWWWWWK..",
    "..KWWWWWWGGGGGGGGGGGGWWWWWWK..",
    "..KWWWWWWGGGGGGGGGGGGWWWWWWK..",
    "..KWWWWWWWGGGGGGGGGGWWWWWWWK..",
    "...KWWWWWWWGGGGGGGGWWWWWWWK...",
    "...KWWWWWWWWWWWWWWWWWWWWWWK...",
    "....KWWWWWWWWWWWWWWWWWWWWK....",
    ".....KSSSSSSSSSSSSSSSSSSK.....",
    "......KSSSSSSSSSSSSSSSSK......",
    ".......KKSSSSSSSSSSSSKK.......",
    ".........KKKKKKKKKKKK.........",
    ".............................."
  ],
  "sub": [
  "..............................",
    "..........KKKKKKKKKK..........",
    "........KKWWWWWWWWWWKK........",
    ".......KWWWWWWWWWWWWWWK.......",
    "......KWWWWGGWWWWGGWWWWK......",
    ".....KWWWWGGGGWWGGGGWWWWK.....",
    ".....KWWWWGGGGWWGGGGWWWWK.....",
    ".....KWWWWWGGWWWWGGWWWWWK.....",
    "....KWWWWWWWWWWWWWWWWWWWWK....",
    "....KWWWGGWWWWWWWWWWGGWWWK....",
    "...KWWWGGGGWWWWWWWWGGGGWWWK...",
    "...KWWWWGGGWWGGGGWWGGGWWWWK...",
    "..KWWWWWWWWWGGGGGGWWWWWWWWWK..",
    "..KWWWWWWWWGGGGGGGGWWWWWWWWK..",
    "..KWWWWWWWGGGGGGGGGGWWWWWWWK..",
    "..KWWWWWWGGGGGGGGGGGGWWWWWWK..",
    "..KWWWWWWGGGGGGGGGGGGWWWWWWK..",
    "..KWWWWWWWGGGGGGGGGGWWWWWWWK..",
    "...KWWWWWWWGGGGGGGGWWWWWWWK...",
    "...KWWWWWWWWWWWWWWWWWWWWWWK...",
    "....KWWWWWWWWWWWWWWWWWWWWK....",
    ".....KSSSSSSSSSSSSSSSSSSK.....",
    "......KSSSSSSSSSSSSSSSSK......",
    ".......KKSSSSSSSSSSSSKK.......",
    ".........KKKKKKKKKKKK.........",
    ".............................."
  ]
};
const SKIN_ART = {
  hat: [Object.assign({ ox: 22, oy: 0, rows: [
    "......XYYY......",
    "......XYYY......",
    "......YYYY......",
    "......XXUU......",
    ".....VVVVUU.....",
    "....XXXXXXUU....",
    "...VVVVVVVVUU...",
    "..XXXXXXXXXXUU..",
    ".VVVVVVVVVVVVUU.",
    "DDDDDDDDDDDDDDDD",
    "DDDDDDDDDDDDDDDD"
] }, { pal: { Y: '#ffe28f', X: '#ffd0dc', V: '#ffb3c6', U: '#ff93ad', D: '#f58aa6' } })],
  glasses: [Object.assign({ ox: 9, oy: 18, rows: [
    "........FFFFFFFFF........FFFFFFFFF........",
    ".......F.........F......F.........F.......",
    ".......F.........F......F.........F.......",
    ".......F.........F......F.........F.......",
    ".......F.........F......F.........F.......",
    "FFFFFFFF.........FFFFFFFF.........FFFFFFFF",
    ".......F.........F......F.........F.......",
    ".......F.........F......F.........F.......",
    ".......F.........F......F.........F.......",
    ".......F.........F......F.........F.......",
    ".......F.........F......F.........F.......",
    "........FFFFFFFFF........FFFFFFFFF........"
] }, { pal: { F: '#f2799b' } })],
  scarf: [Object.assign({ ox: 16, oy: 33, rows: [
    "...SSTTTSSSTTTSSSTTTSSSTT...",
    ".TSSSTTTSSSTTTSSSTTTSSSTTTS.",
    "TTSSSTTTSSSTTTSSSTTTSSSTTTSS",
    "DTSSSTTTSSSTTTSSSTTTSSSTTTSD",
    ".DDSSTTTSSSTTTSSSTTTTTTTTDD.",
    "...DDDDDDDDDDDDDDDDSSSSSS...",
    "...................SSSSSS...",
    "...................TTTTTT...",
    "...................TTTTTT...",
    "...................SSSSSS...",
    "...................SSSSSS...",
    "...................TTTTTT...",
    "...................TTTTTT...",
    "...................SSSSSS...",
    "...................D.D.D...."
] }, { pal: { S: '#ff9db4', T: '#ffd3de', D: '#f07f9e' } })]
};
function pawSvg(kind) {
  const pal = { K: '#5e3d50', W: '#fffafa', S: '#f7e3e8', D: '#e9c9d3', G: '#9e8a96', A: kind === 'add' ? '#a8e6c4' : '#ffa3b8', Z: '#fff' };
  return `<svg viewBox="0 0 30 28" shape-rendering="crispEdges">${px(PAW_ROWS[kind], pal)}</svg>`;
}
const SPR = {
  flower: ['..PP.PP..', '.PPPPPPP.', '.PPPPPPP.', '.PPPPPPP.', '.PPPPPPP.', '..PP.PP..', '....B....', '.BB.B....', '..BBB....', '....B....', '....B....'],
  heart: ['.PP.PP.', 'PPPPPPP', 'PPPPPPP', '.PPPPP.', '..PPP..', '...P...'],
  spark: ['..P..', '..P..', 'PPPPP', '..P..', '..P..']
};
const PALS = [
  { P: '#ffb3c6', B: '#a67c52' },
  { P: '#ffd0dc', B: '#8b5a2b' },
  { P: '#ff9fb8', B: '#c18c5d' }
];
function sprite(name, pal, scale) {
  const r = SPR[name];
  return `<svg viewBox="0 0 ${r[0].length} ${r.length}" ${scale ? `width="${r[0].length * scale}" height="${r.length * scale}"` : ''} shape-rendering="crispEdges">${px(r, pal)}</svg>`;
}
function skinSvg(s) {
  if (s.image_url.startsWith('builtin:')) {
    const a = SKIN_ART[s.image_url.slice(8)];
    return a ? a.map(p => px(p.rows, p.pal, false, p.oy, p.ox)).join('') : '';
  }
  return `<image href="${esc(s.image_url)}" x="0" y="-8" width="64" height="72"/>`;
}

/* ---------- утилиты ---------- */
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 3000); }
const fmt = d => new Date(d).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });

/* ---------- данные ---------- */
async function loadPoints() {
  const { data, error } = await sb.from('points_log').select('*').order('created_at', { ascending: false });
  if (error) return toast('Ошибка: ' + error.message);
  balance = data.reduce((s, r) => s + r.amount, 0);
  [$('#balance'), $('#balance2')].forEach(e => { e.textContent = balance; });
  $('#balance').classList.toggle('neg', balance < 0);
  $('#history').innerHTML = data.length ? data.slice(0, 200).map(r =>
    `<li><span class="date">${fmt(r.created_at)}</span>
     <b class="${r.amount >= 0 ? 'plus' : 'minus'}">${r.amount > 0 ? '+' : ''}${r.amount}</b>
     <span class="why">${esc(r.reason || '—')}</span></li>`).join('')
    : '<li class="empty">Пока пусто. Добавь первые поинты!</li>';
  renderShop();
}
async function loadSkins() {
  const { data, error } = await sb.from('skins').select('*').order('price');
  if (error) return toast('Ошибка: ' + error.message);
  skins = data; renderShop();
}

/* ---------- чиби и магазин ---------- */
function renderShop() {
  $('#worn').innerHTML = skins.filter(s => s.is_worn).map(s => `<g>${skinSvg(s)}</g>`).join('');
  $('#shop').innerHTML = skins.length ? skins.map(s => {
    const can = balance >= s.price;
        const btn = s.is_owned
      ? `<button class="buy on" data-act="wear" data-id="${s.id}">${s.is_worn ? 'Снять' : 'Надеть'}</button>`
      : `<button class="buy" data-act="try" data-id="${s.id}">Примерить</button>
         <button class="buy" data-act="buy" data-id="${s.id}" ${can ? '' : 'disabled'}>Купить</button>`;
    return `<li><svg class="ico" viewBox="0 -8 64 72" shape-rendering="crispEdges">${skinSvg(s)}</svg>
      <div>${esc(s.name)}<small>${s.is_owned ? 'куплено' : s.price + ' поинтов'}</small></div>${btn}</li>`;
  }).join('') : '<li class="empty">Скинов нет. Запусти setup.sql</li>';
}
$('#shop').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  
  // 1. Сразу находим скин (это исправляет ошибку "s is not defined")
  const s = skins.find(x => x.id === b.dataset.id); 
  if (!s) return;

  // 2. Логика примерки
  if (b.dataset.act === 'try') {
    s.is_worn = !s.is_worn;
    
    if (s.is_worn) {
      skins.forEach(skin => {
        if (skin.id !== s.id) skin.is_worn = false;
      });
    }

    let html = '';
    skins.forEach(skin => {
      if (skin.is_worn) {
        if (skin.image_url.startsWith('builtin:')) {
          const art = SKIN_ART[skin.image_url.slice(8)];
          if (art) art.forEach(p => { html += px(p.rows, p.pal, false, p.oy, p.ox); });
        } else {
          html += `<image href="${esc(skin.image_url)}" x="0" y="-8" width="64" height="72"/>`;
        }
      }
    });

    const wornLayer = document.getElementById('worn');
    if (wornLayer) wornLayer.innerHTML = html;

    renderShop();
    return;
  }

  // 3. Логика покупки и надевания
  b.disabled = true;
  if (b.dataset.act === 'buy') {
    if (balance < s.price) return;
    let r = await sb.from('points_log').insert({ amount: -s.price, reason: 'Покупка: ' + s.name });
    if (!r.error) r = await sb.from('skins').update({ is_owned: true, is_worn: true }).eq('id', s.id);
    if (r.error) toast('Ошибка: ' + r.error.message);
  } else {
    const r = await sb.from('skins').update({ is_worn: !s.is_worn }).eq('id', s.id);
    if (r.error) toast('Ошибка: ' + r.error.message);
  }
  await Promise.all([loadPoints(), loadSkins()]);
});

    // Вставляем в слой worn
    const wornLayer = document.getElementById('worn');
    if (wornLayer) {
      wornLayer.innerHTML = html;
    }

    // Перерисовываем магазин (чтобы кнопка «Снять» появилась)
    renderShop();
    return;
  }
  const s = skins.find(x => x.id === b.dataset.id); if (!s) return;
  b.disabled = true;
  if (b.dataset.act === 'buy') {
    if (balance < s.price) return;
    let r = await sb.from('points_log').insert({ amount: -s.price, reason: 'Покупка: ' + s.name });
    if (!r.error) r = await sb.from('skins').update({ is_owned: true, is_worn: true }).eq('id', s.id);
    if (r.error) toast('Ошибка: ' + r.error.message);
  } else {
    const r = await sb.from('skins').update({ is_worn: !s.is_worn }).eq('id', s.id);
    if (r.error) toast('Ошибка: ' + r.error.message);
  }
  await Promise.all([loadPoints(), loadSkins()]);
});

/* ---------- модальное окно ---------- */
function openModal(m) {
  mode = m;
  $('#mTitle').textContent = m === 'add' ? 'Добавить поинты' : 'Снять поинты';
  $('#mText').textContent = m === 'add' ? 'За что хвалим?' : 'Что на этот раз?';
  $('#mAmount').value = ''; $('#mReason').value = ''; $('#mErr').textContent = '';
  $('#modal').hidden = false; $('#mAmount').focus();
}
const closeModal = () => { $('#modal').hidden = true; };
$('#btnAdd').onclick = () => openModal('add');
$('#btnSub').onclick = () => openModal('sub');
$('#mCancel').onclick = closeModal;
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Enter' && !$('#modal').hidden) $('#mOk').click();
});
$('#mAmount').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, ''); });
$('#mOk').onclick = async () => {
  const n = parseInt($('#mAmount').value, 10);
  if (!n || n <= 0) { $('#mErr').textContent = 'Введи число больше нуля'; return; }
  $('#mOk').disabled = true;
  const { error } = await sb.from('points_log').insert({
    amount: mode === 'sub' ? -n : n, reason: $('#mReason').value.trim() || 'без причины' });
  $('#mOk').disabled = false;
  if (error) { $('#mErr').textContent = error.message; return; }
  closeModal(); loadPoints();
};

/* ---------- вкладки ---------- */
document.querySelectorAll('.tab').forEach(t => t.onclick = () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === t));
  $('#home').hidden = t.dataset.tab !== 'home';
  $('#chibi').hidden = t.dataset.tab !== 'chibi';
});

/* ---------- старт ---------- */
$('#blink').innerHTML = px(BLINK.rows, BARS_PAL, false, BLINK.oy, BLINK.ox);
document.querySelectorAll('[data-paw]').forEach(e => e.innerHTML = pawSvg(e.dataset.paw));
$('#body').innerHTML = px(BARS, BARS_PAL);
$('#tail').innerHTML = TAIL.map((t, i) => `<g class="tf tf${i + 1}">${px(t.rows, BARS_PAL, false, t.oy, t.ox)}</g>`).join('');

/* цветочки и плавающие штучки */
$('#garden').innerHTML = Array.from({ length: 9 }, (_, i) =>
  `<span class="fl" style="width:9%;animation-delay:-${(i * 0.37).toFixed(2)}s">${sprite('flower', PALS[i % 3])}</span>`).join('');
document.querySelector('.garden').style.borderBottom = 'none';
const names = ['heart', 'spark', 'flower', 'heart', 'spark'];
$('#fx').innerHTML = Array.from({ length: 16 }, (_, i) => {
  const n = names[i % names.length], pal = PALS[i % 3];
  return `<span class="float" style="left:${(i * 6.4 + Math.random() * 4).toFixed(1)}%;--dx:${(Math.random() * 60 - 30).toFixed(0)}px;animation-duration:${(11 + Math.random() * 9).toFixed(1)}s;animation-delay:-${(Math.random() * 18).toFixed(1)}s">${sprite(n, pal, 3)}</span>`;
}).join('');

loadPoints(); loadSkins();
sb.channel('gbp')
  .on('postgres_changes', { event: '*', schema: 'public', table: 'points_log' }, loadPoints)
  .on('postgres_changes', { event: '*', schema: 'public', table: 'skins' }, loadSkins)
  .subscribe();
