{
const S = window.SU, C = S.CONFIG;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const L = o => `<span class="uz">${o.uz}</span><span class="ru">${o.ru}</span>`;
const lang = () => document.documentElement.classList.contains('ru') ? 'ru' : 'uz';
const tx = o => o[lang()];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ');
const som = n => fmt(n) + (lang() === 'ru' ? ' сум' : ' soʻm');
const modChip = n => `<button type="button" class="chip" data-mod="${n}">M${n}</button>`;

/* ---------- language ---------- */
function setLang(l, user) {
  document.documentElement.classList.toggle('ru', l === 'ru');
  document.documentElement.lang = l;
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
  $$('[data-ph-uz]').forEach(i => i.placeholder = i.dataset['ph' + (l === 'ru' ? 'Ru' : 'Uz')]);
  $$('option[data-uz]').forEach(o => o.textContent = o.dataset[l]);
  try { localStorage.setItem('su-lang', l); } catch (e) {}
  refreshDynamic();
  if (user) earn('lang');
}
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

/* ---------- XP / quests ---------- */
let done = new Set(store.get('su-xp', []));
const MAX = S.QUESTS.length * 10;
function level(p) { let l = S.LEVELS[0]; for (const x of S.LEVELS) if (p >= x[0]) l = x; return l; }
function drawXP() {
  const p = done.size * 10;
  $('#xp-pts').textContent = `${p}/${MAX} ` + (lang() === 'ru' ? 'баллов' : 'ball');
  $('#xp-lv').textContent = tx(level(p)[1]);
  $('#xp-ring').style.strokeDashoffset = 113.1 * (1 - p / MAX);
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 2200);
}
function earn(id) {
  if (done.has(id)) return;
  const q = S.QUESTS.find(x => x.id === id); if (!q) return;
  const before = level(done.size * 10)[0];
  done.add(id); store.set('su-xp', [...done]); drawXP();
  const xp = $('#xp'); xp.classList.remove('bump'); void xp.offsetWidth; xp.classList.add('bump');
  const after = level(done.size * 10);
  toast(after[0] > before ? `+10 · ${lang() === 'ru' ? 'Новый уровень' : 'Yangi daraja'}: ${tx(after[1])}` : `+10 · ${lang() === 'ru' ? 'Выполнено' : 'Bajarildi'}: ${tx(q.t).toLowerCase()}`);
  if (done.size === S.QUESTS.length) setTimeout(win, 900);
}
function questsHTML() {
  const p = done.size * 10;
  return `<button class="icon x" type="button" data-close aria-label="×"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="m">${p}/${MAX} · ${tx(level(p)[1])}</div>
  <h3>${L({uz:'Saytni startaper kabi oʻrganing', ru:'Изучи сайт как стартапер'})}</h3>
  <p class="who">${L({uz:'Har bir yangi harakat — +10 ball, xuddi kursdagidek. 120 ballga yeting.', ru:'Каждое новое действие — +10 баллов, как на курсе. Дойди до 120.'})}</p>
  <ul class="quests">${S.QUESTS.map(q => `<li class="${done.has(q.id) ? 'done' : ''}"><a href="${q.href}" data-close><span class="ck">${done.has(q.id) ? '✓' : ''}</span>${L(q.t)}<span class="pts">+10</span></a></li>`).join('')}</ul>`;
}
function openQuests() { $('#q-body').innerHTML = questsHTML(); $('#qdlg').showModal(); }
$('#xp').addEventListener('click', openQuests);
$('#qdlg').addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target.id === 'qdlg') $('#qdlg').close(); });
function win() {
  $('#q-body').innerHTML = `<button class="icon x" type="button" data-close aria-label="×"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="m">120/120 · Demo Day</div>
  <h3>${L({uz:'Siz saytni 100% oʻrgandingiz', ru:'Ты изучил сайт на 100%'})}</h3>
  <p>${L({uz:'Hamma narsani bosib chiqdingiz — xuddi kursda har bir qadamni oʻzingiz qilganingizdek. Endi navbat oʻz biznesingizga.', ru:'Ты всё потыкал сам — ровно так же, как на курсе делаешь каждый шаг сам. Теперь очередь твоего бизнеса.'})}</p>
  <a class="btn" href="#ariza" data-close>${L({uz:'Oqimga yozilish', ru:'Записаться в поток'})}</a>`;
  if (!$('#qdlg').open) $('#qdlg').showModal();
  if (reduce) return;
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#ff5c8a', '#8fd3ff', '#ffffff', '#ffb0c6'];
  box.innerHTML = Array.from({ length: 70 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % 4]};animation-delay:${Math.random() * .8}s;animation-duration:${1.8 + Math.random() * 1.4}s"></i>`).join('');
  document.body.appendChild(box); setTimeout(() => box.remove(), 4000);
}

/* ---------- module dialog ---------- */
const pillarName = id => S.PILLARS.find(p => p.id === id).t;
let curMod = 0;
function openMod(n) {
  curMod = n;
  const m = S.MODULES[n];
  $('#dlg-body').innerHTML = `
  <button class="icon x" type="button" data-close aria-label="×"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="m">M${m.n} · ${L({uz: m.w + '-hafta', ru: 'Неделя ' + m.w})} · ${m.p.map(p => L(pillarName(p))).join(' · ')}</div>
  <h3>${L(m.t)}</h3>
  <p class="who">${L({uz:'Olib boradi: ', ru:'Ведёт: '})}${L(m.who)}</p>
  <div class="box"><b>${L({uz:'Natija', ru:'Результат'})}</b>${L(m.res)}</div>
  <div><b>${L({uz:'Darslar', ru:'Уроки'})}</b><ol>${m.ls.map(l => `<li>${L(l)}</li>`).join('')}</ol></div>
  <div class="box ok"><b>${L({uz:'Qabul qilamiz, agar', ru:'Принимаем, если'})}</b>${L(m.ok)}</div>
  <div class="bar">
    <button class="icon" type="button" data-step="-1" aria-label="prev" ${n === 0 ? 'disabled' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg></button>
    <span class="who">${n + 1} / ${S.MODULES.length}</span>
    <button class="icon" type="button" data-step="1" aria-label="next" ${n === S.MODULES.length - 1 ? 'disabled' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button>
  </div>`;
  const d = $('#dlg'); if (!d.open) d.showModal();
  seen.add(n); store.set('su-seen', [...seen]); markSeen();
  earn('module');
}
const seen = new Set(store.get('su-seen', []));
$('#dlg').addEventListener('click', e => {
  const s = e.target.closest('[data-step]');
  if (s) return openMod(curMod + +s.dataset.step);
  if (e.target.closest('[data-close]') || e.target.id === 'dlg') $('#dlg').close();
});
$('#dlg').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' && curMod < 18) openMod(curMod + 1);
  if (e.key === 'ArrowLeft' && curMod > 0) openMod(curMod - 1);
});
document.addEventListener('click', e => { const c = e.target.closest('[data-mod]'); if (c) openMod(+c.dataset.mod); });

/* ---------- route map ---------- */
const track = $('#track'), prog = $('#prog'), len = track.getTotalLength();
prog.style.strokeDasharray = len; prog.style.strokeDashoffset = len;
const NS = 'http://www.w3.org/2000/svg';
$('#stars').innerHTML = Array.from({ length: 46 }, () => `<circle cx="${(Math.random() * 600).toFixed(0)}" cy="${(Math.random() * 230).toFixed(0)}" r="${(Math.random() * 1.3 + .3).toFixed(2)}" fill="#cfe9ff" opacity="${(Math.random() * .6 + .2).toFixed(2)}"/>`).join('');
const pts = S.WEEKS.map((w, i) => track.getPointAtLength(len * i / (S.WEEKS.length - 1)));
$('#stations').innerHTML = pts.map((p, i) => {
  const last = i === pts.length - 1;
  return `<g class="st" data-w="${i}" tabindex="0" role="button" aria-label="${i}">
    <circle class="halo" cx="${p.x}" cy="${p.y}" r="${last ? 30 : 22}" fill="#ff5c8a" opacity="0"/>
    <circle class="ring" cx="${p.x}" cy="${p.y}" r="${last ? 20 : 14}" fill="#0a2540" stroke="#8fd3ff" stroke-width="2.5"/>
    <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="${last ? 12 : 14}" font-weight="800" fill="#fff" font-family="Hanken Grotesk,system-ui,sans-serif">${last ? 'DD' : i}</text></g>`;
}).join('');
let week = 0, timer = null;
function setWeek(i, user) {
  week = (i + S.WEEKS.length) % S.WEEKS.length;
  const w = S.WEEKS[week];
  prog.style.transition = reduce ? 'none' : 'stroke-dashoffset .6s ease';
  prog.style.strokeDashoffset = len * (1 - week / (S.WEEKS.length - 1));
  $$('#stations .st').forEach((g, k) => {
    const on = k === week, past = k < week;
    g.querySelector('.ring').setAttribute('fill', on ? '#ff5c8a' : past ? '#ffb0c6' : '#0a2540');
    g.querySelector('.ring').setAttribute('stroke', on || past ? '#ff5c8a' : '#8fd3ff');
    g.querySelector('text').setAttribute('fill', past ? '#0a2540' : '#fff');
    g.querySelector('.halo').setAttribute('opacity', on ? .28 : 0);
  });
  const p = pts[week], name = tx(w.t);
  const lx = Math.min(Math.max(p.x, 70), 530), ly = p.y - 34 < 20 ? p.y + 48 : p.y - 32;
  const wpx = name.length * 8.4 + 28;
  $('#label').innerHTML = `<rect x="${lx - wpx / 2}" y="${ly - 19}" width="${wpx}" height="28" rx="14" fill="#fff"/><text x="${lx}" y="${ly}" text-anchor="middle" font-size="14" font-weight="700" fill="#0a2540" font-family="Hanken Grotesk,system-ui,sans-serif">${name}</text>`;
  $('#r-wk').innerHTML = week === 8 ? L({uz:'8-hafta · Final', ru:'Неделя 8 · Финал'}) : L({uz: week + '-hafta', ru: 'Неделя ' + week});
  $('#r-title').innerHTML = L(w.t);
  $('#r-res').innerHTML = L({uz:'Juma kuniga: ', ru:'К пятнице: '}) + L(w.res);
  $('#r-mods').innerHTML = S.MODULES.filter(m => m.w === week).map(m => `<button type="button" class="chip" data-mod="${m.n}">M${m.n} · ${L(m.t)}</button>`).join('');
  $('#r-ev').innerHTML = w.ev ? L({uz:'Oflayn: ', ru:'Офлайн: '}) + L(w.ev) : '';
  if (user) { stop(); earn('week'); }
}
function stop() { clearInterval(timer); timer = null; $('#r-play').innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>'; }
$('#stations').addEventListener('click', e => { const g = e.target.closest('.st'); if (g) setWeek(+g.dataset.w, true); });
$('#stations').addEventListener('keydown', e => { const g = e.target.closest('.st'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setWeek(+g.dataset.w, true); } });
$('#r-prev').addEventListener('click', () => setWeek(week - 1, true));
$('#r-next').addEventListener('click', () => setWeek(week + 1, true));
$('#r-play').addEventListener('click', () => {
  if (timer) return stop();
  earn('week');
  if (week === 8) setWeek(0);
  $('#r-play').innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  timer = setInterval(() => { if (week >= 8) return stop(); setWeek(week + 1); }, 1700);
});

/* ---------- countdown ---------- */
{
  const [y, m, d] = C.kickoff.split('-').map(Number);
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((new Date(y, m - 1, d) - today) / 864e5);
  $('#days').textContent = days > 0 ? days : '0';
}

/* ---------- tracks ---------- */
let curTrack = null;
function drawTrack() {
  const o = $('#trkout');
  if (!curTrack) return;
  const t = S.TRACKS[curTrack];
  o.classList.remove('empty');
  o.innerHTML = `<div><h4>${L({uz:'Kim keladi', ru:'Кто приходит'})}</h4><p>${L(t.who)}</p></div>
    <div><h4>${L({uz:'Asosiy xavf', ru:'Главный риск'})}</h4><p>${L(t.risk)}</p></div>
    <div><h4>${L({uz:'Koʻproq vaqt ajratamiz', ru:'Больше времени уделим'})}</h4><div class="mods">${t.focus.map(n => `<button type="button" class="chip" data-mod="${n}">M${n} · ${L(S.MODULES[n].t)}</button>`).join('')}</div></div>`;
}
$$('.trk').forEach(b => b.addEventListener('click', () => {
  curTrack = b.dataset.track;
  $$('.trk').forEach(x => x.classList.toggle('on', x === b));
  $('#f-track').value = curTrack;
  drawTrack(); earn('track');
}));

/* ---------- pillars ---------- */
const ICONS = {
  law: '<path d="M12 3v18M5 21h14M4 8h16M7 8l-3 7a3 3 0 006 0zM17 8l-3 7a3 3 0 006 0z"/>',
  mkt: '<path d="M3 11v2a1 1 0 001 1h3l6 4V6L7 10H4a1 1 0 00-1 1zM17 8a5 5 0 010 8M19.5 5.5a9 9 0 010 13"/>',
  sales: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  fin: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  corp: '<path d="M4 21V5a1 1 0 011-1h8a1 1 0 011 1v16M14 9h5a1 1 0 011 1v11M3 21h18M8 8h2M8 12h2M8 16h2"/>',
  sys: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'
};
let curP = 'law';
$('#plist').innerHTML = S.PILLARS.map(p => {
  const n = S.MODULES.filter(m => m.p.includes(p.id)).length;
  return `<button type="button" class="pbtn" data-p="${p.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[p.icon]}</svg>${L(p.t)}<span class="n">${n} ${L({uz:'modul', ru:'мод.'})}</span></button>`;
}).join('');
function drawPillar() {
  const p = S.PILLARS.find(x => x.id === curP);
  $$('.pbtn').forEach(b => b.classList.toggle('on', b.dataset.p === curP));
  $('#pcard').innerHTML = `<h3>${L(p.t)}</h3><ul>${p.pts.map(x => `<li>${L(x)}</li>`).join('')}</ul>
    <div class="mods">${S.MODULES.filter(m => m.p.includes(p.id)).map(m => modChip(m.n)).join('')}</div>`;
}
$('#plist').addEventListener('click', e => { const b = e.target.closest('.pbtn'); if (!b) return; curP = b.dataset.p; drawPillar(); earn('pillar'); });

/* ---------- program grid ---------- */
let filt = 'all';
$('#filters').innerHTML = `<button type="button" class="chip on" data-f="all">${L({uz:'Hammasi', ru:'Все'})}</button>` + S.PILLARS.map(p => `<button type="button" class="chip" data-f="${p.id}">${L(p.t)}</button>`).join('');
$('#mgrid').innerHTML = S.MODULES.map(m => `<button type="button" class="mod" data-mod="${m.n}" data-p="${m.p.join(' ')}">
  <span class="m">M${m.n}<i>${L({uz: m.w + '-hafta', ru: 'нед. ' + m.w})}</i></span>
  <h3>${L(m.t)}</h3><span class="m seen"></span></button>`).join('');
function markSeen() { $$('.mod').forEach(b => { b.querySelector('.seen').innerHTML = seen.has(+b.dataset.mod) ? L({uz:'Koʻrildi', ru:'Просмотрено'}) : ''; }); }
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('[data-f]'); if (!b) return;
  filt = b.dataset.f;
  $$('#filters .chip').forEach(x => x.classList.toggle('on', x === b));
  $$('.mod').forEach(m => m.classList.toggle('dim', filt !== 'all' && !m.dataset.p.split(' ').includes(filt)));
});

/* ---------- claude chat ---------- */
$('#presets').innerHTML = S.CHATS.map(c => `<button type="button" class="preset" data-c="${c.id}"><b>${L(c.t)}</b><span>${L(c.s)}</span></button>`).join('');
let run = 0;
const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
async function play(id) {
  const my = ++run, c = S.CHATS.find(x => x.id === id), box = $('#msgs');
  $$('.preset').forEach(b => b.classList.toggle('on', b.dataset.c === id));
  box.innerHTML = '';
  const add = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; box.appendChild(d); box.scrollTop = box.scrollHeight; return d; };
  for (let i = 0; i < 4; i++) {
    const t = add('msg ai typing', '<i></i><i></i><i></i>');
    await wait(900); if (my !== run) return;
    t.className = 'msg ai'; t.innerHTML = L(S.CHAT_Q[i]); box.scrollTop = box.scrollHeight;
    await wait(1000); if (my !== run) return;
    add('msg me', L(c.a[i]));
    await wait(700); if (my !== run) return;
  }
  const t = add('msg ai typing', '<i></i><i></i><i></i>');
  await wait(1200); if (my !== run) return;
  t.className = 'msg ai';
  t.innerHTML = L({uz:'Rahmat! Mana pasportingizning 1-boʻlimi. Uni loyiha fayliga qoʻying — men butun biznesingizni eslab qolaman.', ru:'Спасибо! Вот раздел 1 твоего паспорта. Добавь его в файл проекта — и я буду помнить весь твой бизнес.'});
  await wait(500); if (my !== run) return;
  add('passport', `<div class="ph"><span>${L({uz:'Biznes pasporti · 1-boʻlim', ru:'Паспорт бизнеса · раздел 1'})}</span><span>1/12</span></div>
    <div class="pp12">${Array.from({ length: 12 }, (_, i) => `<i class="${i ? '' : 'f'}"></i>`).join('')}</div>
    <dl><dt>${L({uz:'Trek', ru:'Трек'})}</dt><dd><b>${L(c.track)}</b> — ${L(c.why)}</dd>
    <dt>${L({uz:'Maqsad', ru:'Цель'})}</dt><dd>${L(c.goal)}</dd>
    <dt>${L({uz:'Xatarlar', ru:'Риски'})}</dt><dd><ol>${c.risks.map(r => `<li>${L(r)}</li>`).join('')}</ol></dd>
    <dt>${L({uz:'Keyingi qadam', ru:'Следующий шаг'})}</dt><dd>${L(c.next)}</dd></dl>`);
  earn('chat');
}
$('#presets').addEventListener('click', e => { const b = e.target.closest('.preset'); if (b) play(b.dataset.c); });

/* ---------- calculator ---------- */
let tax = 1;
function calc(user) {
  const check = +$('#c-check').value, cost = Math.min(+$('#c-cost').value, check), goal = +$('#c-goal').value, conv = +$('#c-conv').value;
  $('#o-check').textContent = som(check); $('#o-cost').textContent = som(+$('#c-cost').value);
  $('#o-goal').textContent = som(goal); $('#o-conv').textContent = conv + '%';
  const tx_ = check * tax / 100, profit = check - cost - tx_;
  const sp = $('#split').children;
  const pc = v => Math.max(0, v / check * 100);
  sp[0].style.flexBasis = pc(cost) + '%'; sp[1].style.flexBasis = Math.max(pc(tx_), 1.5) + '%'; sp[2].style.flexBasis = pc(profit) + '%';
  sp[0].textContent = pc(cost) > 14 ? (lang() === 'ru' ? 'Себест. ' : 'Tannarx ') + Math.round(pc(cost)) + '%' : '';
  sp[1].textContent = '';
  sp[2].textContent = pc(profit) > 14 ? (lang() === 'ru' ? 'Прибыль ' : 'Foyda ') + Math.round(pc(profit)) + '%' : '';
  sp[1].title = tax + '%';
  if (profit <= 0) {
    $('#k-sales').textContent = '∞'; $('#k-week').textContent = '—'; $('#k-talks').textContent = '—'; $('#k-margin').textContent = '0%';
    $('#k-warn').innerHTML = L({uz:'Har sotuvda zarar. Narxni koʻtaring yoki tannarxni tushiring — M2 aynan shu haqida.', ru:'Каждая продажа в минус. Поднимай цену или снижай себестоимость — М2 ровно про это.'});
  } else {
    const n = Math.ceil(goal / profit);
    $('#k-sales').textContent = fmt(n);
    $('#k-week').textContent = fmt(Math.ceil(n / 4.3));
    $('#k-talks').textContent = fmt(Math.ceil(n / (conv / 100)));
    $('#k-margin').textContent = Math.round(profit / check * 100) + '%';
    $('#k-warn').innerHTML = profit / check < .25
      ? L({uz:'Marja 25% dan past — reklama va kutilmagan xarajatlar uchun joy qolmaydi.', ru:'Маржа ниже 25% — на рекламу и непредвиденные расходы места не останется.'})
      : L({uz:'Bu taxminiy hisob: reklama, ijara va maosh M6dagi moliyaviy modelda qoʻshiladi.', ru:'Это прикидка: реклама, аренда и зарплаты добавятся в финмодели М6.'});
  }
  if (user) earn('calc');
}
['c-check', 'c-cost', 'c-goal', 'c-conv'].forEach(id => $('#' + id).addEventListener('input', () => calc(true)));
$('#c-tax').addEventListener('click', e => { const b = e.target.closest('[data-tax]'); if (!b) return; tax = +b.dataset.tax; $$('#c-tax button').forEach(x => x.classList.toggle('on', x === b)); calc(true); });

/* ---------- legal picker ---------- */
const ans = { it: null, team: null, partners: null };
$('#qs').innerHTML = S.LEGAL_Q.map(q => `<div class="q"><p>${L(q.q)}</p><div class="seg" data-q="${q.id}">${q.o.map(o => `<button type="button" data-v="${o[0]}">${L(o[1])}</button>`).join('')}</div></div>`).join('');
$('#forms').innerHTML = S.FORMS.map(f => `<div class="form" data-form="${f.id}"><div class="fh"><h3>${L(f.t)}</h3><span class="tax">${L(f.tax)}</span></div><p>${L(f.d)}</p><span class="badge">${L({uz:'Sizga mos keladi', ru:'Подходит тебе'})}</span></div>`).join('');
function pick() {
  let r = null;
  if (ans.it === 'yes') r = 'it';
  else if (ans.partners === 'yes' || ans.team === 'many') r = 'mchj';
  else if (ans.team === '5') r = 'ytt';
  else if (ans.team === '0' && ans.partners === 'no') r = 'self';
  $$('.form').forEach(f => { f.classList.toggle('pick', f.dataset.form === r); f.classList.toggle('dim', !!r && f.dataset.form !== r); });
  if (r && Object.values(ans).every(Boolean)) earn('legal');
}
$('#qs').addEventListener('click', e => {
  const b = e.target.closest('[data-v]'); if (!b) return;
  const seg = b.parentElement; ans[seg.dataset.q] = b.dataset.v;
  $$('button', seg).forEach(x => x.classList.toggle('on', x === b));
  pick();
});

/* ---------- results ---------- */
const have = new Set(store.get('su-res', []));
function drawRes() {
  $('#rgrid').innerHTML = S.RESULTS.map((r, i) => `<button type="button" class="res ${have.has(i) ? 'on' : ''}" data-r="${i}" aria-pressed="${have.has(i)}">
    <span class="n">${i + 1}<i>M${r[1]}</i></span><b>${L(r[0])}</b><span class="ck">${have.has(i) ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>' : ''}</span></button>`).join('');
  $('#r-count').textContent = have.size + '/12';
  $('#r-bar').style.width = have.size / 12 * 100 + '%';
}
$('#rgrid').addEventListener('click', e => {
  const b = e.target.closest('[data-r]'); if (!b) return;
  const i = +b.dataset.r; have.has(i) ? have.delete(i) : have.add(i);
  store.set('su-res', [...have]); drawRes(); earn('result');
});

/* ---------- week rhythm ---------- */
let curDay = 0;
$('#days-row').innerHTML = S.DAYS.map((d, i) => `<button type="button" class="day ${d.hot ? 'hot' : ''}" data-d="${i}" role="tab"><b>${L(d.d)}</b><span>${d.time || '·'}</span><i></i></button>`).join('');
function drawDay() {
  const d = S.DAYS[curDay];
  $$('.day').forEach((b, i) => { b.classList.toggle('on', i === curDay); b.setAttribute('aria-selected', i === curDay); });
  $('#dayout').innerHTML = `<span class="t">${d.time || '—'}</span><h3>${L(d.t)}</h3><p>${L(d.p)}</p><span class="f">${typeof d.f === 'string' ? d.f : L(d.f)}</span>`;
}
$('#days-row').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; curDay = +b.dataset.d; drawDay(); earn('day'); });
$('#pts').innerHTML = S.POINTS.map(p => `<div class="pt ${p[2] ? 'plus' : ''}"><span>${L(p[0])}</span><div class="b"><i style="width:${p[1] * 10}%"></i></div><strong>${p[2] ? '+' : ''}${p[1]}</strong></div>`).join('');

/* ---------- club ---------- */
$('#evs').innerHTML = S.EVENTS.map(e => `<div class="ev"><span class="w">${L(e[0])}</span><div><h3>${L(e[1])}</h3><p>${L(e[2])}</p></div></div>`).join('');
$('#forever').innerHTML = S.FOREVER.map(f => `<div><b>${L(f[0])}</b><span>${L(f[1])}</span></div>`).join('');

/* ---------- pricing ---------- */
function drawPrices() {
  $('#prices').innerHTML = S.PLANS.map(p => `<div class="price ${p.mid ? 'mid' : ''}" data-plan="${p.id}" tabindex="0" role="button">
    <h3>${L(p.t)}</h3>
    <div class="sum">${fmt(C.prices[p.id])} <small>${L({uz:'soʻm', ru:'сум'})}</small></div>
    ${p.lim ? `<span class="lim">${L(p.lim)}</span>` : ''}
    <ul>${p.inc.map(i => `<li>${L(i)}</li>`).join('')}</ul>
    <a class="btn ${p.mid ? '' : 'ghost'}" href="#ariza" data-plan-go="${p.id}" style="${p.mid ? '' : 'color:var(--ink);box-shadow:inset 0 0 0 1.5px #cfe1ee'}">${L({uz:'Tanlash', ru:'Выбрать'})}</a></div>`).join('');
}
function choosePlan(id) { $$('.price').forEach(x => x.classList.toggle('on', x.dataset.plan === id)); $('#f-plan').value = id; earn('plan'); }
$('#prices').addEventListener('click', e => { const p = e.target.closest('[data-plan]'); if (p) choosePlan(p.dataset.plan); });
$('#prices').addEventListener('keydown', e => { const p = e.target.closest('[data-plan]'); if (p && e.key === 'Enter') choosePlan(p.dataset.plan); });

/* ---------- faq ---------- */
$('#faqlist').innerHTML = S.FAQ.map(f => `<details><summary>${L(f[0])}</summary><p>${L(f[1])}</p></details>`).join('');
$$('#faqlist details').forEach(d => d.addEventListener('toggle', () => { if (d.open) earn('faq'); }));

/* ---------- form ---------- */
$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, name = $('#f-name').value.trim(), safe = name.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), phone = $('#f-phone').value.replace(/\s/g, '');
  const ok = $('#f-ok');
  if (!name || phone.replace(/\D/g, '').length < 12) {
    f.classList.add('sent');
    ok.innerHTML = L({uz:'Ism va toʻliq telefon raqamini kiriting (+998 XX XXX XX XX).', ru:'Укажи имя и полный номер телефона (+998 XX XXX XX XX).'});
    return;
  }
  const data = { name, phone, telegram: $('#f-tg').value.trim(), track: $('#f-track').value, plan: $('#f-plan').value, lang: lang(), points: done.size * 10 };
  f.classList.add('sent');
  if (!C.leadEndpoint) {
    store.set('su-lead', data);
    ok.innerHTML = L({uz:'Demo rejim: ariza hali hech qayerga yuborilmaydi.', ru:'Демо-режим: заявка пока никуда не отправляется.'});
    return;
  }
  try {
    const r = await fetch(C.leadEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!r.ok) throw 0;
    ok.innerHTML = L({uz:`Rahmat, ${safe}! Menejer tez orada bogʻlanadi.`, ru:`Спасибо, ${safe}! Менеджер скоро свяжется.`});
    f.reset(); $('#f-phone').value = '+998 ';
  } catch (err) {
    ok.innerHTML = L({uz:'Yuborib boʻlmadi. Birozdan keyin qayta urinib koʻring.', ru:'Не получилось отправить. Попробуй ещё раз чуть позже.'});
  }
});

/* ---------- re-render on language switch ---------- */
function refreshDynamic() {
  drawXP(); setWeek(week); calc(false);
}

/* ---------- init ---------- */
drawPillar(); drawRes(); drawDay(); drawPrices(); markSeen();
setLang(lang(), false);
}
