'use strict';
/* Funke — учитель внутри приложения: объяснения по шагам, вводный курс, разбор слов на части, проверка текстов без интернета. Грузится после plus.js. */
const XPL = window.EXPL || {}, VK = window.VORKURS || [], KU = window.KULTUR || [];
const xTitle = id => G[id] || [...VK, ...KU].find(v => v.id === id) || {t:id, ru:''};

/* ---------- объяснение по шагам ---------- */
const xStart = id => ({id, lines:XPL[id].map(xParse), i:0, ans:{}});
function xParse(l) {
  l = l.trim(); const c = l[0], b = l.slice(1).trim();
  if (c === '=') { const [de, ru, n] = b.split('|').map(x => x.trim()); return {k:'ex', de, ru, n}; }
  if (c === '!') return {k:'tip', t:b};
  if (c === '?') { const [a, why] = b.split('||'), p = a.split('|').map(x => x.trim()), o = p.slice(1); return {k:'q', q:p[0], a:o.find(x => x[0] === '*').slice(1).trim(), o:shuffle(o.map(x => x.replace(/^\*\s*/, ''))), why:why.trim()}; }
  return {k:'p', t:l};
}
/* [слово] в тексте объяснения можно послушать */
const xText = t => esc(t).replace(/\[([^\]]+)\]/g, (m, w) => `<button class="dw" data-act="say" data-t="${w.replace(/…/g, '')}">${w}</button>`);
function xStep(x, st, i) {
  if (st.k === 'ex') return `<div class="xs xex"><div><b>${tapText(st.de)}</b>${sayBtn(st.de.replace(/→|—/g, ','))}</div><em>${esc(st.ru || '')}</em>${st.n ? `<small>${esc(st.n)}</small>` : ''}</div>`;
  if (st.k === 'tip') return `<div class="xs xtip">${icon('bolt')}<p>${xText(st.t)}</p></div>`;
  if (st.k === 'p') return `<p class="xs">${xText(st.t)}</p>`;
  const g = x.ans[i], done = g !== undefined;
  return `<div class="xs xq"><b>${xText(st.q)}</b><div class="xo">${st.o.map((o, j) => `<button class="opt ${done ? (o === st.a ? 'right' : j === g ? 'wrong' : '') : ''}" data-act="xans" data-i="${i}" data-j="${j}" ${done ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>${done ? `<p class="xwhy"><b>${st.o[g] === st.a ? 'Верно!' : 'Не угадали, и это нормально.'}</b> ${xText(st.why)}</p>` : ''}</div>`;
}
function xView(x, sub, end) {
  const t = xTitle(x.id), last = x.i >= x.lines.length - 1, cur = x.lines[x.i], wait = cur.k === 'q' && x.ans[x.i] === undefined;
  return `<div class="ses">${bar((x.i + 1) / x.lines.length)}<div class="stitle">${icon('bolt')}<b>${esc(t.t)}</b><span>${esc(t.ru)}${sub ? ' · ' + sub : ''}</span></div>
   <div class="xl">${x.lines.slice(0, x.i + 1).map((st, i) => xStep(x, st, i)).join('')}</div>
   <div class="tray">${wait ? '<p class="mut c">Выберите ответ. Не знаете — угадайте.</p>' : `<button class="btn big" data-act="${last ? 'xend' : 'xnext'}">${last ? end : 'Дальше'}</button>`}${last ? '' : `<button class="link xskip" data-act="xend">Пропустить объяснение</button>`}</div></div>`;
}
const curX = () => session && (session.type === 'expl' ? session.x : session.x);
function xShow() { render(); const el = [...document.querySelectorAll('.xl > .xs')].pop(); if (el) { el.classList.add('new'); el.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); } }
SES.expl = () => {
  const s = session, x = s.x;
  if (!s.done) return xView(x, '', 'Готово');
  const list = VK.some(v => v.id === x.id) ? VK : KU.some(v => v.id === x.id) ? KU : null, nx = list && list[list.findIndex(v => v.id === x.id) + 1], r = G[x.id], l = r && LES.find(l => l.rule === x.id);
  const n = Object.keys(x.ans).length, ok = Object.entries(x.ans).filter(([i, j]) => x.lines[i].o[j] === x.lines[i].a).length;
  return `<div class="ses">${bar(1)}${r ? `<div class="stitle">${icon('grammatik')}<b>Шпаргалка: ${esc(r.t)}</b><span>${esc(r.ru)}</span></div><div class="card rb">${r.html}</div>` : ''}
   <div class="tray fin"><p><b>${r ? 'Разобрались!' : 'Прочитано!'}</b>${n ? ` Угадали сами: ${ok} из ${n}.` : ''} Искр: +${s.earned}</p><div class="row c">${nx ? `<button class="btn" data-act="expl" data-id="${nx.id}">Дальше: ${esc(nx.t)}</button>` : list === VK ? '<button class="btn" data-act="xlesson">К первому уроку</button>' : l && l.drills ? `<button class="btn" data-act="${S.lessons[l.id] ? 'drill' : 'lesson'}" data-id="${S.lessons[l.id] ? l.drills : l.id}">К упражнениям</button>` : ''}<button class="btn ghost" data-act="close">Готово</button></div></div></div>`;
};
/* в уроке: после фраз идёт объяснение, затем шпаргалка; если тему уже объясняли — сразу шпаргалка */
function toRule(s) {
  if (XPL[s.l.rule] && !S.expl[s.l.rule]) { s.stage = 'expl'; s.x = xStart(s.l.rule); } else s.stage = 'rule';
  render(); scrollTo(0, 0);
}
const xRow = (v, i) => `<button class="card ep ${S.expl[v.id] ? 'done' : ''}" data-act="expl" data-id="${v.id}"><span class="epn">${S.expl[v.id] ? '✓' : i + 1}</span><span><b>${esc(v.t)}</b><em>${esc(v.ru)}</em></span></button>`;
const vorkursBlock = () => `<section class="chap"><div class="chh"><span class="chn">0</span><div><b>Vorkurs</b><span>Как устроен немецкий: прочитайте перед первым уроком</span></div></div><div class="eps">${VK.map(xRow).join('')}</div></section>`;
const kulturBlock = () => `<h2 class="sh">Leben in Deutschland</h2><p class="mut">Короткие истории о жизни в Германии с нужными словами и фразами.</p><div class="eps">${KU.map(xRow).join('')}</div>`;
function xCard() {
  const v = VK.find(v => !S.expl[v.id]), k = KU.find(v => !S.expl[v.id]), x = v || k; if (!x) return '';
  return `<button class="card task" data-act="expl" data-id="${x.id}"><span class="tico">${icon(v ? 'bolt' : 'weg' in P ? 'weg' : 'wave')}</span><span><small>${v ? `Вводный курс · ${VK.indexOf(v) + 1} из ${VK.length}` : 'Жизнь в Германии'}</small><b>${esc(x.t)}</b><em>${esc(x.ru)}</em></span></button>`;
}

/* «Почему так?» после ошибки: правило урока, из которого задание */
function ruleForSrc(src) {
  const m = /^([dl]):(.+)$/.exec(src || ''); if (!m) return null;
  const l = m[1] === 'l' ? LBY[m[2]] : LES.find(x => x.drills === m[2]); return l ? G[l.rule] : null;
}
const whyBtn = e => ruleForSrc(e.src) && /^d:/.test(e.src) ? '<button class="whyb" data-act="why">Почему так?</button>' : '';

/* ---------- слова: из чего составлено и почему такой род ---------- */
let PARTS = null;
/* случайные совпадения: на самом деле слово составлено иначе */
const PWRONG = new Set('Notfall Passwort Bargeld Friedhof Lebkuchen Beispiel Rückfahrt Entscheidung Freitag Denkmal Vorteil Nachteil'.split(' '));
const PSTOP = new Set(['ung', 'ster', 'ente', 'uhr', 'ort', 'eis', 'rat', 'tor', 'ohr', 'bar']);
function partIndex() {
  PARTS = {n:{}, p:{}};
  for (const w of WORDS) {
    const b = bare(w.de); if (!/^[A-Za-zÄÖÜäöüß]{3,}$/.test(b)) continue; const k = b.toLowerCase();
    if (isNoun(w)) { if (!PARTS.n[k]) PARTS.n[k] = w; if (!PARTS.p[k] || !isNoun(PARTS.p[k])) PARTS.p[k] = w; if (/^[A-Za-zÄÖÜäöüß]+$/.test(w.f) && !PARTS.p[w.f.toLowerCase()]) PARTS.p[w.f.toLowerCase()] = w; }
    else { if (!PARTS.p[k]) PARTS.p[k] = w; if (/, /.test(w.f) && !/^(be|ge|er|ver|zer|ent)/.test(k)) { const st = k.replace(/e?n$/, ''); if (st.length > 2 && !PARTS.p[st]) PARTS.p[st] = w; } }
  }
}
function wordParts(w) {
  if (!isNoun(w) || PWRONG.has(bare(w.de))) return null; if (!PARTS) partIndex();
  const b = bare(w.de).toLowerCase(), g = w.de.slice(0, 3); if (b.length < 7 || / |-/.test(b)) return null;
  for (let i = 3; i <= b.length - 3; i++) {
    const tail = PARTS.n[b.slice(i)]; if (!tail || PSTOP.has(b.slice(i)) && b.slice(i) !== 'uhr' || tail.de.slice(0, 3) !== g) continue;
    const h = b.slice(0, i);
    for (const c of [h, h.replace(/s$/, ''), h.replace(/n$/, ''), h.replace(/en$/, ''), h.replace(/es$/, ''), h + 'e', h + 'en']) { const p = c.length > 2 && PARTS.p[c]; if (p && p.id !== w.id) return [p, tail]; }
  }
  return null;
}
const GEND = [[/(ung|heit|keit|schaft|tion|tät|ik|ei)$/, 'die', m => `Слова на -${m} всегда или почти всегда die`], [/(chen|lein)$/, 'das', m => `Всё, что на -${m}, всегда das`], [/(ismus|ling)$/, 'der', m => `Слова на -${m} всегда der`], [/(ment|um)$/, 'das', m => `Слова на -${m} обычно das`]];
function wordWhy(w) {
  if (!isNoun(w)) { const m = /^\S+ (\S+),/.exec(w.f.replace(/\bsich /, '')); return m && /, (hat|ist)/.test(w.f) && w.de.replace('sich ', '').startsWith(m[1]) ? `Приставка ${m[1]}- отделяется и уходит в конец предложения` : ''; }
  const p = wordParts(w); if (p) return `${esc(bare(p[0].de))} (${esc(gloss1(p[0].ru))}) + ${art(p[1].de)} (${esc(gloss1(p[1].ru))})`;
  const b = bare(w.de); for (const [re, a, f] of GEND) { const m = re.exec(b); if (m && b.length > m[1].length + 2 && w.de.startsWith(a)) return f(m[1]); }
  return '';
}

/* ---------- проверка текста прямо в приложении ---------- */
let CK = null;
const MODP = {sein:['bin', 'bist', 'ist', 'sind', 'seid'], haben:['habe', 'hast', 'hat', 'haben', 'habt'], werden:['werde', 'wirst', 'wird', 'werden', 'werdet'], 'können':['kann', 'kannst', 'kann', 'können', 'könnt'], 'müssen':['muss', 'musst', 'muss', 'müssen', 'müsst'], wollen:['will', 'willst', 'will', 'wollen', 'wollt'], 'dürfen':['darf', 'darfst', 'darf', 'dürfen', 'dürft'], sollen:['soll', 'sollst', 'soll', 'sollen', 'sollt'], 'mögen':['mag', 'magst', 'mag', 'mögen', 'mögt'], 'möchten':['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet'], wissen:['weiß', 'weißt', 'weiß', 'wissen', 'wisst']};
function ckIndex() {
  CK = {P:{}, g:{}, pl:new Set(), ist:new Set(), hat:new Set()};
  const put = (forms) => forms.forEach((f, i) => { (CK.P[f] = CK.P[f] || []).push({p:i, forms}); });
  Object.values(MODP).forEach(put);
  CK.pl.add('Eltern'); CK.pl.add('Großeltern');
  for (const w of WORDS) {
    const b = bare(w.de); if (CK.pl.has(b) && /ltern$/.test(b)) continue;
    if (isNoun(w)) { if (!/ /.test(b)) { if (/\(мн\.\)/.test(w.ru)) CK.pl.add(b); else (CK.g[b] = CK.g[b] || new Set()).add(w.de.slice(0, 3)); if (w.f) CK.pl.add(w.f); } continue; }
    if (!/, /.test(w.f) || / /.test(b)) continue;
    const [fin, perf] = w.f.replace(/\bsich\b/g, '').replace(/ +/g, ' ').trim().split(', '), fp = fin.trim().split(' '), er = fp[0], sep = fp[1] || '', part = perf.split(' ').pop();
    (/^ist/.test(perf) ? CK.ist : CK.hat).add(part);
    const inf = sep && b.startsWith(sep) ? b.slice(sep.length) : b; if (MODP[inf] || !/n$/.test(inf)) continue;
    const st = inf.replace(/e?n$/, ''), eT = /[td]$|(?:[bcdfgkpstvwxz]|ch)[mn]$/.test(st), du = /[^e]t$/.test(er) && /t$/.test(st) ? er + 'st' : /[sßzx]$/.test(er.replace(/t$/, '')) ? er : er.replace(/t$/, 'st');
    put([/eln$/.test(inf) ? st.replace(/el$/, 'le') : st + 'e', du, er, inf, st + (eT ? 'et' : 't')]);
  }
}
const PAST = /^(war|hatte|wurde|konnte|musste|wollte|durfte|sollte|mochte|könnte|würde|hätte|wäre|gab|kam|ging)(st|t|en|n|est|et)?$/;
const NONAME = new Set('Damen Linde Hause'.split(' ')), NOCAP = new Set('recht mitten waren zwölften'.split(' ')), PERS = {ich:0, du:1, er:2, man:2, wir:3, ihr:4};
const FRONT = new Set('heute gestern morgen dann danach zuerst jetzt später manchmal oft leider plötzlich abends morgens außerdem deshalb dort hier vorgestern übermorgen'.split(' '));
const SUBJ = new Set('ich du er wir ihr sie es man'.split(' ')), SUBC = new Set('weil dass obwohl wenn ob'.split(' '));
const DETS = {der:'m', das:'n', den:'mA', dem:'mnD'};
function checkText(text) {
  if (!CK) ckIndex(); if (!LEX) buildLex(); lookup('eins');
  const out = [], seen = new Set(), add = (bad, fix, why) => { const k = bad + '|' + why; if (!seen.has(k)) { seen.add(k); out.push({bad, fix, why}); } };
  const sents = text.replace(/\n+/g, ' \n').split(/(?<=[.!?])\s+|\n/).map(x => x.trim()).filter(Boolean);
  let prevComma = false;
  for (const sent of sents) {
    const cont = prevComma; prevComma = /,$/.test(sent);
    const greet = /,$/.test(sent) || wordsOf(sent).length < 4;
    if (!cont && /^[a-zäöü]/.test(sent) && !/^(ich|wir)\b/.test(sent)) add(sent.split(' ')[0], cap(sent.split(' ')[0]), 'Предложение начинается с большой буквы.');
    if (!/[.!?…,:“"]$/.test(sent) && !greet && !(sent === sents[sents.length - 1] && /(?:^| )[A-ZÄÖÜ]\S+ [A-ZÄÖÜ]\S+$/.test(sent))) add(sent.split(' ').slice(-2).join(' '), sent.split(' ').slice(-2).join(' ') + '.', 'В конце предложения нужен знак.');
    const clauses = sent.split(/[,;:–—„“"()]+|\b(?:und|aber|denn|oder)\b/).map(c => c.replace(/[.!?…]/g, ' ').trim().split(/\s+/).filter(Boolean));
    clauses.forEach((c, ci) => {
      const lc = c.map(x => x.toLowerCase());
      const fits = (t, p) => PAST.test(t) || (CK.P[t] || []).some(v => v.p === p || p === 2 && v.p === 2);
      /* лицо глагола */
      lc.forEach((t, i) => {
        if (!(t in PERS) || t === 'ihr' && !(i === 0 && ci === 0) ) return; const p = PERS[t]; if (lc.some(x => fits(x, p))) return;
        for (const j of [i + 1, i - 1]) { const v = lc[j]; if (!v || /^[A-ZÄÖÜ]/.test(c[j]) && j > 0) continue; const e = (CK.P[v] || [])[0]; if (e) { add(`${c[Math.min(i, j)]} ${c[Math.max(i, j)]}`, i < j ? `${c[i]} ${e.forms[p]}` : `${j === 0 && ci === 0 ? cap(e.forms[p]) : e.forms[p]} ${c[i]}`, `Глагол должен подходить к «${t}»: ${t} ${e.forms[p]}.`); break; } }
      });
      /* глагол на втором месте */
      if (ci === 0 || !lc.some(x => SUBC.has(x))) {
        let k = FRONT.has(lc[0]) ? 1 : /^(am|im|um)$/.test(lc[0] || '') && /^[A-ZÄÖÜ0-9]/.test(c[1] || '') ? (/^uhr$/.test(lc[2]) ? 3 : 2) : 0;
        if (k && ci === 0 && SUBJ.has(lc[k]) && lc[k + 1] && (CK.P[lc[k + 1]] || PAST.test(lc[k + 1]))) add(c.slice(0, k + 2).join(' '), [...c.slice(0, k), c[k + 1], c[k]].join(' '), 'Глагол стоит на втором месте, подлежащее уходит за него.');
      }
      /* придаточное: глагол в конец */
      const si = lc.findIndex(x => SUBC.has(x));
      if (si >= 0 && si < 2 && SUBJ.has(lc[si + 1]) && c.length > si + 3) { const v = lc[si + 2], last = lc[lc.length - 1], fin = x => PAST.test(x) || CK.P[x]; if (fin(v) && !fin(last)) add(c.slice(si).join(' '), [...c.slice(si, si + 2), ...c.slice(si + 3), c[si + 2]].join(' '), `После «${lc[si]}» глагол уходит в самый конец.`); }
      /* haben / sein в прошедшем */
      const pt = lc[lc.length - 1], hv = lc.find(x => /^(habe|hast|hat|haben|habt)$/.test(x));
      if (hv && CK.ist.has(pt) && !CK.hat.has(pt)) add(`${hv} … ${pt}`, `${MODP.sein[MODP.haben.indexOf(hv)]} … ${pt}`, 'Движение и смена состояния в прошедшем времени обычно с sein.');
      const sv = lc.find(x => /^(bin|bist|sind)$/.test(x));
      if (sv && CK.hat.has(pt) && !CK.ist.has(pt) && /^ge|ge[a-zäöü]+t$/.test(pt) && !/^(geschlossen|geöffnet|geboren|geeignet|gespeichert|gespannt|gewohnt|geschieden)$/.test(pt)) add(`${sv} … ${pt}`, `${MODP.haben[MODP.sein.indexOf(sv)]} … ${pt}`, 'Этот глагол в прошедшем времени с haben.');
      /* артикли и падеж после предлогов */
      c.forEach((n, i) => {
        if (!i || !CK.g[n] || CK.g[n].size > 1) return; const g = [...CK.g[n]][0], d = lc[i - 1], pr = lc[i - 2] || '', isPl = CK.pl.has(n);
        const m = /^(ein|kein|mein|dein|sein|ihr|unser)(e|en|em|er)?$/.exec(d), def = /^(der|die|das|den|dem)$/.test(d); if (!m && !def) return;
        const stem = m ? m[1] : '', e = m ? m[2] || '' : '', mk = (x, y) => m ? stem + y : x, K = x => i === 1 && ci === 0 ? cap(x) : x;
        const dat = mk(g === 'die' ? 'der' : 'dem', g === 'die' ? 'er' : 'em'), akk = mk(g === 'der' ? 'den' : g, g === 'der' ? 'en' : g === 'die' ? 'e' : ''), nom = mk(g, g === 'die' ? 'e' : '');
        if (/^(mit|bei|von|aus|zu|nach|seit)$/.test(pr) && !isPl) { if (d !== dat) add(`${pr} ${d} ${n}`, `${pr} ${dat} ${n}`, `После «${pr}» всегда Dativ. ${n} — ${g}.`); return; }
        if (/\bwas( \S+){0,2} für$/.test(lc.slice(0, i - 1).join(' '))) return; /* was für ein …: падеж не от für */
        if (/^(für|ohne|durch|gegen)$/.test(pr) && !isPl) { if (d !== akk) add(`${pr} ${d} ${n}`, `${pr} ${akk} ${n}`, `После «${pr}» всегда Akkusativ. ${n} — ${g}.`); return; }
        if (isPl) { if (d === 'das' && g !== 'das' || d === 'dem' && g === 'die') add(`${c[i - 1]} ${n}`, `${K(nom)} ${n}`, `Род другой: ${g} ${n}.`); return; }
        const better = i > 1 && g === 'der' && /^(ich|wir|du|er)$/.test(lc.find(x => SUBJ.has(x)) || '') && !lc.some(x => /^(bin|bist|ist|sind|war|waren|heiße|heißt|werde|wird)$/.test(x)) ? akk : nom;
        const bad = def ? (d === 'das' && g !== 'das') || (d === 'die' && g !== 'die') || (d === 'den' && g !== 'der') || (d === 'dem' && g === 'die') || (d === 'der' && g === 'das') : (e === '' && (g === 'die' || g === 'der' && better === akk && CK.P[pr])) || (e === 'e' && g !== 'die') || (e === 'en' && g !== 'der') || (e === 'em' && g === 'die') || (e === 'er' && g !== 'die' && stem !== 'unser');
        if (bad) add(`${c[i - 1]} ${n}`, `${K(d === 'den' || e === 'en' ? akk : better)} ${n}`, g === 'der' && e === '' && !def ? `Кого? Что? — Akkusativ: der ${n} → ${akk} ${n}.` : `Род другой: ${g} ${n}.`);
      });
      /* написание */
      c.forEach((t, i) => {
        if (/^[A-ZÄÖÜ][a-zäöüß]{4,}$/.test(t) && (i || ci) && !LEX[t.toLowerCase()] && !NONAME.has(t) && !lookup(t, '').gloss && !lookup(t, '').part) { const l = t.toLowerCase(), near = Object.keys(CK.g).filter(k => Math.abs(k.length - t.length) < 2 && k[0] === t[0] && lev(k.toLowerCase(), l) === 1); if (near.length) add(t, near[0], 'Возможно, опечатка.'); return; }
        if (!/^[a-zäöüß]{3,}$/.test(t) || NOCAP.has(t) || PAST.test(t)) return;
        if (/^(der|die|das|den|dem|(ein|kein|mein|dein|sein|ihr|unser)(e|en|em|er)?)$/.test(lc[i - 1] || '') && CK.g[cap(t)] && i === c.length - 1) { add(t, cap(t), 'Существительные пишутся с большой буквы.'); return; }
        const r = lookup(t, ''); 
        if (r.gloss) return;
        if (!r.part && r.ids.length) { if ((LEX[t] || []).length && LEX[t].every(id => isNoun(W[id])) && !CK.P[t]) add(t, cap(t), 'Существительные пишутся с большой буквы.'); return; }
        if (r.part) return;
        const um = t.replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/ue/g, 'ü').replace(/ss/g, 'ß'); if (LEX[um]) return;
        if (t.length < 4) return;
        const near = Object.keys(LEX).filter(k => Math.abs(k.length - t.length) < 2 && k[0] === t[0] && !/ /.test(k) && lev(k, t) === 1);
        if (near.length) { const k = near.sort((a, b) => (CK.P[b] ? 2 : 0) - (CK.P[a] ? 2 : 0) + (S.cards[LEX[b][0]] ? 1 : 0) - (S.cards[LEX[a][0]] ? 1 : 0)), nm = k => isNoun(W[LEX[k][0]]) && !CK.P[k] ? cap(k) : k; add(t, [...new Set(k.slice(0, 2).map(nm))].join(' / '), 'Возможно, опечатка.'); }
      });
    });
  }
  const words = wordsOf(text).length, conn = ['und', 'aber', 'denn', 'weil', 'dass', 'dann', 'deshalb', 'zuerst', 'danach', 'wenn', 'außerdem', 'leider'].filter(x => new RegExp('(^|[^a-zäöü])' + x + '($|[^a-zäöü])', 'i').test(text));
  return {items:out, words, sents:sents.length, conn};
}
function checkView(r, w) {
  const tips = []; if (r.words < 25) tips.push(`Пока ${r.words} слов. Для такого задания хорошо 30–40: добавьте одну деталь к каждому пункту.`);
  if (r.conn.length < 2) tips.push('Свяжите фразы: und, aber, denn, dann. Текст сразу зазвучит живее.'); else tips.push('Хорошие связки: ' + r.conn.join(', ') + '.');
  return `<div class="card chkr"><b>${r.items.length ? `Нашёл мест для исправления: ${r.items.length}` : 'Ошибок не нашёл. Sehr gut!'}</b>
   ${r.items.map(x => `<div class="cki"><p><s>${esc(x.bad)}</s> <b>${esc(x.fix)}</b></p><small>${esc(x.why)}</small></div>`).join('')}
   ${tips.map(t => `<p class="wf">${esc(t)}</p>`).join('')}
   <p class="mut small">Сверьтесь сами: все ли пункты вы упомянули? ${esc(w.pts.join(', '))}. Проверка ловит частые ошибки: род, глагол, порядок слов, написание. Остальное подскажет пример или Алина.</p></div>`;
}

Object.assign(ACT, {
  expl(el) { stopAudio(); session = {type:'expl', x:xStart(el.dataset.id), earned:0}; closePop(); render(); scrollTo(0, 0); },
  xnext() { const x = session.x; x.i++; xShow(); const st = x.lines[x.i]; if (st.k === 'ex') speak(st.de.replace(/→|—/g, ',')); },
  xans(el) { const x = session.x, i = +el.dataset.i, j = +el.dataset.j, st = x.lines[i]; if (x.ans[i] !== undefined) return; x.ans[i] = j; if (st.o[j] === st.a) { session.earned += 2; earn(2); } xShow(); },
  xend() {
    const s = session, x = s.x, full = x.i >= x.lines.length - 1, nw = full && !S.expl[x.id];
    if (full) { S.expl[x.id] = now(); if (nw) { s.earned += 10; earn(10); } else save(); }
    if (s.type === 'expl') { if (!full) { session = null; render(); scrollTo(0, 0); return; } s.done = true; } else s.stage = 'rule';
    render(); scrollTo(0, 0);
  },
  xagain() { const s = session; s.x = xStart(s.l.rule); s.stage = 'expl'; render(); scrollTo(0, 0); },
  xlesson() { const n = nextLesson(); if (n) startLesson(n.id); else { session = null; render(); } },
  why() { const s = session, g = ruleForSrc(s.ex[s.ei].src), p = document.getElementById('pop'); if (!g) return; p.innerHTML = `<div class="ph2"><b>${esc(g.t)}</b><button class="x" data-act="popx" aria-label="Закрыть">✕</button></div><div class="rb">${g.html}</div>`; p.classList.add('on'); p.scrollTop = 0; },
  wchk() { const s = session; if (wordsOf(s.text).length < 5) { toast('Напишите хотя бы пару предложений'); return; } s.chk = checkText(s.text); render(); const el = document.querySelector('.chkr'); if (el) el.scrollIntoView({block:'start', behavior:'smooth'}); }
});

/* запуск */
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
render();
if (role === 'student') syncAll();
