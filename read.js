'use strict';
/* Funke — читальный зал: книги в трёх уровнях сложности, подстрочник, переводчик по нажатию, личный словарь, свои тексты.
   Тексты — books-1.js и books-2.js, слова к ним — books-lex.js. Грузится после plus.js. */
P.book = '<path d="M12 6.5C10 4.8 7 4.2 3 4.5v14c4-.3 7 .3 9 2 2-1.7 5-2.3 9-2v-14c-4-.3-7 .3-9 2z"/><path d="M12 6.5v14"/>';
const LIB = window.LIB || [], BK = Object.fromEntries(LIB.map(b => [b.id, b]));
const LVN = {1:'Просто', 2:'Средне', 3:'Оригинал'}, LVS = {1:'A1', 2:'A2', 3:'как у автора'};
const RDD = {lv:1, gl:1, tr:0, fs:1, th:0}, rd = () => S.rd = Object.assign({}, RDD, S.rd);
const bst = id => S.books[id] || (S.books[id] = {ch:0, sc:0, done:{}, t:0});

/* ---------- слова из книг: такие же карточки, но вне тем ---------- */
const stems = s => String(s).toLowerCase().replace(/ё/g, 'е').split(/[^а-я]+/).filter(x => x.length > 2).map(x => x.slice(0, 4));
const fits = (ru, g) => { const a = stems(ru), b = stems(g); return a.some(x => b.some(y => x === y || x.slice(0, 3) === y.slice(0, 3))); };
const BFORM = []; /* [форма, id] */
(window.BOOKLEX || '').trim().split('\n').forEach(l => {
  const f = l.split('|');
  if (l[0] === '@') { const id = (byDe[bare(f[0].slice(1)).toLowerCase()] || [])[0]; if (id) (f[1] || '').split(' ').filter(Boolean).forEach(x => BFORM.push([x, id])); return; }
  const k = bare(f[0]).toLowerCase(), noun = /^(der|die|das) /.test(f[0]);
  let id = (byDe[k] || []).find(i => isNoun(W[i]) === noun && (!noun || W[i].de === f[0]) && fits(W[i].ru, f[1]));
  if (!id) {
    id = 'b:' + f[0]; if (W[id]) return;
    const w = {id, de:f[0], ru:f[1], topic:'buch', f:f[2] || ''};
    Object.defineProperty(w, 'ex', {get:() => exBook(id)[0]}); Object.defineProperty(w, 'exr', {get:() => exBook(id)[1]});
    W[id] = w; BOOKW.push(w); (byDe[k] = byDe[k] || []).push(id);
  }
  (f[3] || '').split(' ').filter(Boolean).forEach(x => BFORM.push([x, id]));
});
/* слова, которые ученик добавил сам, с собственным переводом */
const ownLoad = d => Object.entries(d.own || {}).forEach(([id, x]) => { if (!W[id]) { W[id] = {id, de:x[0], ru:x[1], topic:'buch', f:'', ex:x[2] || '', exr:x[3] || ''}; const k = bare(x[0]).toLowerCase(); (byDe[k] = byDe[k] || []).push(id); if (LEX) lexAdd(bare(x[0]), id, 1); } });
ownLoad(S);

/* ---------- прошедшее время сильных глаголов: сказки и классика рассказывают в Präteritum ---------- */
const PT = {};
'sein war;haben hatte;werden wurde;können konnte;müssen musste;dürfen durfte;wollen wollte;sollen sollte;mögen mochte;wissen wusste;gehen ging;stehen stand;kommen kam;geben gab;nehmen nahm;sehen sah;lesen las;essen aß;fressen fraß;trinken trank;finden fand;sprechen sprach;helfen half;treffen traf;werfen warf;sterben starb;brechen brach;stechen stach;erschrecken erschrak;bleiben blieb;schreiben schrieb;steigen stieg;scheinen schien;schreien schrie;leihen lieh;speien spie;reiten ritt;schneiden schnitt;leiden litt;greifen griff;beißen biss;reißen riss;gleiten glitt;streiten stritt;fahren fuhr;tragen trug;schlagen schlug;laden lud;waschen wusch;wachsen wuchs;schlafen schlief;laufen lief;lassen ließ;halten hielt;fallen fiel;rufen rief;heißen hieß;raten riet;braten briet;stoßen stieß;fangen fing;hängen hing;ziehen zog;fliegen flog;fliehen floh;verlieren verlor;schließen schloss;schießen schoss;bieten bot;riechen roch;kriechen kroch;frieren fror;genießen genoss;gießen goss;liegen lag;sitzen saß;bitten bat;tun tat;beginnen begann;schwimmen schwamm;singen sang;springen sprang;klingen klang;sinken sank;zwingen zwang;binden band;schwinden schwand;schlingen schlang;dringen drang;gewinnen gewann;spinnen spann;gelingen gelang;bringen brachte;denken dachte;kennen kannte;nennen nannte;rennen rannte;brennen brannte;senden sandte;heben hob;lügen log;betrügen betrog;befehlen befahl;empfehlen empfahl;stehlen stahl;geschehen geschah;vergessen vergaß;messen maß;treten trat;winden wand;schweigen schwieg;bergen barg;birst barst;weisen wies;graben grub;wiegen wog;schaffen schuf;schmelzen schmolz;werben warb;backen backte;biegen bog;gleichen glich;schieben schob;fließen floss;scheiden schied;streichen strich'.split(';').forEach(p => { const [i, x] = p.split(' '); PT[i] = x; });
const verbOf = w => { /* разбор карточки глагола: er-форма, приставка, причастие */
  if (isNoun(w) || !/, (hat|ist)/.test(w.f)) return null;
  const b = bare(w.de), refl = /^sich /.test(w.de), [fin, perf] = w.f.replace(/\bsich\b/g, '').replace(/ +/g, ' ').trim().split(', ');
  const fp = fin.trim().split(' '), sep = fp.length > 1 ? fp[fp.length - 1] : '', inf = sep && b.startsWith(sep) ? b.slice(sep.length) : b; if (/ /.test(b)) return null;
  return {b, refl, er:fp[0], sep, inf, st:inf.replace(/e?n$/, ''), part:perf.trim().split(' ').pop(), aux:/^ist/.test(perf) ? 'ist' : 'hat'};
};
const eT = st => /[td]$|(?:[bcdfgkpstvwxz]|ch)[mn]$/.test(st);
function praet(v) {
  if (PT[v.inf] && !(v.inf === 'schaffen' && /t$/.test(v.part)) && !(v.inf === 'wiegen' && /t$/.test(v.part))) return PT[v.inf];
  if (/t$/.test(v.part) && !/^(ge)?(brach|dach|kann|nann|rann|brann|sand)t$/.test(v.part.replace(v.sep, ''))) { const m = /^(be|ge|er|ver|zer|ent|emp|über|unter|miss|wider|hinter)(.+)$/.exec(v.inf); if (!(m && PT[m[2]] && /(ach|ann)t$/.test(v.part))) return v.st + (eT(v.st) ? 'ete' : 'te'); }
  const m = /^(be|ge|er|ver|zer|ent|emp|über|unter|miss|wider|hinter)(.+)$/.exec(v.inf); return m && PT[m[2]] ? m[1] + PT[m[2]] : '';
}
function present(v) {
  if (MODP[v.inf]) return MODP[v.inf]; const {inf, st, er} = v;
  const du = /[^e]t$/.test(er) && /t$/.test(st) ? er + 'st' : /[sßzx]$/.test(er.replace(/t$/, '')) ? er : er.replace(/t$/, 'st');
  return [/eln$/.test(inf) ? st.replace(/el$/, 'le') : st + 'e', du, er, inf, st + (eT(st) ? 'et' : 't')];
}
function pastAll(p) { return /e$/.test(p) ? [p, p + 'st', p, p + 'n', p + 't'] : [p, p + (/[sßz]$/.test(p) ? 'est' : /[td]$/.test(p) ? 'est' : 'st'), p, p + 'en', p + (/[td]$/.test(p) ? 'et' : 't')]; }
/* словарь форм: к обычным добавляем прошедшее время и формы из книг (вызывается из buildLex) */
function lexBooks() {
  for (const w of [...WORDS, ...BOOKW]) { const v = verbOf(w); if (!v) continue; const p = praet(v); if (p) pastAll(p).forEach(x => { lexAdd(x, w.id, !!v.sep); if (v.sep) lexAdd(v.sep + x, w.id); }); }
  BFORM.forEach(([x, id]) => { const a = LEX[x.toLowerCase()]; if (a && a.includes(id)) a.splice(a.indexOf(id), 1); lexAdd(x, id); });
  Object.keys(S.own || {}).forEach(id => W[id] && lexAdd(bare(W[id].de), id, 1));
}

/* ---------- слово в тексте → карточка ---------- */
const BADR = new Set(['aufstand=была открыта', 'Bergen=Берген', 'Deutsche=Германскую', 'Deutscher=германский']);
const NOCARD = new Set(['ei']); /* междометия, похожие на слова */
function resolve(t, sent) {
  if (t.r !== undefined) return t.r;
  const k = t.w.toLowerCase(); if (!LEX) buildLex();
  let ids = t.l ? byDe[bare(t.l).toLowerCase()] || [] : NOCARD.has(k) && t.g && !fits('яйцо', t.g) ? [] : [...new Set([...lookupIds(t.w, sent), ...(LEX[k] || [])])];
  /* в книгах отделяемые глаголы размечены, поэтому без пометки приставочный глагол не предлагаем */
  if (!t.l && !t.o) ids = ids.filter(id => { const v = verbOf(W[id]); return !(v && v.sep) || k.startsWith(v.sep); });
  if (!ids.length || BADR.has(t.w + '=' + t.g) || k === 'sein' && /^(его|её|сво)/.test(t.g || '')) return t.r = '';
  const big = /^[A-ZÄÖÜ]/.test(t.w), first = sent.replace(/^[^A-Za-zÄÖÜäöü]+/, '').startsWith(t.w);
  const sc = (id, i) => { const w = W[id], n = isNoun(w); return (t.g && fits(w.ru, t.g) ? 10 : 0) + (t.l && id[0] === 'b' && id[1] === ':' ? 1 : 0) + (big && !first ? (n ? 4 : 0) : !big ? (n ? -6 : 0) : 0) - i * .5; };
  const best = ids.map((id, i) => [sc(id, i), id]).sort((a, b) => b[0] - a[0])[0];
  return t.r = best[0] <= -5 && !t.l ? '' : best[1];
}
const lookupIds = (w, sent) => { const r = lookup(w, sent); return r.part ? [] : r.ids; };
/* где слово встречается в книгах */
let OCC = null;
function occ(id) {
  if (!OCC) { OCC = {}; LIB.concat(window.REISEB || []).forEach(b => b.ch.forEach((c, ci) => c.bl.forEach((x, bi) => [1, 2, 3].forEach(l => x[l].forEach(s => { const seen = new Set(); s.p.forEach(t => { if (!t.w) return; const r = resolve(t, s.de); if (r && !seen.has(r)) { seen.add(r); (OCC[r] = OCC[r] || []).push({b:b.id, ci, bi, l, s, w:t.w}); } }); }))))); }
  return OCC[id] || [];
}
const wc = s => wordsOf(s.de).length;
function exBook(id) { const o = occ(id).filter(x => wc(x.s) > 2 && wc(x.s) < 11).sort((a, b) => a.l - b.l || wc(a.s) - wc(b.s))[0]; return o ? [o.s.de, o.s.ru] : ['', '']; }

/* ---------- какая это форма ---------- */
const KONJ = /^(wär|hätt|könnt|müsst|dürft|möcht|würd|käm|säh|gäb|vergäß|bekäm|stünd|ständ|tät|wüsst|ließ?e$|weiterschlief|zurückhielt)/, KONJ1 = /^(sei|seien|könne|müsse|habe|werde|solle|wolle|dürfe)$/;
function formNote(tok, w, sent) {
  const k = tok.toLowerCase().replace(/’$/, ''), b = bare(w.de).toLowerCase(); if (k === b) return '';
  if (isNoun(w)) {
    const pl = (w.f || '').toLowerCase(), a = w.de.slice(0, 3);
    if (k === pl) return a === 'der' && /n$/.test(k) && (/e$/.test(b) || WEAKN.has(bare(w.de))) ? 'множественное число или не именительный падеж (den, dem, des)' : 'множественное число'; if (pl && k === pl + 'n') return 'множественное число, Dativ';
    if ((k === b + 's' || k === b + 'es') && a !== 'die') return `Genitiv: чей? чего? (des ${cap(k)})`;
    if (k === b + 'e' && a !== 'die') return `старая форма Dativ: dem ${cap(k)}, сейчас говорят dem ${cap(b)}`;
    return '';
  }
  const v = verbOf(w);
  if (v || MODP[b]) {
    const v2 = v || {inf:b, st:b.replace(/e?n$/, ''), sep:'', part:''}, base = v2.sep && k.startsWith(v2.sep) ? k.slice(v2.sep.length) : k;
    if (v && k === v.part.toLowerCase()) return `причастие (Partizip II): ${v.aux} ${v.part}`;
    if (v && v.sep && k === v.sep + 'zu' + v.inf) return `инфинитив с zu внутри: ${v.sep}-zu-${v.inf}`;
    const p = praet(v2), pr = MODP[b] || (v ? present(v2) : []);
    if (p && pastAll(p).includes(base)) return `прошедшее время (Präteritum) от ${w.de}`;
    if (KONJ.test(base)) return `Konjunktiv II: «${/möcht/.test(base) ? 'хотел бы' : '… бы'}», от ${w.de}`;
    const i = pr.indexOf(base); if (i >= 0 && base !== v2.inf) return `настоящее время: ${['ich', 'du', 'er / sie / es', 'wir', 'ihr'][i]} ${pr[i]}${v2.sep ? ' … ' + v2.sep : ''}`;
    if (KONJ1.test(base)) return `Konjunktiv I: так передают чужие слова, от ${w.de}`;
    if (/end/.test(base)) return `причастие «какой?»: -end, от ${w.de}`;
    if (base === v2.st || base === v2.st + 'e') return `приказ: ${cap(base)}! от ${w.de}`;
    return `форма глагола ${w.de}`;
  }
  if (/st(e|en|er|es)?$/.test(k) && !/st$/.test(b)) return `превосходная степень («самый») от ${w.de}`;
  if (k.startsWith(b.replace(/e$/, '')) && /(e|en|er|es|em)$/.test(k)) return `${w.de} с окончанием -${k.slice(b.replace(/e$/, '').length)}: оно зависит от рода и падежа`;
  return k[0] === b[0] ? `форма слова ${w.de}` : '';
}

/* ---------- словарная шторка читалки ---------- */
const known = id => { const c = S.cards[id]; return !!c && (c.kn || c.ivl >= 3); };
function tokAt(el) { const [bi, si, ti] = el.dataset.k.split('.').map(Number), l = curBlocks()[bi], s = l.s[si]; return {t:s.p[ti], s, si, bi}; }
const lkRow = id => { const w = W[id]; return `<div class="pw"><div><b>${art(w.de)}</b>${sayBtn(w.de)}<span>${esc(w.ru)}</span>${w.f ? `<small>${isNoun(w) && /^[A-Za-zÄÖÜäöüß]+$/.test(w.f) ? 'мн. ч.: die ' : ''}${esc(w.f)}</small>` : ''}${wordWhy(w) ? `<small class="wy">${wordWhy(w)}</small>` : ''}</div></div>`; };
function readPop(el) {
  const {t, s} = tokAt(el), p = document.getElementById('pop'), id = resolve(t, s.de), w = W[id], r = id ? {ids:[]} : lookup(t.w, s.de);
  document.querySelectorAll('.lw.sel').forEach(x => x.classList.remove('sel')); el.classList.add('sel');
  const v = w && verbOf(w), split = t.l && v && v.sep && !t.w.toLowerCase().startsWith(v.sep), g = t.g || (w ? gloss1(w.ru) : r.gloss || '');
  const note = !w ? '' : t.p ? `Приставка глагола ${w.de}. В предложении она отделилась и ушла в конец.` : [formNote(t.w, w, s.de), split ? `приставка ${v.sep} стоит дальше в предложении` : ''].filter(Boolean).join('; ');
  session.pw = {t, s, id, g};
  p.innerHTML = `<div class="ph2"><b>${esc(t.w)}</b>${sayBtn(t.w)}<button class="x" data-act="popx" aria-label="Закрыть">✕</button></div>
   <p class="lgl">${g ? esc(g) : t.p ? 'часть глагола' : '<span class="mut">перевода нет</span>'}</p>${note ? `<p class="lnote">${esc(cap(note))}</p>` : ''}
   ${w ? lkRow(id) : r.part && r.ids[0] ? `<p class="mut">Сложное слово. Его последняя часть:</p>${lkRow(r.ids[0])}` : ''}
   ${s.ru ? `<p class="lph"><b>Вся фраза</b>${esc(s.ru)}</p>` : ''}
   <div class="row lpb">${w ? `${S.cards[id] ? `<span class="inw">${known(id) ? 'вы это знаете' : 'уже учу'}</span>` : S.want[id] ? '<span class="inw">в моём словаре</span>' : '<button class="btn" data-act="ladd">+ В словарь</button>'}<button class="btn ghost" data-act="wort" data-id="${esc(id)}">Подробно</button>${known(id) ? '' : '<button class="btn ghost" data-act="lknow">Знаю</button>'}`
    : `<input id="lown" class="inp" value="${esc(g)}" placeholder="Ваш перевод" autocomplete="off"><button class="btn wide" data-act="ladd">+ В словарь</button>`}
   <button class="btn ghost" data-act="lsay">Послушать фразу</button></div>`;
  p.classList.add('on'); p.scrollTop = 0; speak(t.w); looked(t, s, id, g);
  setTimeout(() => { const a = el.getBoundingClientRect(), top = innerHeight - p.offsetHeight; if (a.bottom > top - 8) scrollBy({top:a.bottom - top + 40, behavior:'smooth'}); }, 30);
}
function looked(t, s, id, g) {
  if (!id && !g) return; const k = id || 'w:' + t.w, x = S.look[k] || (S.look[k] = {n:0}); x.n++; x.t = now(); if (!id) { x.w = t.w; x.g = g; }
  session.seen[k] = 1; const ks = Object.keys(S.look); if (ks.length > 300) ks.sort((a, b) => S.look[a].t - S.look[b].t).slice(0, ks.length - 300).forEach(q => delete S.look[q]);
  save();
}
/* обновляем пометки на словах без перерисовки, чтобы текст не прыгал */
function remark(id) { document.querySelectorAll('.lw').forEach(e => { const {t, s} = tokAt(e); if (resolve(t, s.de) === id) { e.classList.toggle('lrn', !!(S.want[id] || S.cards[id]) && !known(id)); e.classList.toggle('kn', known(id)); } }); }

/* ---------- читалка ---------- */
const own = () => { try { return JSON.parse(lsGet('funke-own') || '[]'); } catch (e) { return []; } };
const defG = k => (window.LDEF || {})[k];
function ownBlocks(text) {
  return text.split(/\n\s*\n|\n/).map(x => x.trim()).filter(Boolean).map(par => ({s:(par.match(/[^.!?…]+[.!?…]*["“”»«’]*\s*/g) || [par]).map(x => x.trim()).filter(Boolean).map(de => {
    const p = de.split(/([A-Za-zÄÖÜäöüßé]+(?:[-’'][A-Za-zÄÖÜäöüßé]+)*)/).map((x, i) => i % 2 ? {w:x, o:1} : x).filter(x => x !== '');
    p.forEach(t => { if (!t.w) return; const k = t.w.toLowerCase(); const d = defG(k); if (d || /^(d(er|ie|as|en|em|es)|ein(e|en|em|er|es)?)$/.test(k)) t.g = d || ''; else { const r = lookup(t.w, de); t.g = r.gloss || (r.ids[0] && !r.part ? gloss1(W[r.ids[0]].ru) : ''); } });
    return {p, de, ru:''}; })}));
}
function curBlocks() {
  const s = session; if (s.rz) return s.rz.bl; if (s.own) return s.obl || (s.obl = ownBlocks(s.own.text));
  return BK[s.b].ch[s.c].bl.map((x, i) => ({s:x[s.lvb[i] || rd().lv], lv:s.lvb[i] || rd().lv}));
}
function sentHTML(s, bi, si) {
  /* слово со знаками препинания вокруг не разрываем */
  const out = []; let cur = '', has = false; const flush = () => { if (cur) out.push(has ? `<span class="lu">${cur}</span>` : cur); cur = ''; has = false; };
  s.p.forEach((t, ti) => {
    if (typeof t === 'string') { t.split(/(\s+)/).forEach(x => { if (!x) return; if (/^\s+$/.test(x)) { flush(); out.push(' '); } else cur += `<span class="lp">${esc(x)}</span>`; }); return; }
    const id = resolve(t, s.de), kn = known(id), lr = !kn && (S.want[id] || S.cards[id]);
    cur += `<i class="w lw ${kn ? 'kn' : lr ? 'lrn' : ''}" data-act="lw" data-k="${bi}.${si}.${ti}">${esc(t.w)}<u>${esc(t.p ? '←' : t.g || '') || '&nbsp;'}</u></i>`; has = true;
  });
  flush(); return out.join('');
}
const seg = (act, cur, opts) => `<div class="seg">${opts.map(([v, n, sm]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${v === cur}">${n}${sm ? `<small>${sm}</small>` : ''}</button>`).join('')}</div>`;
SES.lese = () => {
  const s = session, r = rd(), b = s.own ? null : BK[s.b], ch = b && b.ch[s.c], bls = curBlocks(), poem = s.b === 'lyrik';
  const head = `<div class="lhead"><div class="lbar"><button class="x" data-act="close" aria-label="Закрыть">✕</button><div><b>${esc(b ? ch.t : s.own.t)}</b><span>${esc(b ? (b.ch.length > 1 ? `${b.t} · ${s.c + 1} из ${b.ch.length}` : b.au) : 'Свой текст')}</span></div>${voice ? `<button class="lib" data-act="lplay" aria-label="Слушать или остановить"><span class="lpi">▶</span></button>` : ''}<button class="lib ${s.set ? 'on' : ''}" data-act="lset" aria-label="Настройки чтения">Aa</button></div>
    ${b ? seg('llv', r.lv, [1, 2, 3].map(l => [l, LVN[l], LVS[l]])) : ''}
    ${s.set ? `<div class="lset"><span>Перевод под словами</span>${seg('lgl', r.gl, [[0, 'Нет'], [1, 'Незнакомые'], [2, 'Все']])}${b ? `<span>Перевод фраз</span>${seg('ltr', r.tr, [[0, 'По нажатию'], [1, 'Под каждой']])}` : ''}<span>Размер букв</span>${seg('lfs', r.fs, [[0, 'A'], [1, 'A+'], [2, 'A++']])}<span>Фон</span>${seg('lth', r.th, [[0, 'Белый'], [1, 'Чёрный']])}<span>Скорость голоса</span>${seg('lrt', S.rate, [[.7, 'Медленно'], [.9, 'Спокойно'], [1.05, 'Обычно']])}</div>` : ''}<div class="lprog"><i></i></div></div>`;
  const body = bls.map((x, bi) => `<section class="lb ${s.trb[bi] ? 'tr' : ''}" data-b="${bi}">${x.s.map((q, si) => `<span class="ls" data-s="${bi}.${si}">${sentHTML(q, bi, si)}${q.ru ? `<span class="lt">${esc(q.ru)}</span>` : ''}</span> `).join('')}
    <div class="ltool">${voice ? `<button data-act="lplay" data-b="${bi}">▶ Слушать</button>` : ''}${b && !r.tr ? `<button data-act="ltrb" data-b="${bi}">${s.trb[bi] ? 'Скрыть перевод' : 'Перевод'}</button>` : ''}${b && x.lv > 1 ? `<button data-act="llb" data-b="${bi}" data-v="${x.lv - 1}">Проще</button>` : ''}${b && x.lv < 3 ? `<button data-act="llb" data-b="${bi}" data-v="${x.lv + 1}">${x.lv === 2 ? 'Оригинал' : 'Сложнее'}</button>` : ''}</div></section>`).join('');
  return `<div class="ses lese g${r.gl} f${r.fs} ${r.tr ? 'alltr' : ''} ${poem ? 'poem' : ''}">${head}
   ${!Object.keys(S.look).length ? '<p class="card soft ltip">Нажмите на любое слово: появятся перевод, форма и кнопка «В словарь». Перевод под словами настраивается кнопкой Aa.</p>' : ''}
   <div class="ltext" lang="de">${body}</div>${b ? endView(b, ch) : `<div class="tray"><button class="btn ghost wide" data-act="ogpt">Упростить через ChatGPT</button><button class="btn ghost warn wide" data-act="odel">${s.arm ? 'Точно удалить?' : 'Удалить текст'}</button></div>`}</div>`;
};
const seenRow = k => { const w = W[k], x = S.look[k] || {}; return w ? wordRow(k) : `<div class="pw"><div><b>${esc(x.w || k.slice(2))}</b><span>${esc(x.g || '')}</span></div></div>`; };
function endView(b, ch) {
  const s = session, st = bst(b.id), seen = Object.keys(s.seen).filter(k => W[k] || S.look[k]), can = seen.filter(k => W[k] && !S.cards[k] && !S.want[k]), n = Object.keys(s.rq).length;
  return `<div id="lend"><h2 class="sh">Поняли? Richtig oder falsch</h2>${ch.q.map(([t, v, ex], i) => { const a = s.rq[i], done = a !== undefined;
     return `<div class="card rq"><p>${tapText(t)}</p><div class="rqb">${[true, false].map(x => `<button class="opt ${done ? (x === v ? 'right' : a === x ? 'wrong' : '') : ''}" data-act="lqa" data-i="${i}" data-v="${x ? 1 : 0}" ${done ? 'disabled' : ''}>${x ? 'Richtig' : 'Falsch'}</button>`).join('')}</div>${done ? `<p class="rex ${a === v ? 'good' : 'bad'}"><b>${a === v ? 'Верно.' : 'Не совсем.'}</b> ${esc(ex || '')}</p>` : ''}</div>`; }).join('')}
   <div id="lseen">${seen.length ? `<h2 class="sh">Слова, которые вы смотрели</h2><div class="card">${can.length > 1 ? `<button class="btn wide" data-act="laddall">Добавить все в словарь: ${can.length}</button>` : ''}${seen.map(seenRow).join('')}</div>` : ''}</div>
   <div class="tray">${s.fin ? `<p class="c"><b>Глава прочитана!</b> Искр: +${s.earned}</p>${b.ch[s.c + 1] ? `<button class="btn big" data-act="lopen" data-id="${b.id}" data-c="${s.c + 1}">Дальше: ${esc(b.ch[s.c + 1].t)}</button>` : rd().lv < 3 ? `<button class="btn big" data-act="lnext">Прочитать уровнем выше</button>` : ''}<button class="btn ghost wide" data-act="close">К книгам</button>`
     : `<button class="btn big" data-act="lfin">${n < ch.q.length ? 'Закончить без вопросов' : 'Глава прочитана'}</button>`}</div></div>`;
}
/* место в тексте: сцены на всех уровнях одинаковые, поэтому при смене уровня остаёмся на той же */
const hh = () => { const h = document.querySelector('.lhead'); return h ? h.offsetHeight : 0; };
function topBlock() { const y = hh() + 24; const l = [...document.querySelectorAll('.lb')]; const i = l.findIndex(x => x.getBoundingClientRect().bottom > y); return i < 0 ? l.length - 1 : i; }
function goBlock(i, off = 8) { const e = document.querySelector(`.lb[data-b="${i}"]`); if (e) scrollTo(0, Math.max(0, i ? e.getBoundingClientRect().top + scrollY - hh() - off : 0)); prog(); }
function keep(f) { const i = topBlock(), e = document.querySelector(`.lb[data-b="${i}"]`), y = e ? e.getBoundingClientRect().top : 0, end = document.getElementById('lend'), inEnd = end && end.getBoundingClientRect().top < innerHeight / 2, ey = inEnd ? end.getBoundingClientRect().top : 0; f(); render(); const n = inEnd ? document.getElementById('lend') : document.querySelector(`.lb[data-b="${i}"]`); if (n) scrollBy(0, n.getBoundingClientRect().top - (inEnd ? ey : Math.max(y, -n.offsetHeight + hh() + 60))); prog(); }
function prog() { const p = document.querySelector('.lprog i'), t = document.querySelector('.ltext'); if (!p || !t) return; const r = t.getBoundingClientRect(); p.style.width = clampN((innerHeight - r.top) / Math.max(1, r.height) * 100, 0, 100) + '%'; }
let scT = 0;
addEventListener('scroll', () => {
  if (!session || session.type !== 'lese') return; prog(); if (now() - scT < 1500) return; scT = now(); tick();
  if (session.own) return; const st = bst(session.b), i = topBlock(); if (st.sc !== i) { st.sc = i; st.t = now(); lsSet(KEY, JSON.stringify(Object.assign(S, {t:now()}))); schedulePush(); }
}, {passive:true});
function openBook(id, c, sc) {
  stopAudio(); closePop(); const st = bst(id); if (c !== st.ch) { st.ch = c; st.sc = 0; } if (sc != null) st.sc = sc; st.t = now(); save();
  session = {type:'lese', b:id, c, lvb:{}, trb:{}, rq:{}, seen:{}, earned:0}; render(); goBlock(st.sc);
}
/* чтение вслух подряд, с подсветкой фразы */
function playFrom(bi, si = 0, one) {
  if (!voice) return; const list = []; curBlocks().forEach((x, i) => x.s.forEach((q, j) => { if (i > bi || i === bi && j >= si) list.push([i, j, q]); }));
  const me = ++audioTok; speechSynthesis.cancel(); const s = session; if (s.rz) list.splice(0, list.length, ...list.filter(x => x[0] === bi));
  const clear = () => document.querySelectorAll('.ls.now').forEach(x => x.classList.remove('now'));
  const step = n => {
    clear(); const btn = document.querySelector('.lpi'); if (me !== audioTok || session !== s) return; if (n >= (one ? 1 : list.length)) { if (btn) btn.textContent = '▶'; return; }
    const [i, j, q] = list[n], el = document.querySelector(`.ls[data-s="${i}.${j}"]`); if (el) { el.classList.add('now'); const r = el.getBoundingClientRect(); if (!one && (r.top < hh() + 10 || r.bottom > innerHeight - 40)) scrollBy({top:r.top - hh() - 60, behavior:'smooth'}); } if (btn && !one) btn.textContent = '■';
    const u = new SpeechSynthesisUtterance(strip(q.de).replace(/[‚‘’]/g, '').replace(/\[…\]/g, '').replace(/ [–—] /g, ', ')); u.voice = voice; u.lang = voice.lang; u.rate = S.rate || .9; u.onend = () => { if (me === audioTok) { lastAct && tick(); setTimeout(() => step(n + 1), 220); } }; speechSynthesis.speak(u);
  };
  step(0);
}

/* ---------- слово во всех подробностях ---------- */
const WEAKN = new Set('Mensch Herr Nachbar Student Polizist Tourist Musikant Stadtmusikant Prokurist Patient Präsident Journalist Assistent Praktikant Pilot Soldat Held Bär Bauer Automat Architekt'.split(' '));
function wordTable(w) {
  if (isNoun(w)) {
    const a = w.de.slice(0, 3), b = bare(w.de), pl = /^[A-Za-zÄÖÜäöüß]+$/.test(w.f) ? w.f : '', wk = a === 'der' && (WEAKN.has(b) || /e$/.test(b) && /n$/.test(pl)) ? b === 'Herr' ? 'Herrn' : pl : b; if (/ /.test(b) || /\(мн/.test(w.ru)) return '';
    const row = (n, q, x, y) => `<tr><td>${n}<small>${q}</small></td><td>${x}</td>${pl ? `<td>${y}</td>` : ''}</tr>`;
    return `<table><tr><th>Падеж</th><th>Один</th>${pl ? '<th>Много</th>' : ''}</tr>${row('Nominativ', 'кто? что?', `${a} ${b}`, 'die ' + pl)}${row('Akkusativ', 'кого? что?', a === 'der' ? `<b>den</b> ${wk}` : `${a} ${b}`, 'die ' + pl)}${row('Dativ', 'кому? где?', a === 'die' ? `<b>der</b> ${b}` : `<b>dem</b> ${wk}`, `<b>den</b> ${pl}${/[ns]$/.test(pl) ? '' : 'n'}`)}</table>`;
  }
  const v = verbOf(w); if (!v) return '';
  const P5 = ['ich', 'du', 'er / sie / es', 'wir / sie', 'ihr'], R = ['mich', 'dich', 'sich', 'uns', 'euch'], pr = present(v), pt = praet(v), pa = pt ? pastAll(pt) : null, x = (f, i) => `${f}${v.refl ? ' ' + R[i] : ''}${v.sep ? ` … <b>${v.sep}</b>` : ''}`;
  return `<table><tr><th></th><th>Сейчас</th>${pa ? '<th>Рассказ о прошлом</th>' : ''}</tr>${P5.map((p, i) => `<tr><td>${p}</td><td>${x(pr[i], i)}</td>${pa ? `<td>${x(pa[i], i)}</td>` : ''}</tr>`).join('')}</table><p class="wf">В разговоре о прошлом: ich ${v.aux === 'ist' ? 'bin' : 'habe'}${v.refl ? ' mich' : ''} … ${esc(v.part)}</p>`;
}
function family(w) { /* однокоренные и составные слова */
  const v = verbOf(w), b = bare(w.de).toLowerCase(), root = v ? v.inf : b; if (root.length < 4 || / /.test(root)) return [];
  const stem = root.replace(/e?n$/, ''), same = x => { const y = bare(x.de).toLowerCase(); return x.id !== w.id && y !== b && !/ /.test(y) && (y.endsWith(root) && y.length - root.length > 1 || y.startsWith(stem.length > 4 ? stem : root)); };
  return [...WORDS, ...BOOKW].filter(same).filter((x, i, a) => a.findIndex(y => y.de === x.de) === i).slice(0, 10);
}
SES.wort = () => {
  const s = session, w = W[s.id], c = S.cards[s.id], o = occ(s.id).filter((x, i, a) => a.findIndex(y => y.s.de === x.s.de) === i).sort((a, b) => a.l - b.l || wc(a.s) - wc(b.s)).slice(0, 6), ex = exampleFor(w), fam = family(w), tb = wordTable(w), why = wordWhy(w);
  return `<div class="ses wort"><div class="sbar"><button class="x" data-act="close" aria-label="Назад">←</button><b>Слово подробно</b></div>
   <div class="fc open"><div class="flt">${art(w.de)}</div>${sayBtn(w.de)}<hr><div class="fru">${esc(w.ru)}</div>${w.f ? `<p class="wf">${isNoun(w) && /^[A-Za-zÄÖÜäöüß]+$/.test(w.f) ? 'мн. ч.: die ' : ''}${esc(w.f)}</p>` : ''}${why ? `<p class="wwhy">${why}</p>` : ''}</div>
   <div class="row">${c || S.want[s.id] ? `<span class="inw wst">${c ? known(s.id) ? 'Вы знаете это слово' : 'Слово на повторении' : 'В вашем словаре, ждёт первого показа'}</span>` : `<button class="btn" data-act="wadd" data-id="${esc(s.id)}">+ В словарь</button>`}<button class="btn ghost" data-act="wtrain" data-id="${esc(s.id)}">Потренировать сейчас</button></div>
   ${tb ? `<h2 class="sh">${isNoun(w) ? 'Как меняется артикль' : 'Формы'}</h2><div class="card">${tb}</div>` : ''}
   ${ex || o.length ? `<h2 class="sh">Как употребляют</h2><div class="card">${ex && !o.some(x => x.s.de === ex[0]) ? `<p class="wexr"><span class="rde">${tapText(ex[0])}</span> ${sayBtn(ex[0])}<em>${esc(ex[1])}</em></p>` : ''}${o.map(x => `<p class="wexr"><span class="rde">${tapText(x.s.de)}</span> ${sayBtn(x.s.de)}<em>${esc(x.s.ru)}</em><small>${esc(BK[x.b].t)}${BK[x.b].kind === 'zeit' ? '' : ', ' + LVN[x.l].toLowerCase()}</small></p>`).join('')}</div>` : ''}
   ${fam.length ? `<h2 class="sh">Родственные слова</h2><div class="card">${fam.map(x => wordRow(x.id)).join('')}</div>` : ''}</div>`;
};

/* ---------- мой словарь ---------- */
const mineIds = d => [...new Set([...Object.keys(d.want || {}), ...Object.keys(d.cards || {}).filter(id => /^[bo]:/.test(id))])].filter(id => W[id]);
function mineCard() {
  const l = mineIds(S), wt = l.filter(id => !S.cards[id]).sort((a, b) => S.want[b] - S.want[a]), lr = l.filter(id => S.cards[id]); if (!l.length) return '';
  const all = [...wt, ...lr];
  return `<section class="card poolc"><div class="poolh"><div><b>Мой словарь</b><em>${l.length} ${wt.length ? `· ещё не показаны: ${wt.length}` : '· все уже на повторении'}</em></div><button class="btn" data-act="mine">Учить</button></div><details><summary>Показать слова</summary>${all.slice(0, 120).map(id => `<button class="mw" data-act="wort" data-id="${esc(id)}"><b>${art(W[id].de)}</b><span>${esc(W[id].ru)}</span></button>`).join('')}</details></section>`;
}

/* ---------- библиотека ---------- */
let bookId = '';
const cntOf = (ch, l) => ch.bl.reduce((a, x) => a + x[l].reduce((q, s) => q + wc(s), 0), 0);
const bookWords = (b, l) => b.ch.reduce((a, c) => a + cntOf(c, l), 0);
const mins = n => Math.max(1, Math.round(n / 70));
const doneN = (d, b) => Object.keys(((d.books || {})[b.id] || {}).done || {}).length;
const cover = b => `<span class="cov ${b.kind}"><i>${esc(b.t.replace(/^(Der|Die|Das|Vor dem) /, '')[0].toUpperCase())}</i></span>`;
const bookBtn = b => { const n = doneN(S, b), st = S.books[b.id]; return `<button class="card bk" data-act="book" data-id="${b.id}">${cover(b)}<span><b>${esc(b.t)}</b><em>${esc(b.ru)}</em><small>${esc(b.au)} · ${b.ch.length > 1 ? `${b.ch.length} ${b.ch.length < 5 ? 'главы' : 'глав'} · ` : ''}${bookWords(b, rd().lv)} слов</small>${n || st && st.t ? `<span class="pbar"><i style="width:${pct(n, b.ch.length)}%"></i></span>` : ''}</span></button>`; };
const lastBook = () => LIB.filter(b => S.books[b.id] && S.books[b.id].t && doneN(S, b) < b.ch.length).sort((a, b) => S.books[b.id].t - S.books[a.id].t)[0];
function bookCard() {
  const l = lastBook(), b = l || LIB.find(x => !doneN(S, x)); if (!b) return ''; const st = S.books[b.id], ci = l ? st.ch : 0, ch = b.ch[ci];
  return `<button class="card task" data-act="${l ? 'lopen' : 'book'}" data-id="${b.id}" data-c="${ci}"><span class="tico">${icon('book')}</span><span><small>${l ? 'Читаю дальше' : 'Книга для чтения'}</small><b>${esc(b.t)}</b><em>${l ? `${esc(ch.ru)}${b.ch.length > 1 ? ` · глава ${ci + 1} из ${b.ch.length}` : ''}` : `${esc(b.ru)} · с переводом под словами`}</em></span></button>`;
}
SCR.lesen = () => {
  const b = BK[bookId], r = rd();
  if (b) { const st = S.books[b.id] || {done:{}};
    return `<button class="back" data-act="book" data-id="">← Все книги</button><div class="bkh">${cover(b)}<div><h1>${esc(b.t)}</h1><p>${esc(b.ru)}</p><small>${esc(b.au)}</small></div></div><p class="lead">${esc(b.about)}</p>
     <h2 class="sh">Сложность</h2>${seg('llv', r.lv, [1, 2, 3].map(l => [l, LVN[l], `${bookWords(b, l)} слов`]))}
     <p class="mut small">${['', 'Короткие фразы и частые слова.', 'Пересказ полнее, со связками и прошедшим временем.', b.id === 'verw' ? 'Подлинный текст Кафки: ключевые отрывки, пропуски отмечены […].' : 'Подлинный текст автора в современном написании.'][r.lv]} Менять уровень можно и во время чтения, место не потеряется.</p>
     <div class="eps one">${b.ch.map((c, i) => { const d = st.done[i]; return `<button class="card ep ${d ? 'done' : ''}" data-act="lopen" data-id="${b.id}" data-c="${i}"><span class="epn">${d ? '✓' : i + 1}</span><span><b>${esc(c.t)}</b><em>${esc(c.ru)}</em></span><small>${mins(cntOf(c, r.lv))} мин</small></button>`; }).join('')}</div>`; }
  const o = own(), look = Object.entries(S.look).filter(([k]) => W[k] && !S.cards[k] && !S.want[k]).sort((a, b) => b[1].n - a[1].n || b[1].t - a[1].t).slice(0, 12), lb = lastBook();
  return `<button class="back" data-act="go" data-r="ueben">← Üben</button><h1 class="pt">Lesen</h1><p class="lead">Читайте с переводом прямо под словами. Нажмите на слово, чтобы узнать о нём всё и забрать в свой словарь.</p>${lb ? bookCard() : ''}
   <h2 class="sh">Сложность текстов</h2>${seg('llv', r.lv, [1, 2, 3].map(l => [l, LVN[l], LVS[l]]))}
   <h2 class="sh">Сказки</h2><div class="bks">${LIB.filter(x => x.kind === 'kinder').map(bookBtn).join('')}</div>
   <h2 class="sh">Классика</h2><div class="bks">${LIB.filter(x => x.kind !== 'kinder').map(bookBtn).join('')}</div>
   ${mineCard()}
   ${look.length ? `<h2 class="sh">Смотрели, но не добавили</h2><div class="card">${look.map(([k]) => wordRow(k)).join('')}</div>` : ''}
   <h2 class="sh">Свой текст</h2><p class="mut">Вставьте письмо, новость или песню на немецком. Слова из словаря получат перевод снизу, остальные можно перевести и добавить самому. Текст хранится только на этом устройстве.</p>
   ${o.map((x, i) => `<button class="card ep" data-act="oopen" data-i="${i}"><span class="epn">${icon('doc')}</span><span><b>${esc(x.t)}</b><em>${wordsOf(x.text).length} слов</em></span></button>`).join('')}
   <textarea id="otxt" class="inp" rows="4" maxlength="20000" placeholder="Немецкий текст" lang="de"></textarea><button class="btn wide" data-act="osave">Читать этот текст</button>`;
};
const readTile = () => `<h2 class="sh">Lesen · книги</h2>${bookCard()}<button class="card ep" data-act="go" data-r="lesen"><span class="epn">${icon('book')}</span><span><b>Вся библиотека</b><em>Гримм, Хебель, Кафка, Гёте, Гейне, Рильке. Три уровня сложности и ваш текст</em></span></button>`;
function booksReport(d) {
  ownLoad(d); const l = LIB.filter(b => (d.books || {})[b.id] && d.books[b.id].t), mine = mineIds(d); if (!l.length && !mine.length) return '';
  const row = b => { const x = d.books[b.id], q = Object.values(x.done || {}), n = q.reduce((a, y) => a + y.n, 0), ok = q.reduce((a, y) => a + y.ok, 0), lv = Math.max(0, ...q.map(y => y.lv)); return `<tr><td><b>${esc(b.t)}</b><small>${esc(b.au)}</small></td><td>${q.length} из ${b.ch.length}</td><td>${lv ? LVN[lv] : '—'}</td><td>${n ? pct(ok, n) + '%' : '—'}</td></tr>`; };
  return `<h2 class="sh">Книги</h2>${l.length ? `<div class="card tbl"><table><tr><th>Книга</th><th>Главы</th><th>Уровень</th><th>Понял</th></tr>${l.map(row).join('')}</table></div>` : ''}${mine.length ? `<div class="card"><b>Слова в личном словаре: ${mine.length}</b><ul class="chips">${mine.slice(-30).map(id => `<li>${art(W[id].de)} <span class="mut">${esc(W[id].ru)}</span></li>`).join('')}</ul></div>` : ''}`;
}
function booksAI(d, L) { ownLoad(d); LIB.filter(b => doneN(d, b)).forEach(b => L.push(`- Книга «${b.t}» (${b.au}): прочитано глав ${doneN(d, b)} из ${b.ch.length}`)); const m = mineIds(d); if (m.length) L.push('- Мой словарь из чтения: ' + m.slice(-40).map(id => `${W[id].de} (${W[id].ru})`).join('; ')); }

const setR = (k, v) => { const f = () => { rd()[k] = v; save(); }; if (session && session.type === 'lese') { stopAudio(); closePop(); keep(f); } else { const y = scrollY; f(); render(); scrollTo(0, y); } };
const addWant = id => { S.want[id] = now(); save(); };
Object.assign(ACT, {
  book(el) { bookId = el.dataset.id; if (route() !== 'lesen') location.hash = '#lesen'; else { render(); scrollTo(0, 0); } },
  lopen(el) { const id = el.dataset.id, c = +el.dataset.c; bookId = id; const st = S.books[id]; openBook(id, c, st && st.done[c] && st.ch === c ? 0 : null); },
  lw(el) { readPop(el); },
  llv(el) { const v = +el.dataset.v; if (session) session.lvb = {}; setR('lv', v); },
  lgl(el) { setR('gl', +el.dataset.v); }, ltr(el) { setR('tr', +el.dataset.v); }, lfs(el) { setR('fs', +el.dataset.v); }, lth(el) { setR('th', +el.dataset.v); },
  lrt(el) { const v = +el.dataset.v; keep(() => { stopAudio(); S.rate = v; save(); }); speak('So klingt es jetzt.'); },
  lset() { keep(() => { session.set = !session.set; }); },
  llb(el) { const b = +el.dataset.b, v = +el.dataset.v; stopAudio(); closePop(); keep(() => { session.lvb[b] = v; }); goBlock(b, 16); },
  ltrb(el) { const b = +el.dataset.b; session.trb[b] = !session.trb[b]; el.closest('.lb').classList.toggle('tr', session.trb[b]); el.textContent = session.trb[b] ? 'Скрыть перевод' : 'Перевод'; },
  lplay(el) { if (document.querySelector('.ls.now')) { stopAudio(); const pi = document.querySelector('.lpi'); if (pi) pi.textContent = '▶'; else return; if (el.dataset.b === undefined) return; } playFrom(el.dataset.b !== undefined ? +el.dataset.b : topBlock()); },
  lsay() { const {s} = session.pw, el = document.querySelector('.lw.sel'), k = el && el.dataset.k.split('.'); if (k) playFrom(+k[0], +k[1], true); else speak(strip(s.de)); },
  ladd(el) {
    let {t, s, id, g} = session.pw;
    if (!id) { const ru = document.getElementById('lown').value.trim().slice(0, 80); if (!ru) { toast('Напишите перевод, чтобы слово можно было учить'); return; } id = 'o:' + t.w; S.own[id] = [t.w, ru, wc(s) < 11 && s.ru ? s.de : '', wc(s) < 11 ? s.ru : '']; ownLoad(S); curBlocks().forEach(b => b.s.forEach(q => q.p.forEach(x => { if (x.w === t.w) x.r = id; }))); document.getElementById('lown').remove(); }
    addWant(id); el.outerHTML = '<span class="inw">в моём словаре</span>'; remark(id); toast('Добавлено: слово придёт одним из первых');
  },
  lknow(el) { const id = session.pw.id, iv = rnd(21, 42); S.cards[id] = {s:iv, d:4, last:now(), reps:1, lapses:0, ivl:iv, due:now() + iv * 864e5, kn:1}; delete S.want[id]; save(); remark(id); closePop(); toast('Отмечено как знакомое'); },
  laddall() { Object.keys(session.seen).forEach((k, i) => { if (W[k] && !S.cards[k] && !S.want[k]) S.want[k] = now() + i; }); save(); keep(() => {}); toast('Все слова в вашем словаре'); },
  lqa(el) {
    const s = session, i = +el.dataset.i, v = el.dataset.v === '1', q = BK[s.b].ch[s.c].q[i]; if (s.rq[i] !== undefined) return; s.rq[i] = v; const ok = v === q[1];
    record('b:' + s.b, 'Книга: ' + q[0], v ? 'Richtig' : 'Falsch', q[1] ? 'Richtig' : 'Falsch', ok); if (ok) { s.earned += 3; earn(3); } keep(() => {});
  },
  lfin() {
    const s = session, b = BK[s.b], st = bst(s.b), q = b.ch[s.c].q, lv = rd().lv, old = st.done[s.c], p = !old ? 20 : lv > old.lv ? 15 : 5; stopAudio();
    const a = Object.keys(s.rq).length; st.done[s.c] = {t:now(), lv:Math.max(lv, old ? old.lv : 0), n:a || (old ? old.n : 0), ok:a ? q.filter((x, i) => s.rq[i] === x[1]).length : old ? old.ok : 0};
    if (b.ch[s.c + 1]) { st.ch = s.c + 1; st.sc = 0; } s.fin = true; s.earned += p; earn(p); keep(() => {}); scrollTo({top:document.body.scrollHeight, behavior:'smooth'});
  },
  lnext() { const s = session; rd().lv = Math.min(3, rd().lv + 1); save(); openBook(s.b, s.c, 0); },
  wort(el) { stopAudio(); closePop(); const back = session && session.type === 'wort' ? session.back : session; if (back && back.type === 'lese') back.y = scrollY; session = {type:'wort', id:el.dataset.id, back, y0:scrollY}; render(); scrollTo(0, 0); },
  wadd(el) { addWant(el.dataset.id); render(); toast('Добавлено: слово придёт одним из первых'); },
  wtrain(el) { const id = el.dataset.id, b = session, ks = ['mc', voice ? 'lis' : 'rev', 'rev', ...(W[id].ex ? ['sent'] : []), 'type']; runEx('words', bare(W[id].de), ks.map(k => mkWordEx(id, k)), {back:b.back}); },
  mine() { const ids = freshMine(8), due = dueSorted().filter(id => /^[bo]:/.test(id)).slice(0, 12); if (!ids.length && !due.length) { toast('Все слова из словаря уже на повторении'); return; } runEx('words', 'Мой словарь', weave(shuffle(due.map(id => mkWordEx(id))), ids)); },
  osave() { const t = document.getElementById('otxt').value.trim(); if (wordsOf(t).length < 3) { toast('Вставьте немецкий текст'); return; } if (/[а-яё]{3}/i.test(t) && !/[a-z]{3}/i.test(t)) { toast('Это русский текст, а нужен немецкий'); return; } const l = own(), x = {t:t.split('\n')[0].slice(0, 40), text:t}; l.unshift(x); if (!lsSet('funke-own', JSON.stringify(l.slice(0, 10)))) toast('Не получилось сохранить текст'); openOwn(x); },
  oopen(el) { openOwn(own()[+el.dataset.i]); },
  odel() { const s = session; if (!s.arm) { s.arm = true; keep(() => {}); setTimeout(() => { s.arm = false; }, 4000); return; } lsSet('funke-own', JSON.stringify(own().filter(x => x.text !== s.own.text))); stopAudio(); session = null; render(); scrollTo(0, 0); },
  ogpt() { copyText(`Перепиши этот немецкий текст на простом немецком уровня A1–A2: короткие предложения, частые слова, тот же смысл и порядок. Выведи только немецкий текст.\n\n${session.own.text}`, 'Скопировано. Вставьте в ChatGPT, а ответ верните сюда как свой текст'); }
});
const freshMine = n => Object.keys(S.want).filter(id => W[id] && !S.cards[id]).sort((a, b) => S.want[a] - S.want[b]).slice(0, n);
function openOwn(x) { stopAudio(); closePop(); session = {type:'lese', own:x, b:'', c:0, lvb:{}, trb:{}, rq:{}, seen:{}, earned:0}; render(); scrollTo(0, 0); prog(); }
