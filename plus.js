'use strict';
/* Funke — умные тренировки: тренировка дня, аудирование, речь, чтение со словарём, письмо, тесты. Грузится после app.js. */
const STO = window.STORIES || [], WRI = window.WRITE || [], ROL = window.ROLES || [];
const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
const strip = t => t.replace(/[„“«»]/g, '').trim();
function stopAudio() { audioTok++; try { speechSynthesis.cancel(); } catch (e) {} document.querySelectorAll('.rs.now, .ls.now').forEach(x => x.classList.remove('now')); }

/* ---------- словарь по нажатию: любая форма → слово ---------- */
let LEX = null, NUMW = null;
const BOOKW = []; /* слова из книг, заполняет read.js */
function lexAdd(form, id, weak) { const k = form.toLowerCase(); const a = LEX[k] || (LEX[k] = []); if (!a.includes(id)) weak ? a.push(id) : a.unshift(id); }
const uml = w => w.replace(/a(?=[^aeiouäöü]*$)/, 'ä').replace(/o(?=[^aeiouäöü]*$)/, 'ö').replace(/u(?=[^aeiouäöü]*$)/, 'ü');
function buildLex() {
  LEX = Object.create(null);
  for (const w of BOOKW.concat(WORDS)) {
    const b = bare(w.de).replace(/[!?.…]/g, '').trim();
    if (/ /.test(b) && !isNoun(w)) { continue; }
    if (isNoun(w)) { const pl = w.f; [b, b + 's', b + 'es', b + 'n', b + 'en'].forEach((x, i) => lexAdd(x, w.id, i > 0)); if (pl) { lexAdd(pl, w.id); lexAdd(pl + 'n', w.id, 1); } continue; }
    if (/, /.test(w.f)) {
      const [fin, perf] = w.f.replace(/\bsich\b/g, '').replace(/ +/g, ' ').split(', '), fp = fin.trim().split(' '), sep = fp.length > 1 ? fp[fp.length - 1] : '';
      lexAdd(b, w.id); lexAdd(perf.split(' ').pop(), w.id);
      const inf = sep && b.startsWith(sep) ? b.slice(sep.length) : b, st = inf.replace(/e?n$/, '');
      if (sep) [sep + 'zu' + inf, sep + fp[0], sep + st + 'e', sep + fp[0].replace(/t$/, 'st')].forEach(x => lexAdd(x, w.id));
      const forms = [fp[0], inf, st, st + 'e', st + 'st', st + 't', st + 'est', st + 'et', st + 'te', st + 'ten', st + 'test', st + 'ete', st + 'eten', fp[0].replace(/t$/, 'st')];
      forms.forEach(x => lexAdd(x, w.id, !!sep || x === st)); continue;
    }
    ['', 'e', 'en', 'er', 'es', 'em', 'ere', 'eren', 'erer', 'eres', 'ste', 'sten', 'este', 'esten'].forEach((x, i) => { lexAdd(b + x, w.id, i > 0); if (i > 5 || x === 'er') lexAdd(uml(b) + x, w.id, 1); });
    if (/e$/.test(b)) ['n', 'r', 's', 'm'].forEach(x => lexAdd(b + x, w.id, 1));
  }
  lexBooks();
}
const byDe = Object.create(null); WORDS.forEach(w => { const k = bare(w.de).toLowerCase(); (byDe[k] = byDe[k] || []).push(w.id); });
function lookup(word, sent) {
  if (!LEX) buildLex();
  const k = word.toLowerCase(), out = [], add = ids => (ids || []).forEach(id => { if (!out.includes(id)) out.push(id); });
  const ir = (window.IRREG || {})[k]; if (ir) add(byDe[ir]);
  let ids = [...(LEX[k] || [])];
  /* с большой буквы внутри предложения — существительное */
  const at = sent ? sent.indexOf(word) : 0, big = /^[A-ZÄÖÜ]/.test(word) && at > 0 && !/[.!?„:“]\s*$/.test(sent.slice(0, at));
  const toks = sent ? sent.toLowerCase().split(/[^a-zäöüß-]+/) : [];
  const rank = id => { const w = W[id]; let r = 0; if (isNoun(w) === big) r -= 3; const m = w.f.replace(' sich', '').match(/^\S+ (\S+),/); if (m) r += toks.includes(m[1]) ? -4 : 5; if (/^sich /.test(w.de)) r += toks.some(x => ['sich', 'mich', 'dich', 'uns', 'euch'].includes(x)) ? -4 : 3; if (bare(w.de).toLowerCase() === k) r--; return r; };
  ids = ids.map((id, i) => [rank(id) + i / 100, id]).sort((a, b) => a[0] - b[0]).filter((x, i, a) => x[0] < a[0][0] + 4).map(x => x[1]);
  add(ids);
  if (!NUMW) { NUMW = {}; for (let i = 21; i < 1000; i++) NUMW[numDe(i)] = String(i); }
  const gloss = (window.GLOSS || {})[k] || (out.length ? '' : NUMW[k]);
  if (!out.length && !gloss && k.length > 6) for (let i = 3; i < k.length - 2; i++) { const t = (LEX[k.slice(i)] || []).filter(id => isNoun(W[id])); if (t.length) return {ids:t.slice(0, 1), part:k.slice(i)}; }
  return {ids:out.slice(0, 3), gloss};
}
const tapText = t => String(t).split(/([A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé]+)*)/).map((x, i) => i % 2 ? `<i class="w" data-act="wd">${x}</i>` : esc(x)).join('');
function closePop() { const p = document.getElementById('pop'); if (p) p.classList.remove('on'); }
const wantBtn = id => S.cards[id] ? '<span class="inw">уже учу</span>' : S.want[id] ? '<span class="inw">в очереди</span>' : `<button class="btn sm" data-act="want" data-id="${id}">+ Учить</button>`;
const wordRow = id => { const w = W[id]; return `<div class="pw"><div><b>${art(w.de)}</b>${sayBtn(w.de)}<span>${esc(w.ru)}</span>${w.f ? `<small>${esc(w.f)}</small>` : ''}${wordWhy(w) ? `<small class="wy">${wordWhy(w)}</small>` : ''}</div>${role === 'student' ? wantBtn(id) : ''}</div>`; };
function showPop(word, sent) {
  const p = document.getElementById('pop'), r = lookup(word, sent);
  p.innerHTML = `<div class="ph2"><b>${esc(word)}</b>${sayBtn(word)}<button class="x" data-act="popx" aria-label="Закрыть">✕</button></div>${r.gloss ? `<p>${esc(r.gloss)}</p>` : ''}${r.part ? '<p class="mut">Сложное слово. Его последняя часть:</p>' : ''}${r.ids.map(wordRow).join('')}${!r.gloss && !r.ids.length ? '<p class="mut">Имя, название или слово, которого нет в словаре.</p>' : ''}`;
  p.classList.add('on'); speak(word);
}
document.addEventListener('click', e => { if (!e.target.closest('#pop') && !e.target.closest('.w, .whyb')) closePop(); });

/* пример к слову: свой или из уроков и текстов */
let CORP = null;
function corpus() { if (!CORP) { CORP = []; LES.forEach(l => (l.items || []).forEach(i => CORP.push([i.de, i.ru]))); Object.values(window.READ || {}).forEach(r => (r.text || []).forEach(x => CORP.push(x))); STO.forEach(y => y.text.forEach(x => CORP.push(x))); } return CORP; }
function exampleFor(w) {
  if (w.ex) return [w.ex, w.exr];
  const f = [bare(w.de)]; if (isNoun(w) && w.f) f.push(w.f); if (f[0].length < 3) return null;
  const re = new RegExp('(^|[^a-zäöüß])(' + f.map(x => x.replace(/[^\wäöüßÄÖÜ -]/g, '')).join('|') + ')($|[^a-zäöüß])');
  /* из подходящих берём самое простое: короткое, но не короче трёх слов */
  return corpus().filter(x => re.test(x[0]) && wordsOf(x[0]).length > 2).sort((a, b) => a[0].length - b[0].length)[0] || null;
}
const wordExtra = w => { const x = exampleFor(w); return `${w.f ? `<p class="wf">${isNoun(w) ? 'мн. ч.: die ' : ''}${esc(w.f)}</p>` : ''}${wordWhy(w) ? `<p class="wwhy">${wordWhy(w)}</p>` : ''}${x ? `<p class="wex">${tapText(x[0])}<em>${esc(x[1])}</em></p>` : ''}`; };

/* ---------- новые виды заданий ---------- */
const playBtns = t => `<div class="play"><button class="pbig" data-act="say" data-t="${esc(t)}" aria-label="Послушать">${SPK}</button><button class="pslow" data-act="say" data-slow="1" data-t="${esc(t)}">медленно</button></div>`;
const KEYS = () => `<div class="keys">${'ä ö ü ß Ä Ö Ü'.split(' ').map(k => `<button data-act="key" data-k="${k}">${k}</button>`).join('')}</div>`;
const CHK = '<div class="row"><button class="btn" data-act="check">Проверить</button><button class="btn ghost" data-act="idk">Не знаю</button></div>';
const EXV = {
  show(e) { const w = W[e.wid]; return `<div class="fc open"><span class="tagn">новое слово</span><div class="flt">${art(w.de)}</div>${sayBtn(w.de)}<hr><div class="fru">${esc(w.ru)}</div>${wordExtra(w)}</div>
    <div class="tray"><div class="row"><button class="btn ghost" data-act="known">Уже знаю</button><button class="btn" data-act="weiter">Запомнил, дальше</button></div></div>`; },
  lis(e, s, fb, opt) { return `<p class="task">Послушайте. Что это значит?</p>${playBtns(e.say)}${fb ? `<p class="heardb">${tapText(e.say)}</p>` : ''}${opt(e.opts)}`; },
  dict(e, s, fb) { return `<p class="task">Диктант: напишите, что слышите</p>${playBtns(e.say)}<input id="inp" class="inp" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Можно ae, oe, ue, ss вместо умлаутов" ${fb ? `disabled value="${esc(fb.given)}"` : ''}>${fb ? '' : KEYS() + CHK}`; },
  num(e, s, fb) { return `<p class="task">${esc(e.sub)}</p>${playBtns(e.say)}<input id="inp" class="inp big" inputmode="${e.kb || 'numeric'}" autocomplete="off" placeholder="${esc(e.ph)}" ${fb ? `disabled value="${esc(fb.given)}"` : ''}>${fb ? '' : CHK}`; },
  spk(e, s, fb) {
    const said = fb ? fb.marks.map(([w, ok]) => `<span class="${ok ? 'yes' : 'no'}">${esc(w)}</span>`).join(' ') : tapText(e.a);
    return `<p class="task">Послушайте и скажите вслух</p><div class="qbig sayit">${said}</div><p class="ru c">${esc(e.ru)}</p>${playBtns(e.say)}
     ${fb ? `<div class="fbk ${fb.ok ? 'good' : 'bad'}"><div><b>${fb.ok ? 'Отлично сказано!' : 'Пока не совсем'}</b>${fb.heard ? `<p>Я услышал: ${esc(fb.heard)}</p>` : ''}</div><button class="btn" data-act="weiter">Weiter</button></div>${fb.ok ? '' : '<div class="row c"><button class="btn ghost" data-act="spkre">Сказать ещё раз</button></div>'}`
     : `<div class="row c">${SR && !s.nomic ? `<button class="btn micb ${s.mic ? 'on' : ''}" data-act="mic">${icon('mic')}${s.mic ? 'Слушаю…' : 'Говорить'}</button>` : ''}<button class="btn ghost" data-act="spkself">${SR && !s.nomic ? 'Без микрофона' : 'Сказал вслух'}</button></div>
     <p class="mut c small">${s.nomic ? 'Микрофон недоступен. Повторяйте вслух за диктором.' : SR ? 'Речь распознаёт браузер: звук может уходить на серверы Apple или Google.' : 'Этот браузер не умеет распознавать речь. Повторяйте вслух за диктором.'}</p>`}`; }
};
function announce() {
  const s = session, e = s && s.ex && s.ex[s.ei]; if (!e || s.fb) return;
  if (e.k === 'show') speak(W[e.wid].de); else if (e.say && e.k !== 'type') speak(e.say);
}
function runEx(free, title, ex, more = {}) {
  session = {type:'lesson', free, l:{t:title, ru:'тренировка'}, stage:'practice', ex, ei:0, first:0, total:0, earned:0, fb:null, picked:[], ...more};
  render(); scrollTo(0, 0); announce();
}

/* числа: немецкие слова для аудирования и сверки распознанной речи */
const N1 = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' '), N10 = ',,zwanzig,dreißig,vierzig,fünfzig,sechzig,siebzig,achtzig,neunzig'.split(',');
function numDe(n) {
  if (n < 20) return N1[n];
  if (n < 100) { const o = n % 10; return (o ? (o === 1 ? 'ein' : N1[o]) + 'und' : '') + N10[Math.floor(n / 10)]; }
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h === 1 ? 'ein' : N1[h]) + 'hundert' + (r ? numDe(r) : ''); }
  const t = Math.floor(n / 1000), r = n % 1000; return (t === 1 ? 'ein' : numDe(t)) + 'tausend' + (r ? numDe(r) : '');
}
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function mkNum() {
  const t = rnd(0, 2), base = {k:'num', src:'h'};
  if (t === 0) { const n = Math.random() < .6 ? rnd(21, 99) : rnd(101, 999); return {...base, sub:'Какое число вы слышите? Напишите цифрами', say:numDe(n), a:String(n), ph:'например 47'}; }
  if (t === 1) { const e = rnd(2, 60), c = rnd(1, 9) * 10; return {...base, kb:'decimal', sub:'Сколько это стоит?', say:`Das kostet ${numDe(e)} Euro ${numDe(c)}.`, a:`${e},${c}`, ph:'например 12,50'}; }
  const h = rnd(1, 12), v = rnd(0, 3), nx = h % 12 + 1;
  const [say, a] = v === 0 ? [`Es ist halb ${numDe(nx)}.`, `${h}:30`] : v === 1 ? [`Es ist Viertel nach ${numDe(h)}.`, `${h}:15`] : v === 2 ? [`Es ist Viertel vor ${numDe(nx)}.`, `${h}:45`] : [`Es ist zehn nach ${numDe(h)}.`, `${h}:10`];
  return {...base, kb:'text', sub:'Который час?', say, a, ph:'например 7:30'};
}

/* предложения, которые ученик уже видел */
function sentences(max = 9) {
  const out = [], add = (de, ru) => { const n = wordsOf(de).length; if (n >= 3 && n <= max && !/[…*]/.test(de) && ru) out.push({de:strip(de), ru:strip(ru)}); };
  LES.forEach(l => { if (!S.lessons[l.id]) return; (l.items || []).forEach(i => add(i.de, i.ru)); (RD(l.id).text || []).forEach(x => add(x[0], x[1])); });
  STO.forEach(y => { if (S.stories[y.id]) y.text.forEach(x => add(x[0], x[1])); });
  Object.keys(S.cards).forEach(id => { const w = W[id]; if (w && w.ex) add(w.ex, w.exr); });
  if (out.length < 14) LES.filter(l => l.items).slice(0, 4).forEach(l => l.items.forEach(i => add(i.de, i.ru)));
  const seen = new Set(); return shuffle(out.filter(x => !seen.has(x.de) && seen.add(x.de)));
}
function mkSent(k, it, all) {
  const pi = {k:'say', de:it.de, ru:it.ru};
  if (k === 'dict') return {k, src:'h', say:it.de, a:it.de, acc:[it.de], tr:it.ru, pi};
  if (k === 'spk') return {k, src:'sp', say:it.de, a:it.de, ru:it.ru, pi};
  if (k === 'build') return {k, src:'h', ru:it.ru, a:it.de, tiles:shuffle(wordsOf(it.de)), pi};
  return {k:'lis', src:'h', say:it.de, a:it.ru, opts:shuffle([it.ru, ...shuffle(all.filter(x => x.ru !== it.ru)).slice(0, 3).map(x => x.ru)]), pi};
}

/* ---------- слова: вид задания зависит от того, насколько слово запомнилось ---------- */
const gloss1 = ru => ru.toLowerCase().replace(/\(.*?\)/g, '').split(/[;,]/)[0].trim();
let SYN = null;
function synonyms(w) { if (!SYN) { SYN = {}; WORDS.forEach(x => x.ru.toLowerCase().replace(/\(.*?\)/g, '').split(/[;,]/).forEach(g => { g = g.trim(); if (g) (SYN[g] = SYN[g] || []).push(x.de); })); } return [...new Set([w.de, ...(SYN[gloss1(w.ru)] || [])])]; }
function wordOpts(w, f) {
  const g = gloss1(w.ru), same = WORDS.filter(x => x.id !== w.id && isNoun(x) === isNoun(w) && gloss1(x.ru) !== g);
  const near = shuffle(same.filter(x => x.topic === w.topic)), far = shuffle(same.filter(x => S.cards[x.id])), out = [f(w)];
  for (const x of [...near.slice(0, 2), ...far.slice(0, 3), ...near.slice(2), ...same.slice(0, 5)]) { if (out.length > 3) break; if (!out.includes(f(x))) out.push(f(x)); }
  return shuffle(out);
}
function mkWordEx(id, force) {
  const w = W[id], c = S.cards[id], st = c ? fsrsCard(c).s : 0, n = c ? c.reps : 0, phrase = / /.test(bare(w.de)) || /…/.test(w.de);
  const base = {src:'w', wid:id, pi:{k:'say', de:w.de, ru:w.ru}};
  const V = {
    mc:() => ({...base, k:'mc', q:w.de, sub:'Что это значит?', say:w.de, a:w.ru, opts:wordOpts(w, x => x.ru)}),
    lis:() => ({...base, k:'lis', say:w.de, a:w.ru, opts:wordOpts(w, x => x.ru)}),
    rev:() => ({...base, k:'mc', q:w.ru, sub:'Как это по-немецки?', a:w.de, opts:wordOpts(w, x => x.de)}),
    type:() => ({...base, k:'type', ru:w.ru, a:w.de, acc:synonyms(w)}),
    sent:() => ({...base, k:'build', ru:w.exr, a:w.ex, tiles:shuffle([...wordsOf(w.ex), ...(wordsOf(w.ex).length < 5 ? shuffle(['nicht', 'aber', 'sehr', 'auch'].filter(x => !wordsOf(w.ex).includes(x))).slice(0, 2) : [])])})
  };
  let k = force;
  if (!k) k = st < 4 ? (n % 2 ? 'lis' : 'mc') : st < 15 ? (w.ex && n % 3 === 0 ? 'sent' : n % 2 ? 'rev' : 'type') : (w.ex && n % 3 === 0 ? 'sent' : 'type');
  if (k === 'lis' && !voice) k = 'mc';
  if (k === 'type' && phrase) k = 'rev';
  return V[k]();
}
/* новые слова: показали → чуть позже узнаём → в конце вспоминаем в обратную сторону */
function weave(rev, ids) {
  const out = [], late = []; rev = [...rev]; ids = [...ids];
  while (ids.length || rev.length) {
    const b = ids.splice(0, 3);
    out.push(...b.map(id => ({k:'show', wid:id})), ...rev.splice(0, b.length ? 3 : rev.length), ...shuffle(b).map((id, i) => mkWordEx(id, i % 2 ? 'lis' : 'mc')));
    late.push(...b.map(id => mkWordEx(id, 'rev')));
  }
  return [...out, ...shuffle(late)];
}
const dueSorted = topic => dueIds().filter(id => !topic || W[id].topic === topic).sort((a, b) => retrOf(S.cards[a]) - retrOf(S.cards[b]));
function startSmart(topic) {
  const due = dueSorted(topic).slice(0, 20);
  let n = topic ? Math.max(newLeft(), 6) : newLeft(); if (!due.length && !n) n = 6;
  const ids = freshIds(Math.min(n, due.length > 12 ? 5 : 9), topic);
  if (!due.length && !ids.length) { toast('В этой теме всё повторено'); return; }
  runEx('words', topic ? C.topics.find(t => t.id === topic).t : 'Слова', weave(shuffle(due.map(id => mkWordEx(id))), ids), {topic});
}

/* ---------- тренировка дня: слова, ошибки, слабая грамматика, слух, речь вперемешку ---------- */
function weakDrills(n) {
  const ks = [...new Set(LES.filter(l => l.drills && S.lessons[l.id]).map(l => l.drills))]; if (!ks.length) return [];
  const w = ks.map(k => { const g = S.drills[k] || {n:0, ok:0}; return [k, (1.15 - (g.n ? g.ok / g.n : .5)) * (1 + Math.min(14, (now() - (g.t || 0)) / 864e5) / 7) * (.6 + Math.random() * .8)]; }).sort((a, b) => b[1] - a[1]);
  return [...Array(n)].map((_, i) => w[i % Math.min(w.length, 3)][0]).map(k => mkDrill(C.drills[k].items[rnd(0, C.drills[k].items.length - 1)], k));
}
function startDaily() {
  const due = dueSorted().slice(0, 10), pool = shuffle(poolList().slice(0, 8)).slice(0, 3).map(mkPoolEx), all = sentences(8);
  const kinds = voice ? ['lis', 'dict', 'build'] : ['build', 'build'];
  const sent = all.slice(0, kinds.length).map((x, i) => mkSent(kinds[i], x, all));
  if (voice) sent.push(mkNum());
  if (SR && !S.nospk && all[5]) sent.push(mkSent('spk', all.slice(5).find(x => wordsOf(x.de).length <= 6) || all[5], all));
  const n = Math.min(due.length ? 4 : 6, Math.max(newLeft(), due.length ? 0 : 4));
  runEx('daily', 'Тренировка дня', weave(shuffle([...due.map(id => mkWordEx(id)), ...pool, ...weakDrills(3), ...sent]), freshIds(n)));
}
function dailyInfo() {
  if (dd().daily) return `Сегодня сделано${dd().daily > 1 ? ' ' + dd().daily + '×' : ''}. Можно ещё одну порцию`;
  const d = Math.min(10, dueIds().length), p = Math.min(3, poolList().length), b = [d && `слова на повтор: ${d}`, 'новые слова', p && `ошибки: ${p}`, 'слух и фразы'].filter(Boolean);
  return b.join(' · ') + '. Около 5–8 минут';
}

/* тест по главе: сдал на 80% — уроки зачтены */
function startTest(ci) {
  const ch = C.chapters[ci], ex = shuffle(ch.lessons.map(id => LBY[id]).filter(Boolean).flatMap(l => l.drills ? exFromDrill(l.drills, 4) : exFromItems(l).slice(0, 4))).slice(0, 18);
  runEx('test:' + ci, 'Тест: ' + ch.t, ex);
}
function onFinish(s) {
  if (s.free === 'daily') dd().daily = (dd().daily || 0) + 1;
  const m = /^test:(\d+)/.exec(s.free || ''); if (!m) return;
  const ch = C.chapters[+m[1]], ok = s.score >= 80, p = S.tests[ch.t];
  S.tests[ch.t] = {best:Math.max(p ? p.best : 0, s.score), t:now()};
  if (ok) ch.lessons.forEach(id => { if (!S.lessons[id]) S.lessons[id] = {done:now(), last:now(), score:s.score, best:s.score, n:1, skip:1}; });
  s.endT = ok ? 'Глава сдана!' : 'Пока не сдано, нужно 80%.';
}
const testBtn = (ch, ci) => { const t = S.tests[ch.t]; return `<button class="tst ${t && t.best >= 80 ? 'ok' : ''}" data-act="test" data-id="${ci}">${t ? (t.best >= 80 ? '✓ ' : '') + t.best + '%' : 'Тест'}</button>`; };

/* ---------- чтение: уроки и сериал ---------- */
function readView(s, r, o) {
  const nq = Object.keys(s.rq).length;
  return `<div class="ses">${bar(o.bar)}<div class="stitle">${icon(o.icon)}<b>${esc(o.t)}</b><span>${esc(o.sub)}</span></div>
   <div class="card read"><div class="rhead"><span class="mut">Нажмите на слово, чтобы увидеть перевод. Кнопка «ru» переводит всё предложение.</span>${voice ? '<button class="btn ghost sm" data-act="rall">▶ Слушать</button>' : ''}<button class="btn ghost sm" data-act="rtr">${s.all ? 'Скрыть перевод' : 'Перевод'}</button></div>
    ${r.text.map(([de, ru], i) => `<p class="rs ${s.all || s.open[i] ? 'open' : ''}" data-i="${i}"><span class="rde">${tapText(de)} <button class="rub" data-act="rs" data-i="${i}" aria-label="Перевод предложения">ru</button></span><span class="rru">${esc(ru)}</span></p>`).join('')}</div>
   <h2 class="sh">Richtig oder falsch?</h2>
   ${r.q.map(([t, v, ex], i) => { const a = s.rq[i], done = a !== undefined;
     return `<div class="card rq"><p>${tapText(t)}</p><div class="rqb">${[true, false].map(b => `<button class="opt ${done ? (b === v ? 'right' : a === b ? 'wrong' : '') : ''}" data-act="rqa" data-i="${i}" data-v="${b ? 1 : 0}" ${done ? 'disabled' : ''}>${b ? 'Richtig' : 'Falsch'}</button>`).join('')}</div>${done ? `<p class="rex ${a === v ? 'good' : 'bad'}"><b>${a === v ? 'Верно.' : 'Не совсем.'}</b> ${esc(ex || '')}</p>` : ''}</div>`; }).join('')}
   <div class="tray"><button class="btn big" data-act="${o.act}">${nq < r.q.length ? o.skip : o.next}</button></div></div>`;
}
const curText = () => session.type === 'story' ? session.y : RD(session.l.id);
function playAll() {
  if (!voice) return;
  const list = curText().text.map(x => strip(x[0]).replace(/–/g, ',')), me = ++audioTok; speechSynthesis.cancel();
  const step = i => {
    document.querySelectorAll('.rs.now').forEach(x => x.classList.remove('now'));
    if (me !== audioTok || !session) return;
    if (i >= list.length) return;
    const el = document.querySelector(`.rs[data-i="${i}"]`); if (el) { el.classList.add('now'); el.scrollIntoView({block:'center', behavior:'smooth'}); }
    const u = new SpeechSynthesisUtterance(list[i]); u.voice = voice; u.lang = voice.lang; u.rate = S.rate || .9; u.onend = () => { if (me === audioTok) setTimeout(() => step(i + 1), 250); }; speechSynthesis.speak(u);
  };
  step(0);
}
const nextStory = () => STO.find(y => !S.stories[y.id]);
const storyCard = () => { const y = nextStory(); return y ? `<button class="card task" data-act="story" data-id="${y.id}"><span class="tico">${icon('woerter')}</span><span><small>Детектив · серия ${STO.indexOf(y) + 1} из ${STO.length} · ${y.lv}</small><b>${esc(y.t)}</b><em>${esc(y.ru)}</em></span></button>` : ''; };
SES.story = () => {
  const s = session, y = s.y, i = STO.indexOf(y), nx = STO[i + 1];
  if (s.done) return `<div class="ses">${bar(1)}<div class="tray fin"><p><b>Серия ${i + 1} прочитана!</b> Верных ответов: ${s.okn} из ${y.q.length}. Искр: +${s.earned}</p><div class="row c">${nx ? `<button class="btn" data-act="story" data-id="${nx.id}">Серия ${i + 2}: ${esc(nx.t)}</button>` : ''}<button class="btn ghost" data-act="close">Готово</button></div></div></div>`;
  return readView(s, y, {bar:.5, icon:'woerter', t:y.t, sub:`${y.ru} · серия ${i + 1} из ${STO.length} · ${y.lv}`, act:'storyend', next:'Закончить серию', skip:'Закончить без вопросов'});
};

/* ---------- письмо ---------- */
SES.write = () => {
  const s = session, w = s.w, n = wordsOf(s.text).length;
  return `<div class="ses">${bar(Math.min(1, n / 40))}<div class="stitle">${icon('pen')}<b>${esc(w.t)}</b><span>${esc(w.ru)} · ${w.lv}</span></div>
   <div class="card"><b>Упомяните:</b><ul class="pts">${w.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul><p class="wex">${tapText(w.help)}</p></div>
   <textarea id="wtxt" class="inp wt" rows="7" lang="de" spellcheck="false" placeholder="Пишите по-немецки…">${esc(s.text)}</textarea>
   <div class="keys">${'ä ö ü ß Ä Ö Ü'.split(' ').map(k => `<button data-act="wkey" data-k="${k}">${k}</button>`).join('')}<span class="mut" id="wcnt">слов: ${n}</span></div>
   ${s.chk ? checkView(s.chk, w) : ''}${s.ex ? `<div class="card soft"><b>Пример</b><p>${tapText(w.ex)}</p></div>` : ''}
   <div class="row"><button class="btn" data-act="wchk">Проверить</button><button class="btn ghost" data-act="wsave">Сохранить</button>${s.ex ? '' : '<button class="btn ghost" data-act="wex">Пример</button>'}</div>
   <p class="mut small">Сохранённый текст увидит Алина. <button class="link" data-act="wgpt">Скопировать для разбора в ChatGPT</button></p></div>`;
};
async function copyText(t, msg) { try { await navigator.clipboard.writeText(t); toast(msg); } catch (e) { prompt('Скопируйте текст:', t); } }
const levelLine = () => `Мой уровень немецкого: ${ORDER.filter(l => S.lessons[l.id]).length > 29 ? 'A2' : 'A1'}, родной язык русский.`;
const rolePrompt = r => { const mis = poolList().slice(0, 12).map(p => p.de).join('; '); return `Давай потренируем разговорный немецкий. ${levelLine()}\nСитуация: ${r.ru} (${r.t}). Ты: ${r.who}. Я: клиент или собеседник.\nПравила: говори только по-немецки, короткими фразами моего уровня, по одной реплике за раз, и жди моего ответа. Если я ошибся, сначала в одной строке по-русски покажи исправление, потом продолжай сцену. Через 8 реплик заверши разговор и дай краткий разбор: что было хорошо, три главные ошибки, пять полезных фраз.${mis ? `\nПостарайся, чтобы мне пригодились эти слова и фразы, в которых я ошибаюсь: ${mis}.` : ''}\nНачинай первым.`; };

/* ---------- быстрая проверка: что уже знаю ---------- */
function startCheck(topic) {
  const list = WORDS.filter(w => !S.cards[w.id] && !S.want[w.id] && (!topic || w.topic === topic));
  if (!list.length) { toast('Все слова здесь уже разобраны'); return; }
  session = {type:'check', topic, list, p:0, on:{}, kn:0, un:0}; render(); scrollTo(0, 0);
}
SES.check = () => {
  const s = session, pg = s.list.slice(s.p, s.p + 12);
  if (!pg.length || s.done) return `<div class="ses">${bar(1)}<div class="tray fin"><p><b>Готово!</b> Знакомых слов: ${s.kn}, в очередь на изучение: ${s.un}.</p><p class="mut">Знакомые слова вернутся на проверку через 3–6 недель, незнакомые придут первыми.</p><div class="row c"><button class="btn" data-act="close">Готово</button></div></div></div>`;
  return `<div class="ses">${bar(s.p / s.list.length)}<div class="stitle">${icon('woerter')}<b>Что я уже знаю?</b><span>${s.p + 1}–${s.p + pg.length} из ${s.list.length}</span></div>
   <p class="lead">Нажмите на слова, которые точно знаете. Перевод появится, чтобы вы проверили себя.</p>
   <div class="ckg">${pg.map(w => `<button class="ck ${s.on[w.id] ? 'on' : ''}" data-act="ck" data-id="${w.id}"><b>${esc(w.de)}</b><span>${s.on[w.id] ? esc(w.ru) : '&nbsp;'}</span></button>`).join('')}</div>
   <div class="tray"><div class="row"><button class="btn ghost" data-act="ckend">Закончить</button><button class="btn" data-act="cknext">Дальше</button></div></div></div>`;
};
function ckSave() {
  const s = session;
  s.list.slice(s.p, s.p + 12).forEach((w, i) => {
    if (s.on[w.id]) { const iv = rnd(21, 42); S.cards[w.id] = {s:iv, d:4, last:now(), reps:1, lapses:0, ivl:iv, due:now() + iv * 864e5, kn:1}; s.kn++; }
    else { S.want[w.id] = now() + i; s.un++; }
  });
  save();
}

/* ---------- речь ---------- */
let rec = null;
function listen(cb) {
  try { if (rec) rec.abort(); } catch (e) {}
  let done = false; const fin = (err, a) => { if (!done) { done = true; cb(err, a || []); } };
  try {
    speechSynthesis.cancel(); rec = new SR(); rec.lang = 'de-DE'; rec.interimResults = false; rec.maxAlternatives = 5;
    rec.onresult = e => fin('', [...e.results[0]].map(x => x.transcript)); rec.onerror = e => fin(e.error || 'error'); rec.onend = () => fin('no-speech'); rec.start();
  } catch (e) { fin('error'); }
}
function matchSpeech(target, heard) {
  const toks = s => loose(s.replace(/\d+/g, n => +n < 1e6 ? numDe(+n) : n)).split(' ').filter(Boolean), pool = toks(heard);
  const marks = wordsOf(target).map(w => { const t = loose(w), i = pool.findIndex(x => x === t || (t.length > 3 && lev(x, t) <= (t.length > 7 ? 2 : 1))); if (i >= 0) pool.splice(i, 1); return [w, i >= 0]; });
  return {marks, r:marks.filter(m => m[1]).length / marks.length};
}
function spkDone(ok, heard, marks, self) {
  const s = session, e = s.ex[s.ei];
  if (!e.said) { e.said = 1; if (!self) { s.total++; if (ok) s.first++; record('sp', e.a, heard || '(тишина)', e.a, ok); } }
  if (ok && !e.paid) { e.paid = 1; const p = self ? 3 : 10; s.earned += p; earn(p); }
  if (self) { exNext(); return; }
  s.fb = {ok, heard, marks}; render();
}

/* ---------- экран «Üben» ---------- */
const skill = (d, k) => { const x = (d.skill || {})[k]; return x && x.n ? pct(x.ok, x.n) : null; };
SCR.ueben = () => {
  const tile = (act, ic, t, ru, ex = '') => `<button class="card tile2" data-act="${act}" ${ex}>${icon(ic)}<b>${t}</b><em>${ru}</em></button>`, pl = poolList().length, h = skill(S, 'h'), sp = skill(S, 'sp');
  return `<h1 class="pt">Üben</h1><p class="lead">Тренируйте то, чего не хватает именно сейчас: слух, речь, чтение, письмо.</p>
  <div class="tiles2">
   ${tile('hoeren', 'ear', 'Hören', 'Диктант, числа, время' + (h != null ? ` · ${h}%` : ''))}
   ${tile('sprechen', 'mic', 'Sprechen', 'Говорите вслух' + (sp != null ? ` · ${sp}%` : ''))}
   ${tile('go', 'grammatik', 'Grammatik', `Правила (${C.grammar.length}) и тренажёры`, 'data-r="grammatik"')}
   ${tile('mix', 'bolt', 'Mix', 'Грамматика вперемешку')}
   ${tile('art', 'grid', 'der die das', `Рекорд ${S.art.best}/15`)}
   ${tile('pool', 'flame', 'Fehler', pl ? `Ошибок в списке: ${pl}` : 'Ошибок пока нет')}</div>
  ${readTile()}
  <h2 class="sh">Lesen · «Der rote Koffer»</h2><p class="mut">Детектив в 10 сериях. Язык постепенно усложняется от A1 до A2. Нажимайте на любое слово, чтобы увидеть перевод.</p>
  <div class="eps">${STO.map((y, i) => { const r = S.stories[y.id]; return `<button class="card ep ${r ? 'done' : ''}" data-act="story" data-id="${y.id}"><span class="epn">${r ? '✓' : i + 1}</span><span><b>${esc(y.t)}</b><em>${esc(y.ru)}</em></span><small>${y.lv}</small></button>`; }).join('')}</div>
  <h2 class="sh">Deutschland entdecken</h2>${zeitCard()}
  ${kulturBlock()}
  <h2 class="sh">Schreiben</h2><p class="mut">Короткие письма и рассказы, как на экзамене. Приложение найдёт частые ошибки и объяснит их.</p>
  <div class="eps">${WRI.map(w => { const r = S.texts[w.id]; return `<button class="card ep ${r ? 'done' : ''}" data-act="write" data-id="${w.id}"><span class="epn">${r ? '✓' : icon('pen')}</span><span><b>${esc(w.t)}</b><em>${esc(w.ru)}</em></span><small>${w.lv}</small></button>`; }).join('')}</div>
  <h2 class="sh">Дополнительно: разговор с ChatGPT</h2><p class="mut">Необязательно. Выберите сцену: задание с вашим уровнем и ошибками скопируется. Вставьте его в ChatGPT, а лучше включите там голосовой режим.</p>
  <div class="eps">${ROL.map((r, i) => `<button class="card ep" data-act="role2" data-i="${i}"><span class="epn">${icon('wave')}</span><span><b>${esc(r.t)}</b><em>${esc(r.ru)}</em></span><small>копировать</small></button>`).join('')}</div>`;
};
function artPick() {
  const c = NOUNS.filter(w => S.cards[w.id] || BASE_TOPICS.has(w.topic)), miss = shuffle(c.filter(w => S.art.miss[w.de])).slice(0, 5);
  return shuffle([...miss, ...shuffle(c.filter(w => !miss.includes(w))).slice(0, 15 - miss.length)]);
}
const wordSearch = () => `<input id="wq" class="inp" type="search" autocomplete="off" spellcheck="false" placeholder="Найти слово: по-немецки или по-русски"><div id="wres"></div>`;
function forecast() {
  const n = [...Array(7)].map(() => 0), end = new Date(); end.setHours(23, 59, 59, 999);
  Object.keys(S.cards).forEach(id => { if (!W[id]) return; const k = Math.max(0, Math.ceil((S.cards[id].due - end) / 864e5)); if (k < 7) n[k]++; });
  const max = Math.max(...n, 1), left = WORDS.filter(w => !S.cards[w.id]).length;
  return `<div class="card fcst"><b>Повторения на неделю</b><div class="fbars">${n.map((v, i) => { const d = new Date(Date.now() + i * 864e5); return `<div><small>${v || ''}</small><i style="height:${Math.round(v / max * 46) + 2}px"></i><span>${i ? d.toLocaleDateString('ru-RU', {weekday:'short'}) : 'сег.'}</span></div>`; }).join('')}</div>
   <p class="mut small">Осталось новых слов: ${left}. По ${S.newPerDay} в день это примерно ${Math.ceil(left / S.newPerDay / 30)} мес. Отметьте знакомые слова, и станет меньше.</p></div>`;
}
document.addEventListener('input', e => {
  if (e.target.id === 'wq') { const q = norm(e.target.value), l = loose(e.target.value); document.getElementById('wres').innerHTML = q.length < 2 ? '' : `<div class="card">${WORDS.concat(BOOKW).map(w => { const b = loose(bare(w.de)), r = norm(w.ru); return [b === l ? 0 : b.startsWith(l) ? 1 : r.startsWith(q) ? 2 : b.includes(l) || r.includes(q) ? 3 : 9, w.id]; }).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 12).map(x => wordRow(x[1])).join('') || '<p class="mut">Не нашлось</p>'}</div>`; }
  if (e.target.id === 'wtxt' && session) { session.text = e.target.value; document.getElementById('wcnt').textContent = 'слов: ' + wordsOf(session.text).length; }
});

/* ---------- отчёт: навыки, чтение, тексты ---------- */
function retention(d) { let n = 0, ok = 0; for (let i = 0; i < 30; i++) { const x = (d.days || {})[day(new Date(Date.now() - i * 864e5))]; if (x) { n += x.wn || 0; ok += x.wok || 0; } } return n >= 5 ? pct(ok, n) : null; }
function reportPlus(d) {
  const p = v => v == null ? '—' : v + '%', tx = WRI.filter(w => (d.texts || {})[w.id]).sort((a, b) => d.texts[b.id].t - d.texts[a.id].t);
  return `<h2 class="sh">Навыки</h2><div class="stats four"><div><b>${p(skill(d, 'h'))}</b><span>на слух</span></div><div><b>${p(skill(d, 'sp'))}</b><span>произношение</span></div><div><b>${p(retention(d))}</b><span>помнит слов при повторе</span></div><div><b>${Object.keys(d.stories || {}).length}/${STO.length}</b><span>серий прочитано</span></div></div>${booksReport(d)}${zeitReport(d)}
  ${tx.length ? `<h2 class="sh">Письменные работы</h2>${tx.map(w => `<details class="card rule"><summary><b>${esc(w.t)}</b> ${esc(w.ru)}<span class="gtag">${new Date(d.texts[w.id].t).toLocaleDateString('ru-RU', {day:'numeric', month:'short'})}</span></summary><p class="wtx" lang="de">${esc(d.texts[w.id].text)}</p></details>`).join('')}` : ''}`;
}
function aiPlus(d, L) {
  const p = v => v == null ? 'ещё нет данных' : v + '%';
  L.push('', '## Навыки', `- Аудирование: ${p(skill(d, 'h'))}`, `- Произношение: ${p(skill(d, 'sp'))}`, `- Доля слов, которые вспоминаю при повторении: ${p(retention(d))}`, `- Прочитано серий детектива «Der rote Koffer»: ${Object.keys(d.stories || {}).length} из ${STO.length}`); booksAI(d, L); zeitAI(d, L);
  const tx = WRI.filter(w => (d.texts || {})[w.id]).sort((a, b) => d.texts[b.id].t - d.texts[a.id].t).slice(0, 2);
  tx.forEach(w => L.push(`- Мой текст «${w.t}»: ${d.texts[w.id].text}`));
}

/* ---------- действия ---------- */
Object.assign(ACT, {
  daily() { startDaily(); },
  test(el) { startTest(+el.dataset.id); },
  idk() { exAnswer(null); },
  known() { const s = session, id = s.ex[s.ei].wid; rate(id, 3); save(); s.ex = s.ex.filter((x, i) => i <= s.ei || x.wid !== id); exNext(); },
  hoeren() {
    if (!voice) { toast('На этом устройстве нет немецкого голоса. Его можно добавить в настройках речи.'); return; }
    const all = sentences(), short = all.filter(x => wordsOf(x.de).length <= 6);
    runEx('hoeren', 'Hören', shuffle([...all.slice(0, 4).map(x => mkSent('lis', x, all)), ...short.slice(-4).map(x => mkSent('dict', x, all)), mkNum(), mkNum(), mkNum()]));
  },
  sprechen() { const all = sentences(8); runEx('sprechen', 'Sprechen', all.slice(0, 8).sort((a, b) => a.de.length - b.de.length).map(x => mkSent('spk', x, all))); },
  mic() {
    const s = session, e = s.ex[s.ei]; if (s.mic) return; s.mic = true; render();
    listen((err, alts) => {
      if (session !== s || s.ex[s.ei] !== e) return; s.mic = false;
      if (err === 'no-speech' || err === 'aborted') { toast('Ничего не услышал. Попробуйте ещё раз, чуть громче.'); return render(); }
      if (err) { s.nomic = true; return render(); }
      const best = alts.map(h => ({h, ...matchSpeech(e.a, h)})).sort((a, b) => b.r - a.r)[0]; spkDone(best.r >= .75, best.h, best.marks);
    });
  },
  spkself() { spkDone(true, '', [], true); },
  spkre() { session.fb = null; render(); speak(session.ex[session.ei].say); },
  dictate() { const s = session, i0 = s.i; toast('Говорите по-немецки…'); listen((err, a) => { if (session !== s || s.i !== i0) return; if (err) { toast(err === 'no-speech' ? 'Ничего не услышал' : 'Микрофон недоступен'); return; } const i = document.getElementById('inp'); if (i) { i.value = a[0]; i.focus(); } }); },
  rs(el) { const s = session, i = +el.dataset.i, p = el.closest('.rs'); s.open[i] = !s.open[i]; p.classList.toggle('open', !!(s.open[i] || s.all)); if (s.open[i]) speak(strip(curText().text[i][0])); },
  rall() { if (document.querySelector('.rs.now')) stopAudio(); else playAll(); },
  rtr() { session.all = !session.all; render(); },
  rqa(el) {
    const s = session, i = +el.dataset.i, v = el.dataset.v === '1', q = curText().q[i]; if (s.rq[i] !== undefined) return;
    s.rq[i] = v; const ok = v === q[1];
    record(s.type === 'story' ? 'y:' + s.y.id : 'l:' + s.l.id, 'Текст: ' + q[0], v ? 'Richtig' : 'Falsch', q[1] ? 'Richtig' : 'Falsch', ok);
    if (ok) { s.earned += 3; earn(3); } render();
  },
  story(el) { stopAudio(); session = {type:'story', y:STO.find(y => y.id === el.dataset.id), rq:{}, open:{}, all:false, earned:0}; render(); scrollTo(0, 0); },
  storyend() { const s = session; stopAudio(); s.okn = s.y.q.filter((q, i) => s.rq[i] === q[1]).length; const nw = !S.stories[s.y.id], p = nw ? 20 : 5; S.stories[s.y.id] = {t:now(), ok:s.okn}; s.earned += p; earn(p); s.done = true; render(); scrollTo(0, 0); },
  write(el) { const w = WRI.find(x => x.id === el.dataset.id); session = {type:'write', w, text:(S.texts[w.id] || {}).text || ''}; render(); scrollTo(0, 0); },
  wkey(el) { const i = document.getElementById('wtxt'), p = i.selectionStart, k = el.dataset.k; i.value = i.value.slice(0, p) + k + i.value.slice(i.selectionEnd); session.text = i.value; i.focus(); i.setSelectionRange(p + 1, p + 1); },
  wex() { session.ex = true; render(); },
  wsave() { const s = session, t = s.text.trim(); if (wordsOf(t).length < 5) { toast('Напишите хотя бы пару предложений'); return; } const nw = !S.texts[s.w.id]; S.texts[s.w.id] = {t:now(), text:t.slice(0, 1500)}; earn(nw ? 25 : 5); toast('Сохранено'); session = null; render(); scrollTo(0, 0); },
  wgpt() { const s = session, t = s.text.trim(); if (wordsOf(t).length < 5) { toast('Сначала напишите текст'); return; } copyText(`Проверь мой немецкий текст. ${levelLine()}\nЗадание: ${s.w.ru} (${s.w.pts.join(', ')}).\n\nМой текст:\n${t}\n\n1) Дай исправленный вариант. 2) Объясни по-русски каждую ошибку коротко. 3) Поставь оценку как на экзамене ${s.w.lv}. 4) Дай три упражнения на мои ошибки.`, 'Скопировано, вставьте в ChatGPT'); },
  role2(el) { copyText(rolePrompt(ROL[+el.dataset.i]), 'Сцена скопирована, вставьте в ChatGPT'); },
  chk(el) { startCheck(el.dataset.topic || ''); },
  ck(el) { const s = session, id = el.dataset.id; s.on[id] = !s.on[id]; render(); },
  cknext() { ckSave(); session.p += 12; render(); scrollTo(0, 0); },
  ckend() { const s = session; if (s.list.slice(s.p, s.p + 12).some(w => s.on[w.id])) ckSave(); s.done = true; render(); },
  wd(el) { const box = el.closest('.rde, .de2, .rq > p, .wex, .qbig, .heardb') || el.parentNode; const c = box.cloneNode(true); c.querySelectorAll('button, em').forEach(x => x.remove()); showPop(el.textContent, c.textContent); },
  popx() { closePop(); },
  want(el) { S.want[el.dataset.id] = now(); save(); el.outerHTML = '<span class="inw">в очереди</span>'; toast('Добавлено: слово придёт одним из первых'); }
});

/* запуск — в конце teach.js */
