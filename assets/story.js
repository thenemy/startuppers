/* StartUppers — scroll story: drives City.pos, pins, info cards, plot and the form. */
(() => {
const CONFIG = {
  kickoff: '2027-01-16', demoDay: '2027-03-13',
  leadEndpoint: '',            // URL of a serverless function that forwards the lead to Telegram; empty = demo mode
  prices: { online: 2990000, club: 6990000, founder: 14990000 }
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const ru = () => html.classList.contains('ru');
const T = (uz, r) => ({ uz, ru: r });
const tx = o => typeof o === 'string' ? o : (ru() ? o.ru : o.uz);
const L = o => typeof o === 'string' ? o : `<span class="uz">${o.uz}</span><span class="ru">${o.ru}</span>`;
const ic = id => `<svg><use href="#i-${id}"/></svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
const C = window.City || { ok: false };

/* ---------- content ---------- */
const NICHES = [
  ['food', 'store', T('Ovqat', 'Еда')], ['beauty', 'spark', T('Goʻzallik', 'Красота')], ['edu', 'pen', T('Taʼlim', 'Обучение')],
  ['trade', 'box', T('Savdo', 'Торговля')], ['craft', 'coins', T('Ishlab chiqarish', 'Производство')], ['it', 'phone', T('IT va xizmatlar', 'IT и услуги')]
];
const ROAD = [['flag', T('0', '0')], ['search', T('1–2', '1–2')], ['coins', T('3–4', '3–4')], ['phone', T('5–6', '5–6')], ['star', T('7–8', '7–8')]];
const RESULTS = [
  ['search', T('15 ta intervyu', '15 интервью')], ['coins', T('Taklif va narx', 'Оффер и цена')], ['pen', T('Nom va logotip', 'Название и логотип')], ['box', T('Unit-iqtisodiyot', 'Юнит-экономика')],
  ['check', T('Roʻyxatdan oʻtgan biznes', 'Зарегистрированный бизнес')], ['cal', T('12 oylik moliyaviy model', 'Финмодель на 12 месяцев')], ['chat', T('Instagram va Telegram', 'Instagram и Telegram')], ['store', T('Toʻlovli sayt', 'Сайт с оплатой')],
  ['phone', T('10+ rolik', '10+ роликов')], ['spark', T('Reklama kampaniyasi', 'Рекламная кампания')],
  ['people', T('CRM va toʻlovchi mijozlar', 'CRM и платящие клиенты')], ['mic', T('Pitch va 90 kunlik reja', 'Питч и план на 90 дней')]
];
const INFO = {
  kurator: { icon: 'check', eye: T('KURATOR', 'КУРАТОР'), h: T('Har bir ishingizni koʻradi', 'Видит каждую твою работу'),
    p: T('Topshiriqni mezonlar boʻyicha tekshiradi va «qabul qilindi» yoki aniq tuzatishlar bilan qaytaradi. Ketma-ket ikki muddat oʻtsa — oʻzi qoʻngʻiroq qiladi.', 'Проверяет задание по критериям и возвращает «принято» или конкретные правки. Пропустишь два дедлайна подряд — сам позвонит.') },
  mentor: { icon: 'mic', eye: T('MENTORLAR', 'МЕНТОРЫ'), h: T('Amaliyotchilar, nazariyachilar emas', 'Практики, а не теоретики'),
    p: T('Marketing, sotuv, yuridika va buxgalteriya boʻyicha mutaxassislar. Seshanba kungi master-klasslarda ishni jonli koʻrsatishadi.', 'Специалисты по маркетингу, продажам, юридике и бухгалтерии. На мастер-классах по вторникам показывают работу вживую.') },
  founders: { icon: 'people', eye: T('ASOSCHILAR', 'ОСНОВАТЕЛИ'), h: T('Baraka Edu tajribasi', 'Опыт Baraka Edu'),
    p: T('Biz bosib oʻtgan hammasi: yuridika, target va kontent, zapusklar va sovuq sotuvlar, ofis va jamoa, Claude bilan tizim. Kickoff, nisha guruhlari va Demo Dayʼda yoningizda.', 'Всё, через что прошли мы: юридика, таргет и контент, запуски и холодные продажи, офис и команда, системы на Claude. Рядом на kickoff, в нишевых группах и на Demo Day.') },
  claude: { icon: 'spark', eye: 'CLAUDE', h: T('Kechayu kunduz', 'Днём и ночью'),
    p: T('«Mening biznesim» loyihasi barcha javoblaringizni eslab qoladi. Har modulda bitta prompt — va tayyor qoralama. Qarorni esa siz qabul qilasiz.', 'Проект «Мой бизнес» помнит все твои ответы. В каждом модуле — один промпт и готовый черновик. А решение принимаешь ты.') },
  food: { icon: 'store', eye: T('NISHA GURUHI', 'НИШЕВАЯ ГРУППА'), h: T('Ovqat va kafe', 'Еда и кафе'), p: T('Qandolat, yetkazib berish, kafe, uy oshxonasi. Masalan: IT guruhidan sayt olasiz, ularga esa korporativ ovqat yetkazasiz.', 'Кондитерские, доставка, кафе, домашняя кухня. Например: сайт берёшь у IT-группы, а им возишь корпоративные обеды.') },
  beauty: { icon: 'spark', eye: T('NISHA GURUHI', 'НИШЕВАЯ ГРУППА'), h: T('Goʻzallik', 'Красота'), p: T('Salonlar, ustalar, kosmetika. Masalan: savdo guruhidan yetkazib beruvchi topasiz, taʼlim guruhi bilan kurs qilasiz.', 'Салоны, мастера, косметика. Например: поставщика находишь в торговой группе, курс делаешь с группой обучения.') },
  edu: { icon: 'pen', eye: T('NISHA GURUHI', 'НИШЕВАЯ ГРУППА'), h: T('Taʼlim', 'Обучение'), p: T('Repetitorlar, kurslar, bolalar markazlari. Masalan: qoʻshnilar uchun xodimlarni oʻqitasiz — ular sizning birinchi mijozlaringiz.', 'Репетиторы, курсы, детские центры. Например: обучаешь сотрудников соседей — они твои первые клиенты.') },
  trade: { icon: 'box', eye: T('NISHA GURUHI', 'НИШЕВАЯ ГРУППА'), h: T('Savdo', 'Торговля'), p: T('Doʻkonlar, marketpleyslar, ulgurji savdo. Masalan: boshqa guruhlarga xomashyo va qadoq yetkazasiz.', 'Магазины, маркетплейсы, опт. Например: поставляешь другим группам сырьё и упаковку.') },
  craft: { icon: 'coins', eye: T('NISHA GURUHI', 'НИШЕВАЯ ГРУППА'), h: T('Ishlab chiqarish', 'Производство'), p: T('Mebel, tikuv, oziq-ovqat ishlab chiqarish. Masalan: qoʻshnilarning ofisi uchun mebel yasaysiz.', 'Мебель, пошив, пищевое производство. Например: делаешь мебель для офисов соседей.') },
  it: { icon: 'phone', eye: T('NISHA GURUHI', 'НИШЕВАЯ ГРУППА'), h: T('IT va xizmatlar', 'IT и услуги'), p: T('Saytlar, SMM, dizayn, montaj, avtomatlashtirish. Masalan: butun oqimga sayt va reklama qilasiz.', 'Сайты, SMM, дизайн, монтаж, автоматизация. Например: делаешь сайты и рекламу всему потоку.') },
  kickoff: { icon: 'people', eye: T('0-HAFTA · OFLAYN', 'НЕДЕЛЯ 0 · ОФЛАЙН'), h: 'Kickoff', p: T('16-yanvar. Tanishuv, nisha guruhlari va Claudeʼdagi «Mening biznesim» loyihasini birga sozlaymiz.', '16 января. Знакомство, нишевые группы и вместе настраиваем проект «Мой бизнес» в Claude.') },
  breakfast: { icon: 'coins', eye: T('3-HAFTA · OFLAYN', 'НЕДЕЛЯ 3 · ОФЛАЙН'), h: T('Biznes-nonushta', 'Бизнес-завтрак'), p: T('Roʻyxatdan oʻtish, soliqlar va birinchi raqamlar haqida — tajribali tadbirkorlar bilan bir stolda.', 'О регистрации, налогах и первых цифрах — за одним столом с опытными предпринимателями.') },
  content: { icon: 'phone', eye: T('5-HAFTA · OFLAYN', 'НЕДЕЛЯ 5 · ОФЛАЙН'), h: T('Kontent kuni', 'Контент-день'), p: T('Bir kunda rolik suratga olamiz — telefon, yorugʻlik va ssenariy bilan birga.', 'За один день снимаем ролики — вместе с телефоном, светом и сценарием.') },
  night: { icon: 'star', eye: T('6–7-HAFTA · OFLAYN', 'НЕДЕЛИ 6–7 · ОФЛАЙН'), h: 'StartUppers Night', p: T('Butun oqim bir joyda: tanishuvlar, hamkorliklar va «menga mijoz kerak — menda mijoz bor».', 'Весь поток в одном месте: знакомства, партнёрства и «мне нужен клиент — у меня есть клиент».') },
  demo: { icon: 'flag', eye: T('8-HAFTA · FINAL', 'НЕДЕЛЯ 8 · ФИНАЛ'), h: 'Demo Day', p: T('13-mart. 3 daqiqalik pitch asoschilar va investorlar oldida. Reytingning top-10 taligi — asosiy sahnada.', '13 марта. Питч на 3 минуты перед основателями и инвесторами. Топ-10 рейтинга — на главной сцене.') }
};
const PEOPLE = [['kurator', 'check', T('Kurator', 'Куратор')], ['mentor', 'mic', T('Mentor', 'Ментор')], ['founders', 'people', T('Asoschilar', 'Основатели')], ['claude', 'spark', 'Claude']];
const REQS = [T('«Yetkazib beruvchi kerak»', '«Нужен поставщик»'), T('«Mijoz bor — kim oladi?»', '«Есть клиент — кто возьмёт?»'), T('«Hamkor izlayman»', '«Ищу партнёра»'), T('«Sayt kerak»', '«Нужен сайт»'), T('«Qadoq kerak»', '«Нужна упаковка»')];
const DAYS = [
  T('Dushanba, 09:00 — hafta modullari ochiladi. Shaharda chiroqlar yonadi.', 'Понедельник, 09:00 — открываются модули недели. В городе зажигается свет.'),
  T('Seshanba, 20:00 — master-klass, 90 daqiqa jonli efir.', 'Вторник, 20:00 — мастер-класс, 90 минут вживую.'),
  T('Juma, 23:59 — topshirish. Eng koʻp derazalar shu kecha yonadi.', 'Пятница, 23:59 — сдача. Больше всего окон горит именно этой ночью.'),
  T('Shanba, 10:00 — nisha guruhida har bir ish tahlil qilinadi.', 'Суббота, 10:00 — в нишевой группе разбирается каждая работа.'),
  T('Yakshanba, 20:00 — statuslar: «qabul qilindi» yoki «qayta ishlashga».', 'Воскресенье, 20:00 — статусы: «принято» или «на доработку».')
];
const PLANS = [
  { id: 'online', t: T('Onlayn', 'Онлайн'), inc: [T('Barcha 19 modul va promptlar', 'Все 19 модулей и промпты'), T('Zoomʼda master-klasslar', 'Мастер-классы в Zoom'), T('Umumiy chat', 'Общий чат'), T('Bitiruvdan keyin klub', 'Клуб после выпуска')] },
  { id: 'club', t: T('Klub', 'Клуб'), inc: [T('«Onlayn»dagi hammasi', 'Всё из «Онлайн»'), T('Har bir topshiriqni kurator tekshiradi', 'Куратор проверяет каждое задание'), T('Nisha guruhi va shanbalik tahlillar', 'Нишевая группа и субботние разборы'), T('5 ta oflayn uchrashuv', '5 офлайн-встреч'), T('Demo Day', 'Demo Day')] },
  { id: 'founder', t: T('Asoschi', 'Основатель'), lim: T('Atigi 15 oʻrin', 'Всего 15 мест'), inc: [T('«Klub»dagi hammasi', 'Всё из «Клуба»'), T('Baraka asoschilari bilan 4 ta shaxsiy sessiya', '4 личные сессии с основателями Baraka'), T('«Kalit topshirish» roʻyxatdan oʻtish va 3 oy buxgalteriya', 'Регистрация «под ключ» и 3 месяца бухгалтерии'), T('Reklama auditi', 'Аудит рекламы'), T('Demo Dayʼda birinchi slot', 'Первый слот на Demo Day')] }
];

/* ---------- static renders ---------- */
$('#niches').innerHTML = NICHES.map(([id, i, t]) => `<button type="button" data-n="${id}">${ic(i)}${L(t)}</button>`).join('');
$$('.road').forEach(r => { const k = +r.dataset.road; r.innerHTML = ROAD.map(([i, t], j) => `<div class="node${j <= k ? ' on' : ''}${j === k ? ' now' : ''}"><i>${ic(i)}</i><b>${L(t)}</b></div>`).join(''); });
let prevN = 0;
$$('.chips').forEach(c => {
  const n = +c.dataset.chips, from = prevN; prevN = n;
  const dots = RESULTS.map((_, j) => `<i style="display:inline-block;width:6px;height:6px;margin-left:3px;border-radius:50%;background:${j < n ? 'var(--gold)' : 'rgba(255,255,255,.15)'}"></i>`).join('');
  c.innerHTML = `<div class="hd">${L(T('DEMO DAYʼGA QADAR', 'ДО DEMO DAY'))} · ${n}/12 ${dots}</div>` +
    RESULTS.slice(from, n).map(([i, t]) => `<span class="on new">${ic(i)}${L(t)}</span>`).join('');
});
$('#who').innerHTML = PEOPLE.map(([id, i, t]) => `<button type="button" data-info="${id}">${ic(i)}${L(t)}</button>`).join('');
const fmt = n => n.toLocaleString('ru-RU').replace(/,/g, ' ');
$('#plans').innerHTML = PLANS.map(p => `<div class="plan${p.id === 'club' ? ' on' : ''}" data-plan="${p.id}" role="button" tabindex="0">
  <h3>${L(p.t)}</h3>${p.lim ? `<div class="lim">${L(p.lim)}</div>` : ''}
  <div class="sum">${fmt(CONFIG.prices[p.id])} <small>${L(T('soʻm', 'сум'))}</small></div>
  <ul>${p.inc.map(x => `<li>${L(x)}</li>`).join('')}</ul></div>`).join('');
function fillSelect() { $('#f-plan').innerHTML = PLANS.map(p => `<option value="${p.id}">${tx(p.t)} — ${fmt(CONFIG.prices[p.id])}</option>`).join(''); $('#f-plan').value = plan; }
let plan = 'club';
$('#plans').addEventListener('click', e => { const el = e.target.closest('.plan'); if (!el) return; plan = el.dataset.plan; $$('.plan').forEach(p => p.classList.toggle('on', p === el)); $('#f-plan').value = plan; });
$('#plans').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.plan')) { e.preventDefault(); e.target.click(); } });
$('#f-plan') && $('#f-plan').addEventListener('change', e => { plan = e.target.value; $$('.plan').forEach(p => p.classList.toggle('on', p.dataset.plan === plan)); });

/* ---------- plot: name + niche ---------- */
let me = { name: '', niche: '' };
try { me = Object.assign(me, JSON.parse(store.get('su-plot') || '{}')); } catch (e) {}
const nameIn = $('#p-name');
nameIn.value = me.name;
function syncPlot() {
  const n = NICHES.find(x => x[0] === me.niche);
  $$('#niches button').forEach(b => b.classList.toggle('on', b.dataset.n === me.niche));
  if (C.setPlot) C.setPlot(me.name.trim(), n ? tx(n[2]) : '', ru() ? 'ru' : 'uz');
  store.set('su-plot', JSON.stringify(me));
  if (me.name && !$('#f-name').value) $('#f-name').value = me.name;
}
nameIn.addEventListener('input', () => { me.name = nameIn.value.slice(0, 18); syncPlot(); });
$('#niches').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; me.niche = me.niche === b.dataset.n ? '' : b.dataset.n; syncPlot(); });

/* ---------- info card ---------- */
const info = $('#info'), infoBody = $('#info-body');
let infoId = null;
function openInfo(id) {
  const d = INFO[id]; if (!d) return; infoId = id;
  infoBody.innerHTML = `<div class="eye">${L(d.eye)}</div><h3>${L(d.h)}</h3><p>${L(d.p)}</p>`;
  info.hidden = false;
  $$('[data-info]').forEach(b => b.classList.toggle('on', b.dataset.info === id));
  pins.forEach(p => p.el.firstChild.classList.toggle('sel', p.id === id));
}
function closeInfo() { info.hidden = true; infoId = null; $$('[data-info]').forEach(b => b.classList.remove('on')); pins.forEach(p => p.el.firstChild.classList.remove('sel')); }
$('#info-x').addEventListener('click', closeInfo);
addEventListener('keydown', e => { if (e.key === 'Escape') closeInfo(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-info]'); if (b) openInfo(b.dataset.info); });

/* ---------- pins in the city ---------- */
const pinLayer = $('#pins'), pins = [];
function pin(id, anchor, label, icon, from, to, cls = '') {
  const w = document.createElement('div'); w.className = 'pw';
  w.innerHTML = cls === 'req' ? `<div class="pin req">${L(label)}</div>` : `<button type="button" class="pin" data-info="${id}">${icon ? `<i>${ic(icon)}</i>` : ''}${L(label)}</button>`;
  pinLayer.appendChild(w); pins.push({ id, el: w, a: anchor, from, to, on: false });
}
if (C.ok && C.anchors) {
  const A = C.anchors;
  PEOPLE.forEach(([id, i, t]) => pin(id, A[id], t, i, 11, 12));
  NICHES.forEach(([id, i, t]) => pin(id, A[id], t, i, 12, 13));
  C.reqAnchors.forEach((a, k) => pin('req' + k, a, REQS[k], '', 12.15, 13, 'req'));
  [['kickoff', 'Kickoff', 'people'], ['breakfast', T('Biznes-nonushta', 'Бизнес-завтрак'), 'coins'], ['content', T('Kontent kuni', 'Контент-день'), 'phone'], ['night', 'StartUppers Night', 'star'], ['demo', 'Demo Day', 'flag']]
    .forEach(([id, t, i]) => pin(id, A[id], t, i, 16, 17));
  pin('claude', A.tower, 'Claude', 'spark', 5, 6);
  pin('demo', A.stage, 'Demo Day', 'flag', 9, 10);
}

document.body.classList.add('beats');
/* ---------- extra lines that appear while scrolling ---------- */
const NOTES = {
  's-sardor': T('Uni hech kim tekshirmaydi. Hech kim soʻramaydi: «Xoʻsh, nima qilding?»', 'Его никто не проверяет. Никто не спросит: «Ну что, сделал?»'),
  's-weeks': T('Muammo dangasalikda emas. Muammo — yolgʻizlikda.', 'Проблема не в лени. Проблема в одиночестве.'),
  's-pct': T('Qolgan 85–95% — xuddi Sardor kabi.', 'Остальные 85–95% — как Сардор.'),
  's-club': T('Bir oqim — bir shahar. Unda siz uchun ham joy bor.', 'Один поток — один город. В нём есть место и для тебя.'),
  's-w0': T('Natija: Claudeʼda sozlangan loyiha, nisha guruhi va 8 haftalik reja.', 'Итог: настроенный проект в Claude, нишевая группа и план на 8 недель.'),
  's-w12': T('Birinchi haftaning yagona maqsadi — hech kimga kerak boʻlmagan narsani qilmaslik.', 'Единственная цель первой недели — не сделать то, что никому не нужно.'),
  's-w34': T('Mijozlardan pulni roʻyxatdan oʻtgandan keyin olamiz — hammasi qonuniy.', 'Деньги с клиентов берём после регистрации — всё по закону.'),
  's-w56': T('Bitta kontent kuni — butun oyga yetadigan rolik.', 'Один контент-день — роликов на весь месяц.'),
  's-w78': T('Demo Dayʼdan keyin qoʻlingizda: ishlayotgan biznes, 12 ta natija va 90 kunlik reja.', 'После Demo Day у тебя: работающий бизнес, 12 результатов и план на 90 дней.'),
  's-near': T('Har bir mahalla — alohida nisha guruhi: oʻz kuratori va shanbalik tahlili.', 'Каждый квартал — своя нишевая группа: свой куратор и субботний разбор.'),
  's-forever': T('Bitiruvchilar keyingi oqimlarga mentor boʻlib qaytishadi.', 'Выпускники возвращаются менторами в следующие потоки.')
};
Object.entries(NOTES).forEach(([id, t]) => { const c = $('#' + id + ' .card'); if (c) c.insertAdjacentHTML('beforeend', `<p class="note">${L(t)}</p>`); });

/* ---------- scroll → story position ---------- */
const steps = $$('#story > section');
// beats: the eyebrow and title come first, then every other block of the card, one per bit of scroll
const beats = steps.map(s => {
  const c = $('.card', s); if (!c) return [];
  const kids = [...c.children], h = kids.findIndex(k => /^H[12]$/.test(k.tagName));
  const first = kids.slice(0, h + 1), rest = kids.slice(h + 1);
  return [first, ...rest.map(k => [k])];
});
const shownBeats = steps.map(() => -1);
function showBeats(k, n) {
  if (shownBeats[k] === n) return;
  const grew = n > shownBeats[k] && shownBeats[k] >= 0;
  shownBeats[k] = n;
  beats[k].forEach((b, j) => b.forEach(el => el.classList.toggle('b-on', j < n)));
  if (grew && window.Sound) Sound.blip(n);
}
let tops = [], hs = [], vh = innerHeight;
function measure() {
  vh = innerHeight;
  steps.forEach(s => { const c = $('.card', s); if (c) s.style.setProperty('--ch', c.offsetHeight + 'px'); });
  tops = steps.map(s => s.offsetTop); hs = steps.map(s => s.offsetHeight);
}
let pos = 0, active = -1, raf = 0, lastChapter = -1;
const s0 = k => steps[k].dataset.actUz;
const act = $('#act'), prog = $('#prog');
function update() {
  raf = 0;
  const y = scrollY, c = y + vh * .5;
  let i = 0; while (i < steps.length - 1 && c >= tops[i + 1]) i++;
  const f = Math.max(0, Math.min(.999, (c - tops[i]) / hs[i]));
  pos = i === steps.length - 1 ? i : i + f;
  C.pos = pos;
  // active card: section whose area covers 62% of viewport height
  const line = y + vh * .62;
  let a = 0; while (a < steps.length - 1 && line >= tops[a + 1]) a++;
  if (a !== active) {
    active = a;
    steps.forEach((s, k) => s.classList.toggle('on', k === a));
    const s = steps[a]; act.textContent = ru() ? s.dataset.actRu : s.dataset.actUz;
    if (infoId && !(a === 11 || a === 12 || a === 16 || a === 5 || a === 9)) closeInfo();
  }
  // reveal the active card block by block: everything is out by the middle of the scene
  const fa = (y + vh * .5 - tops[a]) / hs[a];
  steps.forEach((s, k) => {
    const n = beats[k].length; if (!n) return;
    showBeats(k, k < a ? n : k > a ? 0 : Math.min(n, 1 + Math.floor(Math.max(0, fa + .02) / .5 * (n - 1) + .0001)));
  });
  if (a !== lastChapter) { if (lastChapter >= 0 && window.Sound && s0(a) !== s0(lastChapter)) Sound.chime(); lastChapter = a; }
  C.center = !!steps[a].querySelector('.card.center') || a === steps.length - 1;
  const dusk = Math.max(0, Math.min(1, pos - 16.6));
  html.style.setProperty('--glow', `rgba(232,138,74,${(dusk * .55).toFixed(3)})`);
  html.style.setProperty('--sky2', dusk > 0 ? `rgb(${16 + dusk * 30 | 0},${26 + dusk * 8 | 0},${48 - dusk * 6 | 0})` : '#101a30');
  prog.style.width = (y / Math.max(1, document.documentElement.scrollHeight - vh) * 100).toFixed(2) + '%';
  // Sardor's weeks
  if (i === 1 || i === 2) $$('#wk > div').forEach((d, k) => d.classList.toggle('on', i === 2 || f > .08 + k * .22));
  // module cycle and offline timeline follow scroll inside their step
  seq('#cycle', 10, i, f); seq('#offl', 16, i, f);
  // rhythm
  if (i === 13) { const d = Math.min(4, Math.floor(Math.max(0, f - .05) / .95 * 5)); seq('#days', 13, i, f, d); $('#dayline').innerHTML = L(DAYS[d]); }
  if (!C.ok) document.body.style.setProperty('--p', pos);
}
function seq(sel, at, i, f, forced) {
  const nodes = $$(sel + ' .node'); if (!nodes.length) return;
  const k = forced != null ? forced : i < at ? -1 : i > at ? nodes.length - 1 : Math.min(nodes.length - 1, Math.floor(f * 1.15 * nodes.length));
  nodes.forEach((n, j) => { n.classList.toggle('on', j <= k); n.classList.toggle('now', j === k); });
}
const req = () => { if (!raf) raf = requestAnimationFrame(update); };
addEventListener('scroll', req, { passive: true });
addEventListener('resize', () => { measure(); req(); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); req(); });
measure(); update();

/* ---------- scroll cue + chapter rail ---------- */
const cue = $("#cue"), cueN = $("#cue-n"), rail = $("#rail");
const chapters = [];
steps.forEach((s, k) => { const key = s.dataset.actUz; if (!chapters.length || chapters[chapters.length - 1].key !== key) chapters.push({ key, from: k, s }); });
rail.innerHTML = chapters.map((c, j) => `<button type="button" data-ch="${j}"><span>${L(T(c.s.dataset.actUz, c.s.dataset.actRu))}</span><i></i></button>`).join("");
const goStep = k => { const s = steps[k]; if (!s) return; const last = k === steps.length - 1; scrollTo({ top: last ? s.offsetTop : s.offsetTop + s.offsetHeight * .4 - innerHeight * .5, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
rail.addEventListener("click", e => { const b = e.target.closest("button"); if (b) goStep(chapters[+b.dataset.ch].from); });
cue.addEventListener("click", () => goStep(Math.min(steps.length - 1, Math.floor(pos + .6) + 1)));
let idleT = 0;
function cueUpdate() {
  const n = steps.length, here = Math.min(n, Math.floor(pos) + 1);
  cueN.textContent = here + " / " + n;
  cue.classList.toggle("gone", pos > n - 1.6);
  const ch = chapters.reduce((a, c, j) => (c.from <= Math.floor(pos) ? j : a), 0);
  $$("#rail button").forEach((b, j) => { b.classList.toggle("on", j === ch); b.classList.toggle("done", j < ch); });
  cue.classList.remove("idle"); clearTimeout(idleT);
  idleT = setTimeout(() => cue.classList.add("idle"), 2200);
}
addEventListener("scroll", () => requestAnimationFrame(cueUpdate), { passive: true });
cueUpdate();

/* pins follow the camera */
if (C.ok && C.onFrame) C.onFrame(p => {
  for (const q of pins) {
    const want = p >= q.from && p < q.to;
    if (want) {
      const s = C.toScreen(q.a);
      q.el.style.transform = `translate3d(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px,0)`;
      const show = want && s.vis;
      if (show !== q.on) { q.on = show; q.el.firstChild.classList.toggle('show', show); }
    } else if (q.on) { q.on = false; q.el.firstChild.classList.remove('show'); }
  }
});

/* ---------- language ---------- */
function setLang(l) {
  html.classList.toggle('ru', l === 'ru'); html.lang = l;
  store.set('su-lang', l);
  $$('.lang button').forEach(b => { b.classList.toggle('on', b.dataset.lang === l); b.setAttribute('aria-pressed', b.dataset.lang === l); });
  $$('[data-ph-uz]').forEach(i => i.placeholder = l === 'ru' ? i.dataset.phRu : i.dataset.phUz);
  const s = steps[Math.max(0, active)]; act.textContent = l === 'ru' ? s.dataset.actRu : s.dataset.actUz;
  fillSelect(); syncPlot(); daysLeft();
  measure(); req();
}
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

/* ---------- countdown ---------- */
function daysLeft() {
  const d = Math.ceil((new Date(CONFIG.kickoff + 'T10:00:00+05:00') - Date.now()) / 864e5);
  $('#days-left').textContent = d > 0 ? (ru() ? `До старта — ${d} дн.` : `Startgacha — ${d} kun.`) : '';
}

/* ---------- form ---------- */
$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  const name = $('#f-name').value.trim(), phone = $('#f-phone').value.replace(/[^\d+]/g, ''), tg = $('#f-tg').value.trim(), msg = $('#f-msg');
  if (!name || phone.replace(/\D/g, '').length < 12) { msg.textContent = ru() ? 'Напиши имя и телефон в формате +998 XX XXX XX XX' : 'Ism va telefonni +998 XX XXX XX XX formatida yozing'; return; }
  const lead = { name, phone, tg, plan, niche: me.niche, business: me.name, lang: ru() ? 'ru' : 'uz', at: new Date().toISOString() };
  let ok = true;
  if (CONFIG.leadEndpoint) { try { const r = await fetch(CONFIG.leadEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) }); ok = r.ok; } catch (err) { ok = false; } }
  else store.set('su-lead', JSON.stringify(lead));
  msg.textContent = ok ? (ru() ? `${name}, участок за тобой. Менеджер напишет в течение дня.` : `${name}, uchastka sizniki. Menejer bir kun ichida yozadi.`) : (ru() ? 'Не отправилось. Попробуй ещё раз.' : 'Yuborilmadi. Qayta urinib koʻring.');
  if (ok) e.target.querySelector('button').disabled = true;
});

setLang(ru() ? 'ru' : 'uz');
})();
