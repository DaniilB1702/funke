'use strict';
/* Funke — «Zeitreise» и находка дня. Тексты в reise.js, подстрочник и словарная шторка общие с читалкой (read.js). */
P.compass = '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>';
const RZ = (window.REISEN || []).map(src => {
  const L = src.trim().split('\n'), h = L[0].slice(2).split('|'), z = {id:h[0], y:h[1], place:h[2], t:h[3], ru:h[4], let:h[5], key:h[6], kru:h[7], hook:h[8], st:[]}, bk = [`# z-${z.id}|${z.t}|${z.ru}||zeit|`, `## ${z.t}|${z.ru}`]; let nb = 0, last = '';
  for (const l of L.slice(1)) {
    const c = l[0], b = l.slice(1).trim(), f = b.split('|');
    if (c === '1') { if (last !== '1') { bk.push('---'); z.st.push({k:'b', bi:nb++}); } bk.push(l); }
    else if (c === '>') z.st.push({k:'p', t:b});
    else if (c === '?') z.st.push({k:'q', q:b, o:[]});
    else if (c === '-') z.st[z.st.length - 1].o.push({de:f[0], ru:f[1], re:f[2], ok:f[3] === '1'});
    else z.st.push({k:{'!':'leg', '=':'ex', '+':'hot'}[c], h:c === '+' ? 'Что увидеть сегодня' : f[0], t:c === '+' ? b : f[1]});
    last = c;
  }
  const book = window.LPARSE(bk.join('\n')); z.bl = book.ch[0].bl.map(x => ({s:x[1], lv:1})); z.st.filter(s => s.k === 'q').forEach((s, i) => { const r = (i + z.st.length) % s.o.length; s.o = [...s.o.slice(r), ...s.o.slice(0, r)]; });
  BK[book.id] = book; (window.REISEB = window.REISEB || []).push(book); return z;
});
const RZB = Object.fromEntries(RZ.map(z => [z.id, z])), CHARGE = 40;
const EPO = (window.EPOCHEN || []).map(e => ({...e, z:e.s ? e.s.split(' ').map(i => RZB[i]) : []})); EPO[0].z = RZ.filter(z => !EPO.some(e => e.z.includes(z))); EPO.forEach(e => e.z.forEach(z => { z.ep = e; }));
const eNext = e => e.z.find(z => !zd(S)[z.id]), eCur = () => EPO.find(e => e.id === (S.reise || {}).ep) || EPO[0], eDone = e => e.z.filter(z => zd(S)[z.id]).length;
const zd = d => (d.reise && d.reise.done) || {}, zNext = () => eNext(eCur()) || EPO.map(eNext).find(Boolean), zCharge = () => clampN(S.xp - ((S.reise || {}).base || 0), 0, CHARGE), zReady = z => z.ep.z[0] === z || zCharge() >= CHARGE;

/* ---------- плакаты в духе гравюр: только красный, чёрный, белый ---------- */
const POST = (() => {
  const R = '#e3242b', K = '#111', V = '#fff', bg = c => `<rect width="320" height="150" fill="${c}"/>`, many = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
  const fir = (x, h, c = K) => `<path fill="${c}" d="M${x} ${150 - h}l${h * .2} ${h * .34}h-${h * .09}l${h * .17} ${h * .3}h-${h * .1}l${h * .16} ${h * .36}h-${h * .68}l${h * .16}-${h * .36}h-${h * .1}l${h * .17}-${h * .3}h-${h * .09}z"/>`;
  return {
    germanen: bg(R) + many(16, i => `<path stroke="${V}" stroke-opacity=".45" stroke-width="1.5" d="M${i * 22} ${i * 37 % 70}l-7 22"/>`) + [[20, 120], [66, 95], [250, 100], [300, 135], [110, 128], [212, 122]].map(a => fir(...a)).join('') + `<path fill="${K}" d="M136 150c0-34 10-50 24-50s24 16 24 50z"/><circle cx="160" cy="90" r="15" fill="${K}"/><path fill="${V}" d="M151 88l7 2-7 3zM169 88l-7 2 7 3z"/><path stroke="${V}" stroke-width="3" d="M193 150V52"/><path fill="${V}" d="M193 32l6 22h-12z"/>`,
    elefant: bg(K) + `<circle cx="160" cy="74" r="62" fill="${R}"/><path fill="${V}" d="M98 132V88c0-26 22-38 52-38h22c10-10 34-10 42 6 7 14 4 24 5 38 1 12 5 18 13 17v9c-16 3-23-8-24-24l-1-8c-4 6-10 9-17 9v35h-18v-24h-36v24z"/><path fill="none" stroke="${K}" stroke-width="2.5" d="M176 58c-9 6-10 26 2 32 9-2 12-14 10-27"/><circle cx="203" cy="68" r="2.6" fill="${K}"/><path fill="none" stroke="${V}" stroke-width="3" d="M98 88c-8 6-8 18-6 26"/><path fill="${V}" d="M176 45l-3-17 9 7 7-11 7 11 9-7-3 17z"/><path stroke="${V}" stroke-width="2" d="M0 133h320"/>`,
    hanse: bg(R) + `<path fill="${K}" d="M104 150V74l30-52 30 52v14h-8V74h8l30-52 30 52v76z" transform="translate(-4 0)"/><path fill="${R}" d="M146 150v-28a14 14 0 0 1 28 0v28z"/>` + many(4, i => `<path stroke="${V}" stroke-width="2" d="M106 ${84 + i * 14}h36M178 ${84 + i * 14}h36"/>`) + `<path fill="${V}" d="M20 126h62l-10 18H32z"/><path fill="${V}" d="M50 66v54H26c12-14 20-34 24-54zM54 74c14 10 20 28 20 46H54z"/><path fill="${V}" d="M250 150c-8-22 4-36 14-42l-4-9h22l-4 9c10 6 22 20 14 42z"/><path stroke="${R}" stroke-width="4" d="M258 109h26"/>`,
    gutenberg: bg(K) + `<path fill="${R}" d="M96 18h128v16H96zM100 34h14v104h-14zM206 34h14v104h-14zM84 136h152v14H84z"/><path fill="${V}" d="M154 34h12v28h-12z"/><path stroke="${R}" stroke-width="3" d="M150 40h20M150 48h20M150 56h20"/><path stroke="${V}" stroke-width="5" stroke-linecap="round" d="M160 58l84-14"/><path fill="${V}" d="M126 62h68v14h-68zM118 98h84v38h-84z"/>` + many(4, i => `<path stroke="${K}" stroke-width="2.5" d="M126 ${106 + i * 7}h30M164 ${106 + i * 7}h30"/>`) + `<text x="26" y="104" font-size="70" font-weight="900" font-family="Georgia,serif" fill="${V}">B</text><text x="250" y="116" font-size="60" font-weight="900" font-family="Georgia,serif" fill="${R}">a</text>`,
    luther: bg(R) + `<circle cx="262" cy="36" r="17" fill="${V}"/><path fill="${K}" d="M0 150c60-6 80-46 130-50h70c40 6 70 44 120 50z"/><path fill="${K}" d="M112 104V60h10v-8h8v8h8v-8h8v8h10v18l22-16 22 16v26zM206 104V44l13-24 13 24v60z"/><path fill="${V}" d="M172 84h11v15h-11z"/><path fill="${K}" d="M215 50h8v11h-8z"/><path stroke="${V}" stroke-width="2" fill="none" d="M32 34c24-20 34-14 40-22-2 16-14 28-36 28l-10 14"/>`,
    kartoffel: bg(K) + `<path fill="${V}" d="M270 18a24 24 0 1 0 20 38 28 28 0 0 1-20-38z"/>` + many(7, i => `<path stroke="${V}" stroke-width="2" fill="none" d="M${26 + i * 45} 120c-2-10-10-12-14-18M${26 + i * 45} 120c2-12 10-12 13-20"/><ellipse cx="${26 + i * 45}" cy="135" rx="16" ry="10" fill="${R}"/><circle cx="${21 + i * 45}" cy="133" r="1.5" fill="${K}"/><circle cx="${32 + i * 45}" cy="137" r="1.5" fill="${K}"/>`) + `<path stroke="${R}" stroke-width="5" d="M120 112h84M130 90v24M194 90v24"/><path fill="${V}" d="M146 112V76c0-10 28-10 28 0v36z"/><circle cx="163" cy="60" r="10" fill="${V}"/><path fill="${R}" d="M152 54l16-32 10 30z"/><text x="186" y="46" font-size="17" font-weight="800" fill="${V}">Z</text><text x="201" y="32" font-size="12" font-weight="800" fill="${V}">z</text>`,
    grimm: bg(R) + `<path fill="${V}" d="M160 136c-26-16-62-18-104-12V74c42-6 78-4 104 12 26-16 62-18 104-12v50c-42-6-78-4-104 12z"/><path stroke="${K}" stroke-width="2.5" d="M160 86v50"/>` + many(3, i => `<path stroke="${K}" stroke-width="2" d="M72 ${88 + i * 10}c26-3 48-2 72 5M248 ${88 + i * 10}c-26-3-48-2-72 5"/>`) + `<path fill="${K}" d="M153 88c5-20 3-34-6-44l7 3 3-14 5 15 9-9-5 15c-3 12-3 22 1 34z"/><circle cx="140" cy="32" r="15" fill="${K}"/><circle cx="162" cy="20" r="17" fill="${K}"/><circle cx="183" cy="33" r="14" fill="${K}"/><path fill="${V}" d="M206 34c10-10 20-8 26-2l10-2-7 7c-2 9-14 13-25 8l-11 5z"/><path fill="${K}" d="M66 72l-4-26 9 6 5-9 5 9 9-6-4 26z"/>`,
    benz: bg(K) + `<path fill="${R}" d="M0 128h320v22H0z"/>` + [[118, 100, 30], [206, 106, 24]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${V}" stroke-width="4"/>` + many(4, i => `<path stroke="${V}" stroke-width="2" d="M${x - r} ${y}h${2 * r}" transform="rotate(${i * 45} ${x} ${y})"/>`)).join('') + `<path fill="${V}" d="M84 84h84l30 18v7l-34-11H84z"/><path fill="${V}" d="M104 56h12v28h-12zM112 72h40v12h-40z"/><path stroke="${V}" stroke-width="3" d="M190 100V60M182 58h18"/><path fill="${R}" d="M128 74c0-22 6-28 14-28s14 8 14 28z"/><circle cx="143" cy="36" r="8" fill="${V}"/><path fill="${R}" d="M126 31h34l-8-6c0-9-18-9-18 0z"/><path stroke="${V}" stroke-width="2" d="M150 16l-14 14"/><circle cx="151" cy="15" r="3" fill="${V}"/><path stroke="${V}" stroke-width="3" d="M150 56l32 6"/>` + many(3, i => `<path stroke="${V}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" d="M${20 + i * 8} ${70 + i * 16}h34"/>`),
    mut: bg(K) + many(7, i => `<path stroke="#444" stroke-width="3" d="M${20 + i * 47} 150V${60 + Math.abs(3 - i) * 5}"/>`) + `<path fill="none" stroke="#444" stroke-width="3" d="M0 78c80-34 240-34 320 0"/>` + [[52, 40, 18], [108, 76, -24], [218, 28, 30], [266, 88, -14], [92, 118, 10], [200, 118, -32]].map(([x, y, a], i) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-13" y="-17" width="26" height="34" fill="${V}"/><path stroke="${K}" stroke-width="2" d="M-8-9H8M-8-2H8M-8 5H4"/></g>`).join('') + `<g transform="translate(158 62) rotate(8)"><rect x="-19" y="-25" width="38" height="50" fill="${R}"/><path stroke="${V}" stroke-width="3" d="M-12-14h24M-12-4h24M-12 6h24M-12 16H4"/></g>`,
    mauer: bg(R) + `<path fill="${V}" d="M130 150l-26-150h112l-26 150z" opacity=".95"/><path fill="${K}" d="M0 58h122l-10 18 14 16-12 22 12 36H0zM320 58H198l8 20-12 18 14 20-10 34h122z"/>` + many(2, i => `<path stroke="${R}" stroke-width="2" d="M${40 + i * 42} 58v92M${240 + i * 42} 58v92"/>`) + `<path fill="${K}" d="M-4 50h128v10H-4zM196 50h128v10H196z"/>` + [[148, 104], [166, 98], [182, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${K}"/><path fill="${K}" d="M${x - 8} 150v-28c0-14 16-14 16 0v28z"/>`).join('') + `<path stroke="${K}" stroke-width="4" stroke-linecap="round" d="M160 118l-6-28M172 118l8-30"/><path fill="${K}" d="M262 18l-9 17h7l-3 14 12-19h-7l4-12z"/>`
  };
})();
const poster = z => `<svg class="zp" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${POST[z.id] || window.POST2[z.id]}</svg>`;
const zYear = z => z.y.length < 3 ? z.y + ' n. Chr.' : z.y;

/* ---------- путешествие ---------- */
function zKey(z) { const i = z.key.toUpperCase().indexOf(z.let); return esc(z.key.slice(0, i)) + `<b>${esc(z.key[i])}</b>` + esc(z.key.slice(i + 1)); }
function zWords(z) { const seen = new Set(); z.bl.forEach(b => b.s.forEach(s => s.p.forEach(t => { if (!t.w || !t.g && !t.p) return; const id = resolve(t, s.de), w = W[id]; if (w && !known(id) && (isNoun(w) || verbOf(w) && !MODP[bare(w.de)])) seen.add(id); }))); return [...seen].sort((a, b) => (session.seen[b] ? 1 : 0) - (session.seen[a] ? 1 : 0)).slice(0, 10); }
SES.reise = () => {
  const s = session, z = s.rz, r = rd(), cur = z.st[s.i], end = s.i >= z.st.length - 1, wait = cur.k === 'q' && s.ans[s.i] === undefined;
  if (s.fin) return zFin(z);
  const step = (x, i) => {
    if (x.k === 'p') return `<p class="zs zn">${esc(x.t)}</p>`;
    if (x.k === 'b') return `<section class="zs lb ${s.trb[x.bi] ? 'tr' : ''}" data-b="${x.bi}"><div class="ltext" lang="de">${z.bl[x.bi].s.map((q, j) => `<span class="ls" data-s="${x.bi}.${j}">${sentHTML(q, x.bi, j)}<span class="lt">${esc(q.ru)}</span></span> `).join('')}</div><div class="ltool">${voice ? `<button data-act="lplay" data-b="${x.bi}">▶ Слушать</button>` : ''}<button data-act="ltrb" data-b="${x.bi}">${s.trb[x.bi] ? 'Скрыть перевод' : 'Перевод'}</button></div></section>`;
    if (x.k === 'q') { const a = s.ans[i], done = a !== undefined; return `<section class="zs zq"><p>${esc(x.q)}</p>${x.o.map((o, j) => `<button class="opt ${done && j === a ? (o.ok ? 'right' : 'pick') : ''}" data-act="zans" data-i="${i}" data-j="${j}"><b lang="de">${esc(o.de)}</b>${done || s.hint[i] ? `<em>${esc(o.ru)}</em>` : ''}</button>`).join('')}${done ? `<p class="zre">${esc(x.o[a].re)}</p>${x.o[a].ok ? '' : '<p class="mut small">Можно нажать и другие ответы.</p>'}` : s.hint[i] ? '' : `<button class="link" data-act="zhint" data-i="${i}">Показать перевод ответов</button>`}</section>`; }
    return `<section class="zs card zc ${x.k}"><small>${{leg:'Правда и легенда', ex:'Предмет для вашего музея', hot:'Сегодня'}[x.k]}</small><b>${esc(x.k === 'leg' && /легенда/.test(x.h) ? 'Как было на самом деле' : x.h)}</b><p>${esc(x.t)}</p></section>`;
  };
  return `<div class="ses reise g${r.gl} f${r.fs}">${bar((s.i + 1) / z.st.length)}<div class="zhead">${poster(z)}<div><span>${zYear(z)} · ${esc(z.place)}</span><h1>${esc(z.t)}</h1><em>${esc(z.ru)}</em></div></div>
   <div class="zl">${z.st.slice(0, s.i + 1).map(step).join('')}</div>
   <div class="tray">${wait ? '<p class="mut c">Выберите ответ</p>' : `<button class="btn big" data-act="${end ? 'zfin' : 'znext'}">${end ? 'Вернуться домой' : 'Дальше'}</button>`}</div></div>`;
};
function zFin(z) {
  const s = session, ws = zWords(z), can = ws.filter(id => !S.cards[id] && !S.want[id]), all = !eNext(z.ep);
  return `<div class="ses reise"><div class="sbar"><button class="x" data-act="close" aria-label="Закрыть">✕</button><b>Вы дома</b></div>
   <div class="zlet">${s.nw ? '<small>Вы привезли букву</small>' : '<small>Буква этой остановки</small>'}<b>${z.let}</b><span class="zkey">${zKey(z)}</span><em>${esc(z.kru)}</em></div>${slots(z.ep)}
   ${all ? zAll(z.ep) : `<p class="c mut">Искр: +${s.earned}. ${s.nw ? 'Соберите ещё 40 искр в уроках или словах, и молния зарядится для следующего прыжка.' : ''}</p>`}
   ${ws.length ? `<h2 class="sh">Слова из этого времени</h2><div class="card">${can.length > 1 ? `<button class="btn wide" data-act="zadd">Взять с собой все: ${can.length}</button>` : ''}${ws.map(wordRow).join('')}</div>` : ''}
   <div class="tray"><button class="btn big" data-act="ztrain">Закрепить: 5 коротких заданий</button><button class="btn ghost wide" data-act="close">К карте времени</button></div></div>`;
}
const slots = e => `<div class="zslots" aria-label="Тайное слово">${e.z.map(z => `<span class="${zd(S)[z.id] ? 'on' : ''}">${zd(S)[z.id] ? z.let : '?'}</span>`).join('')}</div>`;
const zAll = e => `<div class="card zall"><small>Тайное слово</small><b>${esc(e.w)}</b><p>${esc(e.wt)}</p></div>`;

/* ---------- карта времени ---------- */
SCR.reise = () => {
  const e = eCur(), nx = eNext(e), ex = e.z.filter(z => zd(S)[z.id]), ok = (S.fund || {}).ok || {}, fo = Object.keys(ok).map(Number).filter(i => FU[i] && FU[i].d[0] !== '#').reverse();
  return `<button class="back" data-act="go" data-r="heute">← Heute</button><h1 class="pt">Zeitreise</h1><p class="lead">Молния Funke умеет прыгать во времени. На каждой остановке вы сами говорите по-немецки и находите букву тайного слова.</p>
   <div class="zeps">${EPO.map(x => `<button class="zep ${x === e ? 'on' : ''}" data-act="zep" data-id="${x.id}" aria-pressed="${x === e}">${poster(x.z[{alt:0, kaiser:4, reich:0, kalt:5}[x.id]] || x.z[0])}<b>${esc(x.t)}</b><em>${eDone(x)} из ${x.z.length}</em></button>`).join('')}</div>
   <h2 class="zeh">${esc(e.ru)}</h2>${e.in ? `<details class="card rule" ${ex.length ? '' : 'open'}><summary><b>Эпоха за две минуты</b></summary>${e.in.split('|').map(p => `<p>${esc(p)}</p>`).join('')}</details>` : ''}
   ${slots(e)}${nx ? '' : zAll(e)}
   <div class="zmap">${e.z.map(z => { const d = zd(S)[z.id], c = z === nx, p = c && !zReady(z);
     return `<div class="zst ${d ? 'done' : c ? 'cur' : 'lock'}"><span class="zy">${z.y}</span>${d || c ? `<button class="card zcard" data-act="zopen" data-id="${z.id}" ${p ? 'disabled' : ''}>${poster(z)}<span class="zt"><b>${esc(z.t)}</b><em>${esc(z.place)} · ${esc(z.ru)}</em>${d ? '' : `<span class="zhk">${esc(z.hook)}</span>`}</span></button>${p ? chargeBar(z) : ''}` : `<div class="card zcard"><span class="zt"><b>${esc(z.place)}</b><em>${esc(z.hook)}</em></span></div>`}</div>`; }).join('')}</div>
   ${epoFacts(e)}
   ${ex.length ? `<h2 class="sh">Мой музей · ${ex.length} из ${e.z.length}</h2>${ex.map(z => { const x = z.st.find(q => q.k === 'ex'), h = z.st.find(q => q.k === 'hot'); return `<details class="card rule"><summary><b>${esc(x.h)}</b> · ${zYear(z)}</summary><p>${esc(x.t)}</p><p class="mut">${esc(h.t)}</p></details>`; }).join('')}` : ''}
   ${fo.length ? `<h2 class="sh">Находки дня · ${fo.length}</h2>${fo.map(i => `<details class="card rule"><summary><b>${esc(FU[i].q)}</b></summary>${fundTale(FU[i])}</details>`).join('')}` : ''}
   ${kulturBlock()}`;
};
/* короткие истории эпохи: по одной загадке, без ожидания следующего дня */
let zLast = -1;
function epoFacts(e) {
  const ids = FU.map((x, i) => i).filter(i => FU[i].d === '#' + e.id); if (!ids.length) return '';
  const ok = (S.fund || {}).ok || {}, old = ids.filter(i => ok[i] !== undefined && i !== zLast), cur = ids.includes(zLast) ? zLast : ids.find(i => ok[i] === undefined), more = ids.some(i => ok[i] === undefined);
  return `<h2 class="sh">Коротко и любопытно · ${ids.filter(i => ok[i] !== undefined).length} из ${ids.length}</h2>${cur === undefined ? '' : fundBox(cur, cur === zLast && more ? '<button class="btn wide" data-act="zmore">Ещё одна загадка</button>' : '')}${old.map(i => `<details class="card rule"><summary><b>${esc(FU[i].q)}</b></summary>${fundTale(FU[i])}</details>`).join('')}`;
}
const chargeBar = z => `<div class="zch"><span class="bar"><i class="lo" style="width:${pct(zCharge(), CHARGE)}%"></i></span><small>Молния заряжена на ${zCharge()} из ${CHARGE}. Искры дают уроки, слова и чтение.</small><div class="row"><button class="btn sm" data-act="daily">Зарядить тренировкой</button><button class="btn ghost sm" data-act="zopen" data-id="${z.id}">Прыгнуть сейчас</button></div></div>`;
function zeitCard() {
  const z = zNext(); if (!z) return `<button class="card task" data-act="go" data-r="reise"><span class="tico">${icon('compass')}</span><span><small>Zeitreise пройдена</small><b>Мой музей и находки</b><em>Вернитесь в любое время</em></span></button>`;
  const ok = zReady(z);
  return `<button class="card zcard zhome" data-act="${ok ? 'zopen' : 'go'}" data-id="${z.id}" data-r="reise">${poster(z)}<span class="zt"><small>Zeitreise · ${esc(z.ep.t)} · ${z.ep.z.indexOf(z) + 1} из ${z.ep.z.length}</small><b>${zYear(z)}, ${esc(z.place)}</b><em>${esc(z.hook)}</em>${ok ? '' : `<span class="pbar"><i style="width:${pct(zCharge(), CHARGE)}%"></i></span><em>До прыжка: ${CHARGE - zCharge()} искр</em>`}</span></button><button class="link zall-ep" data-act="go" data-r="reise">Все эпохи: ${EPO.filter(e => e !== z.ep).map(e => esc(e.t)).join(', ')}</button>`;
}

/* ---------- находка дня ---------- */
const FU = (window.FUNDE || '').trim().split('\n').map(l => { const f = l.split('|'); return {d:f[0], q:f[1], a:f[2], w:f[3].split(';'), t:f[4], de:f[5], ru:f[6]}; });
function fundToday() {
  const F = S.fund = Object.assign({ok:{}}, S.fund), t = day(); if (F.day === t && FU[F.id]) return F.id;
  let i = FU.findIndex((x, k) => x.d && x.d === t.slice(5) && F.ok[k] === undefined); if (i < 0) i = FU.findIndex((x, k) => !x.d && F.ok[k] === undefined); if (i < 0) i = FU.findIndex((x, k) => x.d[0] === '#' && F.ok[k] === undefined);
  if (i >= 0) { F.day = t; F.id = i; } return i;
}
const fundTale = x => `<p>${esc(x.t)}</p><p class="wex"><span class="rde">${tapText(x.de)}</span> ${sayBtn(x.de)}<em>${esc(x.ru)}</em></p>`;
function fundBox(i, foot) {
  const x = FU[i], a = ((S.fund || {}).ok || {})[i], done = a !== undefined, o = [x.a, ...x.w], r = (i * 2 + 1) % o.length, op = [...o.slice(r), ...o.slice(0, r)];
  return `<div class="card zf"><b>${esc(x.q)}</b>${done ? `<p class="zfa">${a ? 'Угадали:' : 'Ответ:'} ${esc(x.a)}</p>${fundTale(x)}${foot}` : `<div class="opts">${op.map(v => `<button class="opt" data-act="zfund" data-i="${i}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`}</div>`;
}
function fundCard() { const i = fundToday(); return FU[i] ? `<h2 class="sh">Находка дня</h2>${fundBox(i, '<p class="mut small">Завтра будет новая загадка.</p>')}` : ''; }
function zeitReport(d) { const l = RZ.filter(z => zd(d)[z.id]), f = Object.values((d.fund || {}).ok || {}); return l.length || f.length ? `<h2 class="sh">История и культура</h2><div class="card"><b>Путешествие во времени: ${l.length} из ${RZ.length}</b>${l.length ? `<ul class="chips">${l.map(z => `<li>${zYear(z)} <span class="mut">${esc(z.place)}</span></li>`).join('')}</ul>` : ''}<p class="mut">Находок о Германии: ${f.length}</p></div>` : ''; }
function zeitAI(d, L) { const l = RZ.filter(z => zd(d)[z.id]); if (l.length) L.push('- Путешествие по истории Германии, пройдено: ' + l.map(z => `${z.y} ${z.place} (${z.ru})`).join('; ')); }

/* реплики режем на отдельные предложения вместе с переводом */
function zPairs(z) { const cut = t => strip(t).replace(/[„“”«»]/g, '').split(/(?<=[.!?])\s+/).filter(Boolean), out = []; z.bl.forEach(b => b.s.forEach(q => { const d = cut(q.de), r = cut(q.ru); if (d.length === r.length) d.forEach((x, i) => out.push({de:x, ru:r[i]})); })); const seen = new Set(); return out.filter(x => !seen.has(x.de) && seen.add(x.de)); }
function zShow() { const y = scrollY; render(); scrollTo(0, y); const e = [...document.querySelectorAll('.zs')].pop(); if (e) { e.classList.add('new'); e.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); } }
Object.assign(ACT, {
  zopen(el) { stopAudio(); closePop(); S.reise = Object.assign({done:{}, base:0}, S.reise, {ep:RZB[el.dataset.id].ep.id}); session = {type:'reise', rz:RZB[el.dataset.id], i:0, ans:{}, hint:{}, trb:{}, lvb:{}, seen:{}, earned:0}; if (route() !== 'reise') history.replaceState(null, '', '#reise'); render(); scrollTo(0, 0); },
  znext() { const s = session; stopAudio(); closePop(); s.i++; zShow(); const x = s.rz.st[s.i]; if (x.k === 'b') playFrom(x.bi); },
  zans(el) { const s = session, i = +el.dataset.i, j = +el.dataset.j, o = s.rz.st[i].o[j]; stopAudio(); if (s.ans[i] === undefined && o.ok) { s.earned += 3; earn(3); } s.ans[i] = j; const y = scrollY; render(); scrollTo(0, y); speak(o.de); const e = document.querySelectorAll('.zq'); const l = [...e].find(q => q.querySelector(`[data-i="${i}"]`)); if (l) { const b = l.getBoundingClientRect(); if (b.bottom > innerHeight - 90) scrollBy({top:b.bottom - innerHeight + 100, behavior:'smooth'}); } },
  zhint(el) { session.hint[el.dataset.i] = 1; const y = scrollY; render(); scrollTo(0, y); },
  zfin() { const s = session, z = s.rz; stopAudio(); closePop(); const D = S.reise = Object.assign({done:{}, base:0}, S.reise); s.nw = !D.done[z.id]; const p = s.nw ? 25 : 5; s.earned += p; earn(p); if (s.nw) { D.done[z.id] = {t:now()}; D.base = S.xp; } save(); s.fin = true; render(); scrollTo(0, 0); },
  zadd() { zWords(session.rz).forEach((id, i) => { if (!S.cards[id] && !S.want[id]) S.want[id] = now() + i; }); save(); render(); toast('Слова в вашем словаре'); },
  ztrain() { const all = zPairs(session.rz), sh = shuffle(all.filter(x => { const n = wordsOf(x.de).length; return n > 2 && n < 9; })), ks = voice ? ['lis', 'build', 'dict', 'build', 'lis'] : ['build', 'build', 'build', 'build', 'build']; runEx('daily', session.rz.t, sh.slice(0, 5).map((x, i) => mkSent(ks[i], x, all))); },
  zfund(el) { const i = +el.dataset.i, ok = el.dataset.v === FU[i].a, F = S.fund = Object.assign({ok:{}}, S.fund); if (F.ok[i] !== undefined) return; F.ok[i] = ok ? 1 : 0; if (route() === 'reise') zLast = i; earn(ok ? 5 : 3); save(); const y = scrollY; render(); scrollTo(0, y); },
  zmore() { zLast = -1; const y = scrollY; render(); scrollTo(0, y); },
  zep(el) { zLast = -1; S.reise = Object.assign({done:{}, base:0}, S.reise, {ep:el.dataset.id}); save(); const y = scrollY; render(); scrollTo(0, y); }
});
