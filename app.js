'use strict';
const C = window.CONTENT;
const view = document.getElementById('view');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).toLowerCase().replace(/[’'`]/g, '').replace(/[.,!?;:–—…"„“”«»()/]/g, ' ').replace(/\s+/g, ' ').trim();
const loose = s => norm(s).replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/ue/g, 'ü').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss');
const rx = p => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '([^ ]+)') + '$');
const lev = (a, b) => { const m = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = m[0]; m[0] = i; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return m[b.length]; };
const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const cap = w => w ? w[0].toUpperCase() + w.slice(1) : w;
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

/* ---------- состояние ---------- */
const KEY = 'funke-state', ROLE = 'funke-role', CODE = 'funke-code', TCODE = 'funke-tcode', SYNCED = 'funke-synced';
const LOGMAX = 400;
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch (e) { return false; } };
const blank = () => ({name:'Daniil', xp:0, days:{}, streak:0, last:null, cards:{}, lessons:{}, scenes:{}, drills:{}, art:{best:0, miss:{}}, pool:{}, poolDone:0, log:[], goal:40, newPerDay:8, showRu:true, want:{}, expl:{}, stories:{}, texts:{}, tests:{}, skill:{}, rate:.9, ret:.9, books:{}, rd:{}, look:{}, own:{}, reise:{done:{}, base:0}, fund:{ok:{}}, t:0});
const loadS = () => { try { const o = JSON.parse(lsGet(KEY) || 'null'); return o ? Object.assign(blank(), o) : blank(); } catch (e) { return blank(); } };
let S = loadS();
let role = lsGet(ROLE) || '';
let saveWarned = false;
function save() {
  S.t = Date.now();
  if (!lsSet(KEY, JSON.stringify(S)) && !saveWarned) { saveWarned = true; toast('Не получается сохранить прогресс. Откройте приложение не в приватном режиме.'); }
  schedulePush();
}
const dd = () => { const k = day(); return S.days[k] || (S.days[k] = {xp:0, n:0, ok:0, sec:0}); };
let lastAct = 0;
function tick() { const n = Date.now(); if (lastAct && n - lastAct < 120000) dd().sec += Math.round((n - lastAct) / 1000); lastAct = n; }
function touchStreak() {
  const t = day(); if (S.last === t) return;
  S.streak = S.last && dayDiff(S.last, t) === 1 ? S.streak + 1 : 1; S.last = t;
}
const streakOf = d => d.last && dayDiff(d.last, day()) <= 1 ? d.streak : 0;
function earn(n) { S.xp += n; dd().xp += n; touchStreak(); save(); }
/* каждое задание попадает в журнал: ошибки — полностью, верные — коротко */
function record(src, q, a, r, ok) {
  const d = dd(); d.n++; if (ok) d.ok++;
  S.log.push(ok ? {t:Date.now(), s:src, ok:1} : {t:Date.now(), s:src, q:String(q).slice(0, 140), a:String(a).slice(0, 140), r:String(r).slice(0, 140), ok:0});
  if (S.log.length > LOGMAX) S.log.splice(0, S.log.length - LOGMAX);
  const m = src.match(/^d:(.+)/);
  const sk = src === 'h' || src === 'sp' ? S.skill[src] || (S.skill[src] = {n:0, ok:0}) : null; if (sk) { sk.n++; if (ok) sk.ok++; }
  if (m) { const g = S.drills[m[1]] || (S.drills[m[1]] = {n:0, ok:0}); g.n++; if (ok) g.ok++; g.t = Date.now(); }
  save();
}
/* пул ошибок: всё, в чём ошибся, тренируется отдельно, пока не ответишь верно 2 раза подряд (в разных подходах) */
const poolKey = it => norm(it.k === 'gap' ? it.q + '|' + it.a : it.k + ':' + it.de);
function toPool(it) {
  if (!it || !it.de) return;
  const key = poolKey(it), p = S.pool[key];
  if (p) { p.n++; p.ok = 0; p.t = Date.now(); } else S.pool[key] = {...it, n:1, ok:0, t:Date.now()};
  const ks = Object.keys(S.pool);
  if (ks.length > 150) ks.sort((a, b) => S.pool[a].t - S.pool[b].t).slice(0, ks.length - 150).forEach(k => delete S.pool[k]);
}
function poolHit(key, ok) {
  const p = S.pool[key]; if (!p) return;
  if (!ok) { p.n++; p.ok = 0; p.t = Date.now(); return; }
  if (++p.ok >= 2) { delete S.pool[key]; S.poolDone = (S.poolDone || 0) + 1; }
}
const poolList = d => Object.entries((d || S).pool || {}).map(([key, p]) => ({...p, key})).sort((a, b) => b.n - a.n || b.t - a.t);
const RD = id => (window.READ || {})[id] || {};

/* ---------- синхронизация через Firestore (REST) ----------
   Прогресс лежит в документе families/<код> (поле p_danik). Тот же код открывает кабинет преподавателя. */
const FB = {project:'gintaras-sync', key:'AIzaSyDYD4FG4qbmWxf7Rpo4z6EKfzDu6pemjiw'}, FIELD = 'p_danik';
const cleanCode = c => (c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const fmtCode = id => (id.match(/.{1,4}/g) || []).join('-');
const okCode = id => /^[A-Z2-9]{16}$/.test(id);
let code = cleanCode(lsGet(CODE)), syncState = '', lastSync = +(lsGet(SYNCED) || 0), pushT = null, pushWait = false;
const syncOn = () => okCode(code);
const docUrl = (c, mask) => `https://firestore.googleapis.com/v1/projects/${FB.project}/databases/(default)/documents/families/${c}?key=${FB.key}` + (mask ? '&updateMask.fieldPaths=' + FIELD : '');
async function pullDoc(c) {
  const r = await fetch(docUrl(c), {cache:'no-store'});
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('pull ' + r.status);
  const j = await r.json(), f = j.fields && j.fields[FIELD];
  return f ? JSON.parse(f.stringValue) : null;
}
async function push(keepalive = false) {
  const body = JSON.stringify({fields:{[FIELD]:{stringValue:JSON.stringify(S)}}});
  /* браузеры не принимают keepalive-запросы больше 64 КБ — тогда отправляем обычным */
  const r = await fetch(docUrl(code, true), {method:'PATCH', headers:{'Content-Type':'application/json'}, body, keepalive:keepalive && new Blob([body]).size < 6e4});
  if (!r.ok) throw new Error('push ' + r.status);
}
function markSynced() { lastSync = Date.now(); syncState = 'ok'; lsSet(SYNCED, String(lastSync)); }
function schedulePush() {
  if (!syncOn() || role !== 'student') return;
  pushWait = true; clearTimeout(pushT);
  pushT = setTimeout(() => { pushWait = false; push().then(markSynced, () => { syncState = 'err'; }); }, 2500);
}
async function syncAll(loud = false) {
  if (!syncOn()) return;
  syncState = 'busy'; if (loud && !session) render();
  try {
    const rem = await pullDoc(code), rt = rem ? rem.t || 0 : -1;
    if (rt > (S.t || 0) && !session) { S = Object.assign(blank(), rem); lsSet(KEY, JSON.stringify(S)); }
    else if ((S.t || 0) > rt) await push();
    markSynced(); if (loud) toast('Синхронизировано');
  } catch (e) { syncState = 'err'; if (loud) toast('Нет связи с сервером — попробуйте позже'); }
  if (!session) render();
}
function setCode(c, fresh) {
  const id = cleanCode(c);
  if (!okCode(id)) { toast('Код — это 16 букв и цифр, например ABCD-EFGH-JKLM-NPQR'); return; }
  code = id; lsSet(CODE, id);
  toast(fresh ? 'Синхронизация включена' : 'Код принят, загружаю прогресс…');
  if (fresh) { S.t = Date.now(); lsSet(KEY, JSON.stringify(S)); }
  syncAll();
}
function newCode() { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = crypto.getRandomValues(new Uint8Array(16)); setCode([...b].map(x => A[x % 32]).join(''), true); }
document.addEventListener('visibilitychange', () => {
  if (role !== 'student') return;
  if (document.visibilityState === 'hidden' && pushWait && syncOn()) { clearTimeout(pushT); pushWait = false; push(true).then(markSynced, () => { syncState = 'err'; }); }
  if (document.visibilityState === 'visible') syncAll();
});
const ago = t => { if (!t) return 'ещё не было'; const m = Math.round((Date.now() - t) / 6e4);
  return m < 1 ? 'только что' : m < 60 ? `${m} мин назад` : m < 1440 ? `${Math.round(m / 60)} ч назад` : new Date(t).toLocaleDateString('ru-RU', {day:'numeric', month:'long'}); };
const teacherLink = () => location.origin + location.pathname + '#t=' + fmtCode(code);

/* ---------- контент: индексы ---------- */
const LES = C.lessons, LBY = Object.fromEntries(LES.map(l => [l.id, l]));
const ORDER = C.chapters.flatMap(c => c.lessons).map(id => LBY[id]).filter(Boolean);
const SC = Object.fromEntries(C.scenes.map(s => [s.id, s]));
const G = Object.fromEntries(C.grammar.map(g => [g.id, g]));
const ruleOf = l => G[l.rule];
/* слово: [de, ru, формы, пример, перевод примера]; id = тема + номер, поэтому слова только дописываются в конец */
const BASE_TOPICS = new Set(C.topics.map(t => t.id));
(window.TOPICS2 || []).forEach(t => C.topics.push({id:t.id, t:t.t, ru:t.ru, lv:'A2', words:t.src.trim().split('\n').map(l => { const f = l.split('|'); return [f[0], f[2], f[1], f[3], f[4]]; })}));
const bare = de => de.replace(/^(der|die|das|sich) /, '');
const EXM = {}; // примеры из examples-*.js: «тема|слово» → [пример, перевод]
Object.entries(window.EXS || {}).forEach(([t, s]) => s.trim().split('\n').forEach(l => { const [w, x, r] = l.split('|'); EXM[t + '|' + w] = [x, r]; }));
const exOf = (t, w) => w[3] ? [w[3], w[4] || ''] : EXM[t.id + '|' + w[0]] || ['', ''];
const WORDS = []; C.topics.forEach(t => t.words.forEach((w, i) => WORDS.push({id:t.id + i, de:w[0], ru:w[1], topic:t.id, f:w[2] || (window.FORMS || {})[bare(w[0])] || '', ex:exOf(t, w)[0], exr:exOf(t, w)[1]})));
const W = Object.fromEntries(WORDS.map(w => [w.id, w]));
const isNoun = w => /^(der|die|das) /.test(w.de);
const NOUNS = WORDS.filter(w => isNoun(w) && w.de !== 'die Eltern' && !/\(мн\.\)/.test(w.ru) && !/ (Deutsche|USA|Niederlande)$/.test(w.de));
const nextLesson = () => ORDER.find(l => !S.lessons[l.id]);
const pendingScene = () => ORDER.find(l => S.lessons[l.id] && SC[l.id] && !S.scenes[l.id]);
const now = () => Date.now();
const dueIds = () => Object.keys(S.cards).filter(id => W[id] && S.cards[id].due <= now());
const learnedOf = d => Object.values(d.cards || {}).filter(c => c.ivl >= 7).length;
const newLeft = () => { const k = 'new-' + day(); return Math.max(0, S.newPerDay - (S.days[day()] && S.days[day()].nw || 0)); };
/* ---------- FSRS-6: память описывают стабильность s (дней до 90% вспоминания) и сложность d (1–10) ---------- */
const FW = [.212, 1.2931, 2.3065, 8.2956, 6.4133, .8334, 3.0194, .001, 1.8722, .1666, .796, 1.4835, .0614, .2629, 1.6483, .6014, 1.8729, .5425, .0912, .0658, .1542];
const FDEC = -FW[20], FFAC = Math.pow(.9, 1 / FDEC) - 1, clampN = (v, a, b) => Math.min(b, Math.max(a, v)), r2 = v => Math.round(v * 100) / 100;
/* карточки старого алгоритма переводим без потери прогресса */
function fsrsCard(c) {
  if (!isFinite(c.due) || c.due == null) c.due = now();
  if (c.s == null) { c.s = Math.max(.4, c.ivl || 0); c.d = clampN(5 + (2.3 - (c.ease || 2.3)) * 3.5, 1, 10); c.last = c.due - (c.ivl ? c.ivl * 864e5 : 6e5); delete c.ease; }
  return c;
}
const retrOf = c => { fsrsCard(c); return Math.pow(1 + FFAC * Math.max(0, now() - c.last) / 864e5 / c.s, FDEC); };
const ivlFor = st => st / FFAC * (Math.pow(S.ret || .9, 1 / FDEC) - 1);
const dInit = G => FW[4] - Math.exp(FW[5] * (G - 1)) + 1;
function rate(id, g) {
  const G = g + 1, old = S.cards[id], D0 = dd();
  let c;
  if (!old) { D0.nw = (D0.nw || 0) + 1; c = {s:FW[G - 1], d:clampN(dInit(G), 1, 10), reps:0, lapses:0}; }
  else {
    c = fsrsCard(old); const R = retrOf(c), sameDay = day(new Date(c.last)) === day();
    if (!sameDay) { D0.wn = (D0.wn || 0) + 1; if (G > 1) D0.wok = (D0.wok || 0) + 1; }
    if (sameDay) { let k = Math.exp(FW[17] * (G - 3 + FW[18])) * Math.pow(c.s, -FW[19]); if (G >= 3) k = Math.max(1, k); c.s *= k; }
    else if (G === 1) c.s = Math.min(FW[11] * Math.pow(c.d, -FW[12]) * (Math.pow(c.s + 1, FW[13]) - 1) * Math.exp(FW[14] * (1 - R)), c.s / Math.exp(FW[17] * FW[18]));
    else c.s *= 1 + Math.exp(FW[8]) * (11 - c.d) * Math.pow(c.s, -FW[9]) * (Math.exp(FW[10] * (1 - R)) - 1) * (G === 2 ? FW[15] : 1) * (G === 4 ? FW[16] : 1);
    c.d = clampN(FW[7] * dInit(4) + (1 - FW[7]) * (c.d - FW[6] * (G - 3) * (10 - c.d) / 9), 1, 10);
  }
  c.s = r2(clampN(c.s, .1, 3650)); c.d = r2(c.d); c.last = now(); c.reps++;
  if (G === 1) { if (old) c.lapses++; c.ivl = 0; c.due = now() + 6e5; }
  else {
    let iv = Math.max(1, ivlFor(c.s)); if (iv >= 3) iv *= .95 + Math.random() * .1; /* разброс, чтобы слова не сбивались в кучу */
    c.ivl = Math.min(365, Math.round(iv)); const t = new Date(); t.setHours(4, 0, 0, 0); c.due = t.getTime() + c.ivl * 864e5;
  }
  delete S.want[id]; S.cards[id] = c;
}
/* новые слова: сначала те, что отметили сами, потом по порядку тем */
function freshIds(n, topic) {
  const ok = id => W[id] && !S.cards[id] && (!topic || W[id].topic === topic);
  const a = Object.keys(S.want).filter(ok).sort((x, y) => S.want[x] - S.want[y]);
  for (const w of WORDS) { if (a.length >= n) break; if (ok(w.id) && !S.want[w.id]) a.push(w.id); }
  return a.slice(0, n);
}
const srcLabel = s => {
  const [k, id] = s.split(':');
  if (k === 'l') return LBY[id] ? 'Урок «' + LBY[id].t + '»' : 'Урок';
  if (k === 'd') return C.drills[id] ? 'Грамматика: ' + C.drills[id].t : 'Грамматика';
  if (k === 's') return SC[id] ? 'Разговор «' + SC[id].t + '»' : 'Разговор';
  if (k === 'w') return 'Слова';
  if (k === 'a') return 'Артикли';
  if (k === 'p') return 'Работа над ошибками';
  if (k === 'b') return 'Книга' + (BK[id] ? ' «' + BK[id].t + '»' : '');
  if (k === 'h') return 'Аудирование';
  if (k === 'sp') return 'Произношение';
  if (k === 'y') { const y = (window.STORIES || []).find(x => x.id === id); return 'Чтение' + (y ? ' «' + y.t + '»' : ''); }
  return s;
};

/* ---------- проверка ответа ---------- */
function judge(input, list) {
  const ni = norm(input), li = loose(input);
  if (!ni) return null;
  const put = (v, m) => { let i = 1; return v.replace(/\*/g, () => { const raw = m[i++] || ''; const orig = String(input).split(/\s+/).find(w => norm(w) === raw || loose(w) === raw); return orig ? orig.replace(/[.,!?]/g, '') : cap(raw); }); };
  for (const v of list) { const m = ni.match(rx(norm(v))); if (m) return {ok:true, how:'exact', v:put(v, m)}; }
  for (const v of list) { const m = li.match(rx(loose(v))); if (m) return {ok:true, how:'uml', v:put(v, m)}; }
  let best = list[0], bd = 1e9;
  const uw = li.split(' ');
  for (const v of list) {
    const pw = loose(v).split(' '); const filled = pw.length === uw.length ? pw.map((w, i) => w === '*' ? uw[i] : w).join(' ') : pw.join(' ');
    const d = lev(li, filled); if (d < bd) { bd = d; best = pw.length === uw.length ? v.split(' ').map((w, i) => w === '*' || /^\*[.,!?]$/.test(w) ? w.replace('*', cap(uw[i])) : w).join(' ') : v; }
  }
  const tol = best.length >= 22 ? 2 : best.length >= 7 ? 1 : 0;
  if (bd <= tol) return {ok:true, how:'typo', v:best.replace(/\*/g, '…')};
  return {ok:false, how:'no', v:best.replace(/\*/g, '…'), near:bd <= Math.max(3, Math.round(li.length * .25))};
}
/* существительные с большой буквы — мягкое замечание */
function caseTip(input, right) {
  const a = String(input).replace(/[.,!?]/g, '').split(/\s+/), b = String(right).replace(/[.,!?]/g, '').split(/\s+/);
  if (a.length !== b.length) return '';
  const bad = b.filter((w, i) => i > 0 && w !== '*' && /^[A-ZÄÖÜ]/.test(w) && a[i] === w.toLowerCase());
  return bad.length ? `Существительные пишутся с большой буквы: ${bad.map(esc).join(', ')}.` : '';
}

/* ---------- голос ---------- */
let voice = null, audioTok = 0;
function loadVoice() { try { const vs = speechSynthesis.getVoices(); voice = vs.find(v => /^de[-_]DE/i.test(v.lang) && /Anna|Helena|Petra|Google/i.test(v.name)) || vs.find(v => /^de/i.test(v.lang)) || null; } catch (e) { voice = null; } }
try { loadVoice(); speechSynthesis.onvoiceschanged = () => { loadVoice(); }; } catch (e) {}
function speak(t, slow) { audioTok++; if (!voice) return; try { const u = new SpeechSynthesisUtterance(String(t).replace(/\*/g, '')); u.voice = voice; u.lang = voice.lang; u.rate = slow ? .55 : S.rate || .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
const SPK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const sayBtn = t => voice ? `<button class="say" data-act="say" data-t="${esc(t)}" aria-label="Послушать">${SPK}</button>` : '';
const art = s => esc(s).replace(/^(der|die|das) /, (m, a) => `<span class="a-${a}">${a}</span> `);

/* ---------- иконки ---------- */
const P = {
  heute:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  weg:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  woerter:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7.5h6M9 11h4"/>',
  grammatik:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  ich:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  abc:'<path d="M3 18 7.5 6 12 18M4.7 14h5.6"/><path d="M14.5 6v12h3.2a3 3 0 0 0 0-6h-3.2M14.5 12h2.7a3 3 0 0 0 0-6h-2.7"/>',
  wave:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4V16h0A2.5 2.5 0 0 1 4 13.5z"/><path d="M8.5 9h7M8.5 12h4"/>',
  num:'<path d="M9 3 7 21M17 3l-2 18M4 8.5h16M3.5 15.5h16"/>',
  grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  family:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M2.5 20a5.5 5.5 0 0 1 11 0M13.5 20a3.8 3.8 0 0 1 7.5 0"/>',
  coffee:'<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M7.5 3.5c0 1.5 1 1.5 1 3M11.5 3.5c0 1.5 1 1.5 1 3"/>',
  cart:'<path d="M3 4h2.5l2.2 10.5h10l2-7.5H6.4"/><circle cx="9" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  map:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  train:'<rect x="5.5" y="3" width="13" height="14" rx="3"/><path d="M5.5 11h13M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9" cy="14" r=".8"/><circle cx="15" cy="14" r=".8"/>',
  doctor:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  shirt:'<path d="M8 3 3.5 6l2 4H8v11h8V10h2.5l2-4L16 3a4 4 0 0 1-8 0z"/>',
  sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  fork:'<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 3c-2 0-3 2.5-3 6s1.5 4 3 4v8"/>',
  gift:'<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8c-1-3-5.5-4-5.5-1.5S12 8 12 8zM12 8c1-3 5.5-4 5.5-1.5S12 8 12 8z"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2M3 12.5h18"/>',
  key:'<circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3M16 7l2.5 2.5M18.5 4.5 21 7"/>',
  doc:'<path d="M6 2.5h8.5L19 7v14.5H6z"/><path d="M14 2.5V7.5h5M9 12h7M9 15.5h7M9 19h4"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  ueben:'<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
  ear:'<path d="M7 9.5a5.5 5.5 0 1 1 11 0c0 3.5-3 4.5-4 6.5s-1 4.500-3.500 4.500A3 3 0 0 1 7.500 18"/><path d="M10 9.500a2.500 2.500 0 0 1 5 0c0 1.500-2 2-2 3.500"/>',
  mic:'<rect x="9" y="2.500" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"/>',
  pen:'<path d="M4 20l1-4.500L16.500 4a2 2 0 0 1 3 0l.5.500a2 2 0 0 1 0 3L8.500 19z"/><path d="M14.500 6l3.500 3.500"/>',
  bolt:'<path d="M13 2 5 13.5h6L10 22l8-11.5h-6z"/>',
  flame:'<path d="M12 2.5c1 4 6 6 6 11.5a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-8.5z"/>',
  play:'<path d="M7 4.5v15l12-7.5z"/>'
};
const icon = (k, cls = 'si') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || P.grid}</svg>`;
const SPARK = (s = 22, c = '#fff') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 1.5 4.5 13.5h6.2L9.5 22.5l9-12.5h-6.4z" fill="${c}"/></svg>`;
const stars = n => `<span class="stars" aria-label="${n} из 3">${'★'.repeat(n)}<span class="dim">${'★'.repeat(3 - n)}</span></span>`;
const ring = (v, max) => { const p = Math.min(1, v / max), r = 34, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="${r}" class="rbg"/><circle cx="42" cy="42" r="${r}" class="rfg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}"/></svg>`; };
let toastT;
function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2800); }

/* ---------- маршруты ---------- */
const ROUTES = ['heute', 'weg', 'ueben', 'woerter', 'grammatik', 'ich', 'bericht', 'lesen', 'reise'];
const route = () => { const h = location.hash.slice(1); return ROUTES.includes(h) ? h : 'heute'; };
const hashCode = () => { const m = location.hash.match(/^#t=([A-Za-z0-9-]+)/); return m ? cleanCode(m[1]) : ''; };
let session = null, djoin = false;
const T = {code:'', data:null, state:'', at:0};
async function teacherLoad() {
  T.state = 'busy'; render();
  try { T.data = await pullDoc(T.code); T.state = T.data ? 'ok' : 'empty'; T.at = Date.now(); }
  catch (e) { T.state = 'err'; }
  render();
}
function head() { document.getElementById('xp').textContent = S.xp; document.getElementById('streak').textContent = streakOf(S); }
function render() {
  ownLoad(S);
  const hc = hashCode(), tc = hc || (role === 'teacher' ? cleanCode(lsGet(TCODE)) : '');
  const B = document.body.classList;
  B.remove('bare', 'teacher', 'in-session'); B.toggle('lnight', !!(session && session.type === 'lese' && rd().th));
  if (hc || role === 'teacher') {
    B.add('teacher');
    if (tc && tc !== T.code) { T.code = tc; T.data = null; T.state = ''; setTimeout(teacherLoad); }
    view.innerHTML = tc ? TEACH(!!hc && role !== 'teacher') : TJOIN();
    return;
  }
  if (!role) { B.add('bare'); view.innerHTML = djoin ? DJOIN() : WELCOME(); return; }
  head();
  if (session) { B.add('in-session'); view.innerHTML = SES[session.type](); after(); return; }
  const r = route();
  document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-current', t.dataset.r === r || (r === 'bericht' && t.dataset.r === 'ich') || (r === 'reise' && t.dataset.r === 'heute') || ((r === 'grammatik' || r === 'lesen') && t.dataset.r === 'ueben') ? 'page' : 'false'));
  view.innerHTML = SCR[r]();
}
function after() {
  const c = document.getElementById('chat'); if (c) c.scrollTop = c.scrollHeight;
  const i = document.getElementById('inp'); if (i && !(session && session.fb)) i.focus({preventScroll:true});
  const w = document.querySelector('.fbk .btn'); if (w) w.focus({preventScroll:true});
}
window.addEventListener('hashchange', () => { stopAudio(); closePop(); session = null; render(); scrollTo(0, 0); });

/* ---------- приветствие и вход преподавателя ---------- */
const WELCOME = () => `<div class="welcome">
  <div class="logo-big">${SPARK(64)}</div><h1>Funke</h1><p class="lead">Немецкий от A1 к A2: уроки, разговоры, слова и грамматика — понемногу каждый день.</p>
  <button class="card who" data-act="dstart">${icon('ich', 'wi')}<span><b>Я Даник</b><em>Заниматься немецким</em></span></button>
  <button class="card who" data-act="role" data-r="teacher">${icon('grammatik', 'wi')}<span><b>Я Алина</b><em>Смотреть прогресс и ошибки Даника</em></span></button>
</div>`;
const DJOIN = () => `<div class="welcome">
  <div class="logo-big">${SPARK(56)}</div><h1>Привет, Даник!</h1>
  <p class="lead">На этом устройстве вы ещё не занимались. Если уже начинали на другом телефоне или компьютере, введите свой код — его видно там во вкладке «Ich».</p>
  <input id="codein" class="inp" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX">
  <button class="btn wide" data-act="djoin">Продолжить с кодом</button>
  <button class="btn ghost wide" data-act="dnew">Я здесь впервые — начать с нуля</button>
  <p class="mut">При первом запуске создаётся личный код. Без него никто не откроет ваш прогресс.</p>
  <button class="link" data-act="tleave">Назад</button>
</div>`;
const TJOIN = () => `<div class="welcome">
  <div class="logo-big">${SPARK(56)}</div><h1>Привет, Алина!</h1>
  <p class="lead">Проще всего открыть ссылку, которую прислал Даник. Или введите его код — он есть в его приложении во вкладке «Ich».</p>
  <input id="tcin" class="inp" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX">
  <button class="btn wide" data-act="tjoin">Открыть прогресс</button>
  <button class="btn ghost wide" data-act="tleave">Назад</button>
</div>`;

/* ---------- отчёт: общий для преподавателя и ученика ---------- */
function report(d) {
  d = Object.assign(blank(), d); ownLoad(d);
  const keys = [...Array(7)].map((_, i) => day(new Date(Date.now() - i * 864e5)));
  const sum = f => keys.reduce((a, k) => a + ((d.days[k] || {})[f] || 0), 0);
  const min7 = Math.round(sum('sec') / 60), n7 = sum('n'), ok7 = sum('ok');
  const done = ORDER.filter(l => d.lessons[l.id]).length, learned = learnedOf(d), inCards = Object.keys(d.cards).length;
  const allDays = Object.keys(d.days).filter(k => (d.days[k].n || d.days[k].xp));
  /* активность за 5 недель, недели с понедельника */
  const today = new Date(); const dow = (today.getDay() + 6) % 7;
  const start = new Date(today); start.setDate(today.getDate() - dow - 28);
  let cells = '';
  for (let i = 0; i < 35; i++) {
    const dt = new Date(start); dt.setDate(start.getDate() + i); const k = day(dt), v = d.days[k] || {}, m = Math.round((v.sec || 0) / 60);
    const lvl = dt > today ? 'f' : !v.n && !v.xp ? 0 : m < 5 ? 1 : m < 15 ? 2 : m < 30 ? 3 : 4;
    cells += `<i class="h${lvl}" title="${dt.toLocaleDateString('ru-RU', {day:'numeric', month:'short'})}: ${v.n || 0} заданий, ~${m} мин"></i>`;
  }
  const lrows = C.chapters.map(ch => `<tr class="chrow"><td colspan="4">${esc(ch.ru)}</td></tr>` + ch.lessons.map(id => {
    const l = LBY[id], r = d.lessons[id], sc = SC[id] ? d.scenes[id] : null;
    return `<tr><td><b>${esc(l.t)}</b><small>${esc(l.ru)}</small></td><td>${r ? new Date(r.done).toLocaleDateString('ru-RU', {day:'numeric', month:'short'}) : '<span class="mut">—</span>'}</td>
      <td>${r ? `<span class="sc ${r.best >= 85 ? 'hi' : r.best < 60 ? 'lo' : ''}">${r.best}%</span>${r.n > 1 ? `<small>${r.n}×</small>` : ''}` : ''}</td><td>${SC[id] ? (sc ? stars(sc.stars) : '<span class="mut">—</span>') : ''}</td></tr>`; }).join('')).join('');
  const gram = Object.entries(C.drills).map(([id, dr]) => { const g = d.drills[id]; const p = g ? pct(g.ok, g.n) : 0;
    return `<div class="gbar"><span>${esc(dr.t)}</span><div class="bar"><i style="width:${g ? p : 0}%" class="${p < 60 ? 'lo' : ''}"></i></div><b>${g ? p + '%' : '—'}</b><small>${g ? g.n + ' отв.' : ''}</small></div>`; }).join('');
  const weak = Object.entries(d.cards).filter(([id, c]) => W[id] && c.lapses >= 2).sort((a, b) => b[1].lapses - a[1].lapses).slice(0, 12);
  const amiss = Object.entries(d.art.miss || {}).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const mist = d.log.filter(x => !x.ok).slice(-40).reverse(), pl = poolList(d);
  let lastDay = '';
  const mrows = mist.map(x => { const dk = new Date(x.t).toLocaleDateString('ru-RU', {weekday:'short', day:'numeric', month:'short'});
    const sep = dk !== lastDay ? `<li class="mday">${dk}</li>` : ''; lastDay = dk;
    return sep + `<li><small>${esc(srcLabel(x.s))} · ${new Date(x.t).toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit'})}</small><div class="mq">${esc(x.q)}</div><div class="ma"><s>${esc(x.a || '—')}</s> → <b>${esc(x.r)}</b></div></li>`; }).join('');
  return `
  <div class="stats four"><div><b>${streakOf(d)}</b><span>дней подряд</span></div><div><b>${min7}</b><span>минут за 7 дней</span></div><div><b>${n7 ? pct(ok7, n7) + '%' : '—'}</b><span>верно за 7 дней</span></div><div><b>${done}/${ORDER.length}</b><span>уроков</span></div></div>
  <p class="mut">Последнее занятие: ${d.last ? ago(Math.max(...d.log.map(x => x.t), 0) || new Date(d.last + 'T12:00').getTime()) : 'ещё не было'} · всего дней с занятиями: ${allDays.length} · заданий за неделю: ${n7}</p>
  <h2 class="sh">Активность</h2>
  <div class="card heat"><div class="hw">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x => `<span>${x}</span>`).join('')}</div><div class="hg">${cells}</div>
   <div class="hl"><span>меньше</span><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i><span>30+ мин</span></div></div>
  <h2 class="sh">Уроки</h2>
  <div class="card tbl"><table><tr><th>Урок</th><th>Пройден</th><th>Точность</th><th>Разговор</th></tr>${lrows}</table>
   <p class="mut">Точность — доля верных ответов с первой попытки (лучшая попытка). Звёзды в разговоре: 3 — без ошибок.</p></div>
  <h2 class="sh">Грамматика</h2><div class="card">${gram}</div>
  <h2 class="sh">Слова</h2>
  <div class="stats"><div><b>${learned}</b><span>выучено</span></div><div><b>${inCards - learned}</b><span>учится</span></div><div><b>${WORDS.length - inCards}</b><span>ещё не начато</span></div></div>
  ${weak.length ? `<div class="card"><b>Трудные слова</b> <span class="mut">(забывал 2+ раза)</span><ul class="chips">${weak.map(([id, c]) => `<li>${art(W[id].de)} <span class="mut">${esc(W[id].ru)} · ${c.lapses}×</span></li>`).join('')}</ul></div>` : ''}
  <div class="card"><b>Игра «der, die, das»</b>: лучший результат ${d.art.best || 0}/15
   ${amiss.length ? `<ul class="chips">${amiss.map(([w, n]) => `<li>${art(w)} <span class="mut">ошибок: ${n}</span></li>`).join('')}</ul>` : ''}</div>
  ${reportPlus(d)}
  <h2 class="sh">Работа над ошибками</h2>
  <div class="card"><b>Сейчас в списке: ${pl.length}</b> <span class="mut">· исправлено: ${d.poolDone || 0}</span>${pl.length ? `<ul class="chips">${pl.slice(0, 20).map(p => `<li>${p.k === 'art' ? art(p.de) : esc(p.de)} <span class="mut">${esc(p.ru)}${p.n > 1 ? ' · ' + p.n + '×' : ''}</span></li>`).join('')}</ul>` : ''}
   <p class="mut">Фразы и слова, в которых были ошибки. Уходят из списка после двух верных ответов подряд.</p></div>
  <h2 class="sh">Последние ошибки</h2>
  ${mrows ? `<ul class="card mlist">${mrows}</ul>` : '<p class="mut">Ошибок пока нет.</p>'}`;
}
function TEACH(preview) {
  const d = T.data;
  let body;
  if (!d && T.state === 'busy') body = '<p class="mut c pad">Загружаю прогресс…</p>';
  else if (T.state === 'err') body = '<div class="card warnbox"><b>Не получилось загрузить</b><p>Проверьте интернет и нажмите «Обновить».</p></div>';
  else if (!d) body = '<div class="card warnbox"><b>Пока нет данных</b><p>По этому коду ещё ничего не сохранено. Проверьте код или попросите ученика открыть приложение с включённым интернетом.</p></div>';
  else body = report(d);
  return `<div class="thead">${SPARK(28)}<div><b>${d ? esc(d.name || 'Ученик') : 'Ученик'} · прогресс</b><span>Код ${fmtCode(T.code)} · обновлено ${T.at ? ago(T.at) : '—'}</span></div>
    <button class="btn ghost sm" data-act="trefresh">${T.state === 'busy' ? '…' : 'Обновить'}</button></div>
    ${preview ? '<p class="card soft">Так этот отчёт видит Алина. Изменить отсюда ничего нельзя.</p>' : ''}
    ${body}
    <div class="row c pad">${d ? '<button class="btn ghost" data-act="tai">Скопировать для ChatGPT</button>' : ''}${preview ? '<button class="btn" data-act="go" data-r="ich">← Вернуться к занятиям</button>' : '<button class="btn ghost" data-act="tleave">Выйти / другой код</button>'}</div>`;
}


/* ---------- сводка для ChatGPT ---------- */
function aiSummary(d) {
  d = Object.assign(blank(), d);
  const keys = [...Array(7)].map((_, i) => day(new Date(Date.now() - i * 864e5)));
  const sum = f => keys.reduce((a, k) => a + ((d.days[k] || {})[f] || 0), 0);
  const L = [];
  L.push(`Я учу немецкий язык (повторяю A1 и иду к A2). Родной язык — русский. Ниже мой прогресс из приложения Funke на ${new Date().toLocaleDateString('ru-RU')}. Пожалуйста, используй его, чтобы отвечать на мои вопросы, объяснять мои ошибки и давать упражнения на слабые места.`);
  L.push('', '## Общее');
  L.push(`- Дней подряд: ${streakOf(d)}; дней с занятиями всего: ${Object.keys(d.days).filter(k => d.days[k].n).length}`);
  L.push(`- За 7 дней: ~${Math.round(sum('sec') / 60)} мин, ${sum('n')} заданий, верно ${pct(sum('ok'), sum('n'))}%`);
  L.push('', '## Уроки (точность с первой попытки)');
  ORDER.forEach(l => { const r = d.lessons[l.id], sc = d.scenes[l.id]; L.push(`- ${l.t} (${l.ru}): ${r ? r.best + '%' : 'не пройден'}${SC[l.id] && sc ? `, разговор ${sc.stars}/3★` : ''}`); });
  L.push('', '## Грамматика (доля верных ответов)');
  Object.entries(C.drills).forEach(([id, dr]) => { const g = d.drills[id]; L.push(`- ${dr.t}: ${g ? pct(g.ok, g.n) + '% из ' + g.n : 'ещё не тренировал'}`); });
  const cards = Object.entries(d.cards).filter(([id]) => W[id]);
  L.push('', `## Слова: выучено ${learnedOf(d)}, учится ${cards.length - learnedOf(d)}, всего в словаре ${WORDS.length}`);
  const weak = cards.filter(([, c]) => c.lapses >= 2).sort((a, b) => b[1].lapses - a[1].lapses).slice(0, 20);
  if (weak.length) L.push('Трудные слова: ' + weak.map(([id, c]) => `${W[id].de} (${W[id].ru}) — забыл ${c.lapses}×`).join('; '));
  const am = Object.entries(d.art.miss || {}).sort((a, b) => b[1] - a[1]).slice(0, 15);
  if (am.length) L.push('Путаю артикли: ' + am.map(([w, n]) => `${w} (${n}×)`).join(', '));
  aiPlus(d, L);
  const pl = poolList(d);
  L.push('', `## Список «работа над ошибками»: ${pl.length} (уже исправлено ${d.poolDone || 0})`);
  pl.slice(0, 30).forEach(p => L.push(`- ${p.de} — ${p.ru}${p.n > 1 ? ` (ошибок: ${p.n})` : ''}`));
  const mist = d.log.filter(x => !x.ok).slice(-40);
  if (mist.length) { L.push('', '## Последние ошибки (задание → мой ответ → правильно)'); mist.forEach(x => L.push(`- [${srcLabel(x.s)}] ${x.q} → «${x.a}» → «${x.r}»`)); }
  L.push('', 'Начни с короткого разбора: какие у меня 3 главные слабые темы и что повторить в первую очередь.');
  return L.join('\n');
}
async function copyAI(d) {
  const t = aiSummary(d);
  try { await navigator.clipboard.writeText(t); toast('Скопировано — вставьте в ChatGPT'); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Скопировано — вставьте в ChatGPT'); } catch (x) { toast('Не получилось скопировать'); } ta.remove(); }
}

/* ---------- экраны ученика ---------- */
const SCR = {
heute() {
  const t = dd().xp, due = dueIds().length, nl = newLeft(), nx = nextLesson(), ps = pendingScene();
  const g = C.grammar[Math.floor(Date.now() / 864e5) % C.grammar.length];
  const st = streakOf(S), pl = poolList();
  return `
  <section class="hero">
    <div class="hero-t"><div><h1>Hallo, ${esc(S.name || 'Daniil')}!</h1><p>${t >= S.goal ? 'Цель на сегодня выполнена. Super gemacht!' : 'Немного немецкого каждый день — и всё встанет на место.'}</p></div></div>
    <div class="goal">${ring(t, S.goal)}<div><b>${t} / ${S.goal}</b><span>искр сегодня</span></div>
      <div class="sk">${icon('flame', 'fl')}<b>${st}</b><span>дней подряд</span></div></div>
  </section>
  ${isIOS && !standalone ? `<section class="card warnbox"><b>Чтобы прогресс не потерялся</b><p>Откройте страницу в <b>Safari</b> → «Поделиться» → <b>«На экран Домой»</b> и занимайтесь через иконку. Во встроенных браузерах мессенджеров прогресс не сохраняется.</p></section>` : ''}
  <button class="card daily" data-act="daily"><span class="dl">${SPARK(30)}</span><span><b>Тренировка дня</b><em>${dailyInfo()}</em></span><span class="go">Los!</span></button>
  ${zeitCard()}
  ${fundCard()}
  <h2 class="sh">На сегодня</h2>
  ${ps ? `<button class="card task hi" data-act="scene" data-id="${ps.id}"><span class="tico">${icon(ps.icon)}</span><span><small>Разговор · урок уже пройден</small><b>${esc(SC[ps.id].t)}</b><em>${esc(SC[ps.id].ru)}</em></span>${stars(0)}</button>` : ''}
  ${Object.keys(S.lessons).length ? '' : xCard()}
  ${nx ? `<button class="card task ${ps ? '' : 'hi'}" data-act="lesson" data-id="${nx.id}"><span class="tico">${icon(nx.icon)}</span><span><small>${Object.keys(S.lessons).length ? 'Следующий урок' : 'Первый урок'}</small><b>${esc(nx.t)}</b><em>${esc(nx.ru)}</em><span class="steps">${nx.drills ? 'Объяснение → Упражнения' : `Фразы → Объяснение${RD(nx.id).text ? ' → Текст' : ''} → Упражнения${SC[nx.id] ? ' → Разговор' : ''}`}</span></span></button>`
     : `<div class="card soft"><b>Все уроки пройдены!</b> Повторяйте разговоры и грамматику — и смело переходите к A2.</div>`}
  <button class="card task" data-act="words"><span class="tico num">${due + nl}</span><span><small>Слова</small><b>${due ? `Повторить: ${due}` : 'Повторений нет'}${nl ? ` · новых: ${nl}` : ''}</b><em>${learnedOf(S)} выучено из ${WORDS.length}</em></span></button>
  ${pl.length ? `<button class="card task" data-act="pool"><span class="tico num">${pl.length}</span><span><small>Работа над ошибками</small><b>Повторить ошибки</b><em>Фраза уходит из списка после двух верных ответов подряд</em></span></button>` : ''}
  ${Object.keys(S.lessons).length ? xCard() : ''}
  ${bookCard()}
  ${storyCard()}
  ${!syncOn() ? `<button class="card task" data-act="go" data-r="ich"><span class="tico">${icon('user')}</span><span><small>Преподаватель</small><b>Подключить Алину</b><em>Включите синхронизацию — и она увидит ваш прогресс и ошибки</em></span></button>` : ''}
  <h2 class="sh">Правило дня</h2>
  <details class="card rule"><summary><b>${esc(g.t)}</b> · ${esc(g.ru)}</summary><div class="rb">${g.html}</div><button class="btn ghost wide" data-act="expl" data-id="${g.id}">Объяснить по шагам</button></details>`;
},
weg() {
  const hot = (pendingScene() || nextLesson() || {}).id;
  return `<h1 class="pt">Der Weg</h1><p class="lead">От первых слов до A2. Урок — это фразы, объяснение по шагам, текст для чтения и упражнения; после многих уроков есть разговор. Если глава знакома, сдайте тест, и уроки зачтутся.</p>` + vorkursBlock() +
  C.chapters.map((ch, ci) => `<section class="chap"><div class="chh"><span class="chn">${ci + 1}</span><div><b>${esc(ch.t)}</b><span>${esc(ch.ru)}</span></div>${testBtn(ch, ci)}</div>
   <div class="trail">${ch.lessons.map(id => { const l = LBY[id], r = S.lessons[id], sc = SC[id];
     return `<div class="node ${r ? 'done' : ''} ${hot === id ? 'next' : ''}"><button class="nmain" data-act="lesson" data-id="${id}"><span class="disc">${r ? '✓' : icon(l.icon, 'ni')}</span><span class="nl"><b>${esc(l.t)}</b><em>${esc(l.ru)}</em><span class="steps">${l.drills ? 'грамматика' : 'урок'}${r ? ` · ${r.best}%` : ''}</span></span></button>
       ${sc && r ? `<button class="nsc" data-act="scene" data-id="${id}" aria-label="Разговор">${icon('wave', 'ni')}${stars((S.scenes[id] || {}).stars || 0)}</button>` : ''}</div>`; }).join('')}</div></section>`).join('');
},
woerter() {
  if (wordsTopic) { const t = C.topics.find(x => x.id === wordsTopic);
    return `<button class="back" data-act="topic" data-id="">← Все темы</button><h1 class="pt">${esc(t.t)}</h1><p class="lead">${esc(t.ru)}</p>
    <div class="row"><button class="btn" data-act="words" data-topic="${t.id}">Учить эту тему</button><button class="btn ghost" data-act="cards" data-topic="${t.id}">Карточки</button><button class="btn ghost" data-act="chk" data-topic="${t.id}">Что я уже знаю?</button></div>
    <ul class="wl">${t.words.map((w, i) => { const c = S.cards[t.id + i]; const st = !c ? 'new' : c.ivl >= 7 ? 'ok' : 'lrn';
      return `<li><span class="dot ${st}" title="${st === 'new' ? 'новое' : st === 'ok' ? 'выучено' : 'учится'}"></span><b>${art(w[0])}${W[t.id + i].f ? `<small>${esc(W[t.id + i].f)}</small>` : ''}</b>${sayBtn(w[0])}<span>${esc(w[1])}</span></li>`; }).join('')}</ul>`; }
  const due = dueIds().length, l = learnedOf(S), pl = poolList();
  const pli = p => `<li><b>${p.k === 'art' ? art(p.de) : esc(p.de)}</b>${sayBtn(p.de)}<span>${esc(p.ru)}${p.n > 1 ? ` · ${p.n}×` : ''}</span></li>`;
  return `<h1 class="pt">Wörter</h1><p class="lead">Карточки возвращаются тогда, когда вы начинаете их забывать. Существительные учим сразу с артиклем.</p>
  <section class="card poolc"><div class="poolh"><div><b>Работа над ошибками</b><em>${pl.length ? `${pl.length} — всё, в чём вы ошиблись в уроках, разговорах, словах и артиклях` : 'Пока пусто. Сюда попадает всё, в чём вы ошибаетесь, — чтобы потом отточить.'}</em></div>${pl.length ? '<button class="btn" data-act="pool">Тренировать</button>' : ''}</div>
   ${pl.length ? `<ul class="wl">${pl.slice(0, 6).map(pli).join('')}</ul>${pl.length > 6 ? `<details><summary>Показать все (${pl.length})</summary><ul class="wl">${pl.slice(6).map(pli).join('')}</ul></details>` : ''}` : ''}
   ${S.poolDone ? `<small class="mut">Уже исправлено: ${S.poolDone}</small>` : ''}</section>
  ${mineCard()}
  <div class="stats"><div><b>${l}</b><span>выучено</span></div><div><b>${Object.keys(S.cards).length - l}</b><span>учится</span></div><div><b>${due}</b><span>повторить</span></div></div>
  <button class="btn big" data-act="words">${due ? `Повторить ${due} и новые` : newLeft() ? 'Учить новые слова' : 'На сегодня всё, можно ещё'}</button>
  <div class="row two"><button class="btn ghost" data-act="chk">Что я уже знаю?</button><button class="btn ghost" data-act="cards">Карточки</button></div>
  ${wordSearch()}${forecast()}
  <p class="legend"><span class="a-der">der</span> мужской · <span class="a-die">die</span> женский · <span class="a-das">das</span> средний</p>
  ${['A1', 'A2'].map(lv => `<h2 class="sh">Темы ${lv}</h2><div class="topics">${C.topics.filter(t => (t.lv || 'A1') === lv).map(t => { const n = t.words.length, k = t.words.filter((w, i) => S.cards[t.id + i]).length;
    return `<button class="card tp" data-act="topic" data-id="${t.id}"><b>${esc(t.t)}</b><em>${esc(t.ru)}</em><span class="pbar"><i style="width:${pct(k, n)}%"></i></span><small>${k} из ${n}</small></button>`; }).join('')}</div>`).join('')}`;
},
grammatik() {
  const gl = id => LES.find(l => l.drills && l.rule === id);
  return `<button class="back" data-act="go" data-r="ueben">← Üben</button><h1 class="pt">Grammatik</h1><p class="lead">Объяснение по шагам, шпаргалка и тренажёр к каждой теме.</p>
  <button class="card game" data-act="art"><span class="gbig"><i class="a-der">der</i><i class="a-die">die</i><i class="a-das">das</i></span><span><b>Игра на артикли</b><em>15 существительных — угадайте род. Лучший результат: ${S.art.best}/15</em></span></button>
  <button class="card game" data-act="mix"><span class="gbig">${icon('grid', 'ni')}</span><span><b>Смешанная тренировка</b><em>12 заданий из всех тем вперемешку</em></span></button>` +
  C.grammar.map(g => { const l = gl(g.id), dr = l && S.drills[l.drills];
    return `<details class="card rule"><summary><b>${esc(g.t)}</b> · ${esc(g.ru)}${l ? `<span class="gtag">${dr ? pct(dr.ok, dr.n) + '%' : 'упражнения'}</span>` : ''}</summary><div class="rb">${g.html}</div>${XPL[g.id] ? `<button class="btn ghost wide" data-act="expl" data-id="${g.id}">Объяснить по шагам</button>` : ''}
    ${l ? `<button class="btn wide" data-act="${S.lessons[l.id] ? 'drill' : 'lesson'}" data-id="${S.lessons[l.id] ? l.drills : l.id}">${S.lessons[l.id] ? 'Тренировать' : 'Пройти урок с упражнениями'}</button>` : ''}</details>`; }).join('');
},
ich() {
  return `<div class="hero me"><div><h1>${esc(S.name || 'Мой профиль')}</h1><p>${S.xp} искр · ${streakOf(S)} дней подряд · ${learnedOf(S)} слов</p></div></div>
  <button class="card task" data-act="go" data-r="bericht"><span class="tico">${icon('grammatik')}</span><span><small>Мой прогресс</small><b>Отчёт: уроки, точность, ошибки</b><em>То же самое видит преподаватель</em></span></button>
  <button class="card task" data-act="ai"><span class="tico num">AI</span><span><small>ChatGPT</small><b>Скопировать прогресс для ChatGPT</b><em>Вставьте в чат и спрашивайте: что повторить, почему ошибка, дай упражнения</em></span></button>
  <h2 class="sh">Преподаватель</h2>
  <div class="card set">${syncOn() ? `<p>Прогресс сохраняется в интернете. Отправьте Алине ссылку — по ней откроется кабинет преподавателя с вашим прогрессом и ошибками:</p>
   <p class="famcode">${fmtCode(code)}</p>
   <div class="row"><button class="btn" data-act="share">Отправить ссылку Алине</button><button class="btn ghost" data-act="tpreview">Посмотреть как преподаватель</button></div>
   <p class="mut">Синхронизация: ${syncState === 'busy' ? 'идёт…' : syncState === 'err' ? 'не удалась (нет интернета?)' : ago(lastSync)}. Тот же код подключает ваш прогресс на другом телефоне или компьютере.</p>
   <div class="row"><button class="btn ghost" data-act="syncnow">Синхронизировать</button><button class="btn ghost warn" data-act="syncoff">${offArm ? 'Точно отключить?' : 'Отключить'}</button></div>`
   : `<p>Включите синхронизацию: прогресс будет храниться в интернете, а Алина по ссылке сможет смотреть ваши результаты, активность и ошибки. Только просмотр — изменить она ничего не может.</p>
   <button class="btn wide" data-act="syncnew">Включить и получить ссылку</button>
   <p class="mut">Уже занимались на другом устройстве? Введите код оттуда:</p>
   <input id="codein" class="inp" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX">
   <button class="btn ghost wide" data-act="syncjoin">Подключить</button>`}</div>
  <h2 class="sh">Настройки</h2>
  <div class="card set">
   <label>Имя в диалогах (латиницей)<input id="nm" value="${esc(S.name)}" placeholder="Daniil"></label>
   <label>Цель в день<select id="goal">${[20, 40, 60, 100].map(v => `<option ${S.goal === v ? 'selected' : ''} value="${v}">${v} искр</option>`).join('')}</select></label>
   <label>Новых слов в день<select id="npd">${[5, 8, 12, 20, 30].map(v => `<option ${S.newPerDay === v ? 'selected' : ''} value="${v}">${v}</option>`).join('')}</select></label>
   <label>Скорость речи<select id="vr">${[[.7, 'медленно'], [.9, 'спокойно'], [1.05, 'как в жизни']].map(([v, n]) => `<option ${S.rate === v ? 'selected' : ''} value="${v}">${n}</option>`).join('')}</select></label>
   <label>Как крепко запоминать слова<select id="rt">${[[.85, 'реже повторять (85%)'], [.9, 'обычно (90%)'], [.94, 'крепче, но чаще (94%)']].map(([v, n]) => `<option ${S.ret === v ? 'selected' : ''} value="${v}">${n}</option>`).join('')}</select></label>
   <label class="chk"><input type="checkbox" id="sr" ${S.showRu ? 'checked' : ''}> Показывать перевод в разговорах</label>
   <button class="btn" data-act="saveset">Сохранить</button></div>
  <h2 class="sh">Резервная копия</h2>
  <div class="card set"><p class="mut">Можно скопировать весь прогресс текстом и восстановить на другом устройстве.</p>
   <div class="row"><button class="btn ghost" data-act="bkcopy">Скопировать</button></div>
   <textarea id="bk" rows="3" placeholder="Вставьте сюда скопированный прогресс"></textarea>
   <div class="row"><button class="btn ghost" data-act="restore">Восстановить</button><button class="btn ghost warn" data-act="reset">${resetArm ? 'Точно стереть всё?' : 'Начать заново'}</button></div></div>
  <p class="legend"><button class="link" data-act="tleave">Сменить роль (ученик / преподаватель)</button></p>`;
},
bericht() {
  return `<button class="back" data-act="go" data-r="ich">← Назад</button><h1 class="pt">Мой прогресс</h1><button class="btn wide" data-act="ai">Скопировать для ChatGPT</button><div style="height:10px"></div>${report(S)}`;
}
};
let wordsTopic = '', resetArm = false, offArm = false;
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);

/* ---------- занятия ---------- */
const SES = {};
const bar = p => `<div class="sbar"><button class="x" data-act="close" aria-label="Закрыть">✕</button><div class="prog"><i style="width:${Math.round(Math.min(1, p) * 100)}%"></i></div><span class="sam"><span class="bdg">${SPARK(15)}</span>${S.xp}</span></div>`;
const wordsOf = t => t.replace(/[.,!?…]/g, '').split(' ').filter(Boolean);

/* упражнения из фраз урока */
function exFromItems(l) {
  const its = l.items, pool = LES.filter(x => x.items && x !== l).flatMap(x => x.items);
  const others = (it, f) => shuffle([...its.filter(x => x !== it), ...shuffle(pool).slice(0, 6)].map(f).filter((v, i, a) => v !== f(it) && a.indexOf(v) === i)).slice(0, 3);
  const extra = it => shuffle(its.filter(x => x !== it).flatMap(x => wordsOf(x.de)).filter(w => !wordsOf(it.de).some(y => y.toLowerCase() === w.toLowerCase()))).filter((v, i, a) => a.indexOf(v) === i).slice(0, 2);
  const src = 'l:' + l.id;
  return shuffle(its.map((it, i) => {
    const n = wordsOf(it.de).length, pi = {k:'say', de:it.de, ru:it.ru};
    if (it.u) return {pi, k:'mc', src, q:it.de, sub:'Что это значит?', say:it.de, a:it.ru, opts:shuffle([it.ru, ...others(it, x => x.ru)])};
    const kind = n >= 3 && i % 3 === 0 ? 'build' : i % 3 === 1 ? 'mcr' : n <= 6 ? 'type' : 'build';
    if (kind === 'build') return {pi, k:'build', src, ru:it.ru, a:it.de, tiles:shuffle([...wordsOf(it.de), ...extra(it)])};
    if (kind === 'mcr') return {pi, k:'mc', src, q:it.ru, sub:'Как это по-немецки?', a:it.de, opts:shuffle([it.de, ...others(it, x => x.de)])};
    return {pi, k:'type', src, ru:it.ru, a:it.de, acc:[it.de]};
  }));
}
function exFromDrill(id, n = 10) {
  const dr = C.drills[id];
  return shuffle(dr.items).slice(0, n).map(it => mkDrill(it, id));
}
function mkDrill(it, id) {
  const src = 'd:' + id;
  if (it.b) { const pool = Object.values(C.drills).flatMap(d => d.items.filter(x => x.b && x !== it)).flatMap(x => wordsOf(x.b));
    return {pi:{k:'say', de:it.b, ru:it.ru}, k:'build', src, ru:it.ru, a:it.b, tiles:shuffle([...wordsOf(it.b), ...shuffle(pool.filter(w => !wordsOf(it.b).includes(w))).slice(0, 2)])}; }
  return {pi:{k:'gap', de:it.q.replace('___', it.a), q:it.q, a:it.a, o:it.o, ru:it.ru}, k:'gap', src, q:it.q, ru:it.ru, a:it.a, opts:shuffle(it.o)};
}
function startLesson(id) {
  const l = LBY[id];
  const intro = !!RD(id).intro;
  session = {type:'lesson', l, stage:intro ? 'intro' : l.drills ? 'rule' : 'learn', i:0, ex:[], ei:0, first:0, total:0, earned:0, fb:null, picked:[], rq:{}, open:{}, all:false};
  render(); scrollTo(0, 0); if (!intro && !l.drills) speak(l.items[0].de);
}
function startPractice() { const s = session; s.ex = s.l.drills ? exFromDrill(s.l.drills, 12) : exFromItems(s.l); s.ei = 0; s.stage = 'practice'; render(); scrollTo(0, 0); }
function startDrill(id) {
  const ex = id === 'mix' ? shuffle(Object.keys(C.drills).flatMap(k => C.drills[k].items.map(it => mkDrill(it, k)))).slice(0, 12) : exFromDrill(id, 12);
  session = {type:'lesson', free:id, l:{t:id === 'mix' ? 'Смешанная тренировка' : C.drills[id].t, ru:'тренировка'}, stage:'practice', ex, ei:0, first:0, total:0, earned:0, fb:null, picked:[]};
  render(); scrollTo(0, 0);
}
function mkPoolEx(p) {
  const base = {src:'p', pool:true, pkey:p.key};
  if (p.k === 'art') { const [a, ...r] = p.de.split(' '); return {...base, k:'gap', q:'___ ' + r.join(' '), a, ru:p.ru, opts:['der', 'die', 'das']}; }
  if (p.k === 'gap') return {...base, k:'gap', q:p.q, a:p.a, ru:p.ru, opts:shuffle(p.o && p.o.length ? p.o : [p.a])};
  if (wordsOf(p.de).length <= 5) return {...base, k:'type', ru:p.ru, a:p.de, acc:p.acc || [p.de]};
  const extra = shuffle(Object.values(S.pool).filter(x => x.k === 'say' && x.de !== p.de).flatMap(x => wordsOf(x.de)).filter(w => !wordsOf(p.de).includes(w))).slice(0, 2);
  return {...base, k:'build', ru:p.ru, a:p.de, tiles:shuffle([...wordsOf(p.de), ...extra])};
}
function startPool() {
  const L = poolList(); if (!L.length) { toast('Ошибок для тренировки пока нет'); return; }
  session = {type:'lesson', free:'pool', l:{t:'Работа над ошибками', ru:'тренировка'}, stage:'practice', ex:shuffle(L.slice(0, 15)).map(mkPoolEx), ei:0, first:0, total:0, earned:0, fb:null, picked:[]};
  render(); scrollTo(0, 0);
}
/* другой верный порядок слов: глагол остаётся вторым, на первое место выходит время, место или подлежащее */
const O_ADV = new Set('heute gestern morgen übermorgen vorgestern jetzt hier dort abends morgens mittags nachts vormittags nachmittags montags dienstags freitags samstags sonntags manchmal meistens damals neulich bald später danach zuerst endlich leider vielleicht natürlich wahrscheinlich hoffentlich täglich'.split(' '));
const O_PRE = new Set('in im am an auf aus bei beim mit nach von vom vor zu zum zur um über unter hinter neben seit ohne für zwischen'.split(' '));
const O_DET = /^(der|die|das|dieser|diese|dieses|viele|(ein|kein|mein|dein|sein|ihr|unser|euer)e?)$/, O_PRO = new Set('ich du er sie es wir ihr man'.split(' '));
function chunkAt(w, i) { /* длина и вид группы слов, начинающейся с i */
  const lc = x => (x || '').toLowerCase(), noun = x => /^[A-ZÄÖÜ]/.test(x || ''), t = lc(w[i]);
  if (O_ADV.has(t) && (!i || !noun(w[i]) || lc(w[i - 1]) === 'heute')) return t === 'heute' && ['morgen', 'abend'].includes(lc(w[i + 1])) ? [2, 'x'] : [1, 'x'];
  if (O_PRO.has(t)) return [1, 's'];
  const pre = O_PRE.has(t); if (t === 'von' || !pre && !O_DET.test(t) || pre && /^(viel|spät|ihrem|ihren|ihrer)$/.test(lc(w[i + 1]))) return null;
  for (let j = i + 1; j < Math.min(w.length, i + 5); j++) { if (noun(w[j])) return /^(Seite|New|Herrn|Frau|Bayern)$/.test(w[j]) || /^(von|zehn|zwölf)$/.test(w[j + 1] || '') ? null : [j - i + 1, pre ? 'x' : 's']; if (j > i + 1 && O_DET.test(lc(w[j]))) return null; if (O_PRE.has(lc(w[j])) || O_ADV.has(lc(w[j])) || O_PRO.has(lc(w[j]))) return null; }
  return null;
}
function altOrder(given, right) {
  if (/[?,;:–]|[.!].*[.!]|(^| )(und|oder|entweder|weder|sowohl)( |$)/.test(right)) return false;
  const w = wordsOf(right), f = chunkAt(w, 0); if (!f) return false;
  const F = w.slice(0, f[0]), v = w[f[0]], R = w.slice(f[0] + 1); if (!v || /^[A-ZÄÖÜ]/.test(v)) return false;
  const g = norm(given), same = (...p) => norm(p.flat().join(' ')) === g;
  if (f[1] === 'x') { const c = chunkAt(R, 0); return !!c && c[1] === 's' && same(R.slice(0, c[0]), v, F, R.slice(c[0])); }
  if (/^(ich|du|er|wir|man)$/.test(R[0] || '')) return false; /* впереди стояло дополнение */
  for (let i = 0; i < R.length; i++) { const c = chunkAt(R, i); if (c && c[1] === 'x' && same(R.slice(i, i + c[0]), v, F, R.slice(0, i), R.slice(i + c[0]))) return true; }
  return false;
}
function exAnswer(given) {
  const s = session, e = s.ex[s.ei]; if (s.fb) return;
  let ok, how = 'exact', right = e.a, tip = '';
  if (given == null) { ok = false; given = '(не знаю)'; }
  else if (e.k === 'num') { given = given.trim(); if (!given) return; const nn = x => x.replace(/\s|€|euro/gi, '').replace(/[.,]/g, ':').replace(/^0+(?=\d)/, ''); ok = nn(given) === nn(e.a); }
  else if (e.k === 'type' || e.k === 'dict') { const j = judge(given, e.acc); if (!j) return; ok = j.ok; how = j.how; if (ok) tip = caseTip(given, e.a); else if (e.wid && isNoun(W[e.wid]) && (judge(given, [bare(e.a)]) || {}).ok) { ok = true; how = 'art'; } }
  else if (e.k === 'build') { ok = norm(given) === norm(e.a); if (!ok && altOrder(given, e.a)) { ok = true; how = 'order'; } }
  else ok = given === e.a;
  if (!e.retry) { s.total++; if (ok) s.first++; }
  if (e.wid && !e.retry) rate(e.wid, !ok ? 0 : how === 'typo' || how === 'art' ? 1 : 2);
  if (!ok && !e.retry) s.ex.push({...e, retry:true, opts:e.opts && shuffle(e.opts), tiles:e.tiles && shuffle(e.tiles)});
  if (e.pool) { if (!e.retry) poolHit(e.pkey, ok); } else if (!ok && !e.retry) toPool(e.pi);
  record(e.src, e.k === 'dict' || e.k === 'lis' || e.k === 'num' ? 'На слух: ' + e.say : e.q ? e.q + (e.ru && e.k === 'gap' ? ' (' + e.ru + ')' : '') : e.ru, given, right, ok);
  if (ok) { const pts = e.retry ? 3 : 10; s.earned += pts; earn(pts); }
  s.fb = {ok, right, how, given, tip};
  render(); if (e.k !== 'lis' && e.k !== 'num' && (e.k !== 'mc' || !e.say)) speak(e.k === 'gap' ? e.q.replace('___', e.a) : /[а-яё]/i.test(right) ? '' : right);
}
function exNext() {
  const s = session; s.fb = null; s.picked = []; s.ei++;
  if (s.ei < s.ex.length) { render(); announce(); return; }
  s.stage = 'done'; s.score = s.total ? pct(s.first, s.total) : 100;
  onFinish(s);
  const bonus = s.score >= 90 ? 20 : s.score >= 70 ? 10 : 5; s.earned += bonus;
  if (!s.free) { const p = S.lessons[s.l.id]; S.lessons[s.l.id] = {done:p ? p.done : Date.now(), last:Date.now(), score:s.score, best:Math.max(p ? p.best : 0, s.score), n:(p ? p.n : 0) + 1}; }
  earn(bonus); render(); scrollTo(0, 0);
}
function exView() {
  const s = session, e = s.ex[s.ei], fb = s.fb;
  let body = '';
  const optBtns = (opts, big) => `<div class="opts ${big ? 'big' : ''}">${opts.map((o, i) => { let c = ''; if (fb) { if (o === e.a) c = 'right'; else if (o === fb.given) c = 'wrong'; }
    return `<button class="opt ${c}" data-act="opt" data-i="${i}" ${fb ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
  if (e.k === 'mc') body = `<p class="task">${esc(e.sub)}</p><div class="qbig ${/[а-яё]/i.test(e.q) ? 'ru' : ''}">${esc(e.q)}${e.say ? sayBtn(e.say) : ''}</div>${optBtns(e.opts)}`;
  else if (e.k === 'gap') body = `<p class="task">Вставьте пропущенное слово</p><div class="qbig">${esc(e.q).replace('___', `<span class="gap">${fb ? esc(e.a) : '&nbsp;?&nbsp;'}</span>`)}</div>${e.ru ? `<p class="ru c">${esc(e.ru)}</p>` : ''}${optBtns(e.opts, true)}`;
  else if (e.k === 'build') body = `<p class="task">Соберите фразу</p><div class="qbig ru">${esc(e.ru)}</div>
    <div class="built">${s.picked.map((t, i) => `<button class="tile" data-act="unpick" data-i="${i}" ${fb ? 'disabled' : ''}>${esc(e.tiles[t])}</button>`).join('') || '<span class="ph">нажимайте на слова ниже</span>'}</div>
    <div class="tiles">${e.tiles.map((t, i) => `<button class="tile" data-act="pick" data-i="${i}" ${s.picked.includes(i) || fb ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>
    ${fb ? '' : '<div class="row"><button class="btn" data-act="check">Проверить</button></div>'}`;
  else if (EXV[e.k]) { const x = EXV[e.k](e, s, fb, optBtns); if (e.k === 'show' || e.k === 'spk') return x; body = x; }
  else body = `<p class="task">Напишите по-немецки${e.wid && isNoun(W[e.wid]) ? ' (с артиклем)' : ''}</p><div class="qbig ru">${esc(e.ru)}</div>
    <input id="inp" class="inp" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Можно ae, oe, ue, ss вместо умлаутов" ${fb ? `disabled value="${esc(fb.given)}"` : ''}>
    ${fb ? '' : `<div class="keys">${'ä ö ü ß Ä Ö Ü'.split(' ').map(k => `<button data-act="key" data-k="${k}">${k}</button>`).join('')}</div><div class="row"><button class="btn" data-act="check">Проверить</button><button class="btn ghost" data-act="idk">Не знаю</button></div>`}`;
  let fbk = '';
  if (fb) {
    const note = fb.ok ? (fb.how === 'uml' ? `Засчитано. С умлаутами пишется так: <b>${esc(fb.right)}</b>` : fb.how === 'art' ? `Слово верное, но учите сразу с артиклем: <b>${art(fb.right)}</b>` : fb.how === 'order' ? e.wid && W[e.wid].ex ? 'Так тоже верно. В примере порядок другой:' : `Так тоже верно. В примере: <b>${esc(fb.right)}</b>` : fb.how === 'typo' ? `Засчитано, но есть опечатка. Правильно: <b>${esc(fb.right)}</b>` : fb.tip || (e.k === 'build' || e.k === 'type' ? '' : ''))
      : `Правильно: <b>${esc(fb.right)}</b>${e.say && e.say !== fb.right ? ` <span class="heard">${esc(e.say)}</span>` : ''}${sayBtn(e.say ? e.say : e.k === 'gap' ? e.q.replace('___', e.a) : fb.right)}`;
    fbk = `<div class="fbk ${fb.ok ? 'good' : 'bad'}"><div><b>${fb.ok ? 'Richtig!' : 'Не совсем'}</b>${note ? `<p>${note}</p>` : ''}${e.wid && W[e.wid].ex ? `<p class="mut2">${esc(W[e.wid].ex)} — ${esc(W[e.wid].exr)}</p>` : fb && e.tr ? `<p class="mut2">${esc(e.tr)}</p>` : ''}${fb.ok ? '' : whyBtn(e)}${fb.ok && fb.tip && fb.how !== 'exact' ? `<p>${fb.tip}</p>` : ''}${!fb.ok && e.retry !== true ? '<p class="mut2">Это задание вернётся в конце.</p>' : ''}</div><button class="btn" data-act="weiter">Weiter</button></div>`;
  }
  return body + fbk;
}
SES.lesson = () => {
  const s = session, l = s.l;
  if (s.stage === 'intro') {
    const r = RD(l.id), plan = l.drills ? ['Объяснение', 'Шпаргалка', 'Упражнения'] : ['Фразы', 'Объяснение', ...(r.text ? ['Текст'] : []), 'Упражнения', ...(SC[l.id] ? ['Разговор'] : [])];
    return `<div class="ses">${bar(.02)}<div class="stitle">${icon(l.icon || 'grammatik')}<b>${esc(l.t)}</b><span>${esc(l.ru)} · Worum geht's?</span></div>
     <div class="card intro"><p>${r.intro}</p><p class="plan">${plan.map(x => `<span>${x}</span>`).join('<i>→</i>')}</p></div>
     <div class="tray"><button class="btn big" data-act="lstart">Los geht's!</button></div></div>`;
  }
  if (s.stage === 'read') return readView(s, RD(l.id), {bar:.42, icon:'woerter', t:'Lesen', sub:l.t + ' · текст', act:'practice', next:'К упражнениям', skip:'Пропустить вопросы → упражнения'});
  if (s.stage === 'learn') {
    const it = l.items[s.i], last = s.i === l.items.length - 1;
    return `<div class="ses">${bar(s.i / l.items.length * .35)}<div class="stitle">${icon(l.icon)}<b>${esc(l.t)}</b><span>${esc(l.ru)} · фраза ${s.i + 1} из ${l.items.length}</span></div>
     <div class="fc open">${it.u ? '<span class="tagn">нужно понимать на слух</span>' : ''}<div class="flt">${art(it.de)}</div>${sayBtn(it.de)}<hr><div class="fru">${esc(it.ru)}</div>${it.n ? `<p class="note">${esc(it.n)}</p>` : ''}</div>
     <div class="tray"><div class="row"><button class="btn ghost" data-act="lprev" ${s.i ? '' : 'disabled'}>Назад</button><button class="btn" data-act="lnext">${last ? 'К объяснению' : 'Дальше'}</button></div></div></div>`;
  }
  if (s.stage === 'expl') return xView(s.x, 'объяснение', 'К шпаргалке');
  if (s.stage === 'rule') {
    const g = ruleOf(l);
    return `<div class="ses">${bar(l.drills ? .1 : .4)}<div class="stitle">${icon('grammatik')}<b>${esc(g.t)}</b><span>${esc(g.ru)}</span></div>
     <div class="card rb">${g.html}${XPL[g.id] ? '<button class="btn ghost sm" data-act="xagain">Объяснить по шагам ещё раз</button>' : ''}</div><div class="tray">${!l.drills && RD(l.id).text ? '<button class="btn big" data-act="lread">Дальше: текст для чтения</button>' : '<button class="btn big" data-act="practice">К упражнениям</button>'}</div></div>`;
  }
  if (s.stage === 'practice') return `<div class="ses">${bar((s.free ? 0 : .45) + (s.free ? 1 : .55) * s.ei / s.ex.length)}<div class="stitle">${icon(s.free ? 'grid' : l.icon)}<b>${esc(l.t)}</b><span>задание ${Math.min(s.ei + 1, s.ex.length)} из ${s.ex.length}</span></div><div class="ex">${exView()}</div></div>`;
  const sc = !s.free && SC[l.id];
  return `<div class="ses">${bar(1)}<div class="tray fin"><div class="bigscore">${s.score}%</div><p><b>${s.endT || (s.free ? 'Тренировка завершена!' : 'Урок пройден!')}</b> С первой попытки: ${s.first} из ${s.total}. Искр: +${s.earned}</p>${s.free === 'pool' ? `<p class="mut">${poolList().length ? 'В списке ошибок осталось: ' + poolList().length + '. Фраза уходит после двух верных ответов подряд.' : 'Список ошибок пуст. Sehr gut!'}</p>` : ''}
   <div class="row c">${sc ? `<button class="btn" data-act="scene" data-id="${l.id}">Разговор: ${esc(SC[l.id].t)}</button>` : ''}
   ${s.free && (s.free !== 'pool' || poolList().length) ? `<button class="btn" data-act="${C.drills[s.free] ? 'drill' : s.free.split(':')[0]}" data-id="${esc(s.free.split(':')[1] || s.free)}" data-topic="${esc(s.topic || '')}">${s.free === 'daily' || s.free === 'words' ? 'Ещё порцию' : 'Ещё раз'}</button>` : ''}
   <button class="btn ghost" data-act="close">${sc ? 'Позже' : 'Готово'}</button></div></div></div>`;
};

/* разговор */
function startScene(id) {
  const sc = SC[id];
  session = {type:'scene', sc, i:-1, log:[], mist:0, earned:0, done:false, mode:'tiles', picked:[], tiles:[], first:true, hint:0, failed:false};
  stepScene();
}
function stepScene() {
  const s = session; s.i++;
  const st = s.sc.steps[s.i];
  if (!st) {
    s.done = true; const n = s.mist === 0 ? 3 : s.mist <= 2 ? 2 : 1; s.stars = n;
    const p = S.scenes[s.sc.id]; S.scenes[s.sc.id] = {stars:Math.max(p ? p.stars : 0, n), last:n, mist:s.mist, t:Date.now()};
    s.earned += n * 5; earn(n * 5); render(); return;
  }
  s.first = true; s.hint = 0; s.failed = false;
  s.log.push({who:'npc', de:st.npc, ru:st.ru});
  const sample = fillSample(st, st.say[0]);
  const w = []; const has = x => w.some(y => y.toLowerCase() === x.toLowerCase());
  wordsOf(sample).forEach(x => { if (!has(x)) w.push(x); });
  (st.dis || []).forEach(x => { if (!has(x)) w.push(x); });
  s.tiles = shuffle(w); s.picked = [];
  render(); if (!/^[(…]/.test(st.npc)) speak(st.npc);
}
const fillSample = (st, v) => v.replace(/\*/g, st.fill || S.name || 'Daniil');
function sfail(input) {
  const s = session; if (s.first) { const st = s.sc.steps[s.i]; toPool({k:'say', de:fillSample(st, st.say[0]), ru:st.task, acc:st.say}); s.mist++; record('s:' + s.sc.id, s.sc.steps[s.i].task, input, fillSample(s.sc.steps[s.i], s.sc.steps[s.i].say[0]), false); }
  s.first = false; s.picked = [];
}
function scheck(input) {
  const s = session, st = s.sc.steps[s.i];
  if (!norm(input)) return;
  const j = judge(input, st.say);
  if (!j.ok || j.how !== 'exact') for (const e of st.err || []) if (e.re.test(norm(input)) || e.re.test(loose(input))) { sfail(input); s.log.push({who:'sys', cls:'bad', html:`<b>Не совсем.</b> ${e.tip}`}); return render(); }
  if (!j.ok) { sfail(input); s.log.push({who:'sys', cls:'bad', html:j.near ? `<b>Почти!</b> Сравните: ${esc(fillSample(st, j.v.replace(/…/g, '*')))}` : 'Не понял(а) ответ. Попробуйте ещё раз или нажмите «Подсказка».'}); return render(); }
  const pts = s.first ? 10 : 3; s.earned += pts;
  if (s.first) record('s:' + s.sc.id, st.task, input, j.v, true);
  s.log.push({who:'me', de:j.v});
  if (j.how === 'uml') s.log.push({who:'sys', cls:'good', html:`Верно! С умлаутами: <b>${esc(j.v)}</b>`});
  if (j.how === 'typo') s.log.push({who:'sys', cls:'good', html:`Засчитано, проверьте написание: <b>${esc(j.v)}</b>`});
  const ct = j.how === 'exact' && caseTip(input, j.v); if (ct) s.log.push({who:'sys', cls:'good', html:ct});
  earn(pts); stepScene();
}
SES.scene = () => {
  const s = session, sc = s.sc;
  const chat = s.log.map(m => {
    if (m.who === 'sys') return `<div class="sys ${m.cls || ''}">${m.html}</div>`;
    const npc = m.who === 'npc';
    return `<div class="msg ${npc ? 'npc' : 'me'}">${npc ? `<div class="who"><span>${esc(sc.who)}</span>${/^[(…]/.test(m.de) ? '' : sayBtn(m.de)}</div>` : ''}<div class="de2">${npc ? tapText(m.de) : esc(m.de)}</div>${npc && S.showRu && m.ru ? `<div class="ru">${esc(m.ru)}</div>` : ''}</div>`; }).join('');
  let tray;
  if (s.done) {
    const i = C.scenes.indexOf(sc), nx = C.scenes[(i + 1) % C.scenes.length];
    tray = `<div class="tray fin"><div class="bigstars">${stars(s.stars)}</div><p><b>Разговор окончен!</b> Ошибок: ${s.mist}. Искр: +${s.earned}</p>
      <div class="row c"><button class="btn ghost" data-act="scene" data-id="${sc.id}">Ещё раз</button><button class="btn" data-act="close">Готово</button></div></div>`;
  } else {
    const st = sc.steps[s.i];
    const body = s.mode === 'tiles'
      ? `<div class="built">${s.picked.map((t, i) => `<button class="tile" data-act="unpick" data-i="${i}">${esc(s.tiles[t])}</button>`).join('') || '<span class="ph">соберите ответ из слов</span>'}</div>
         <div class="tiles">${s.tiles.map((t, i) => `<button class="tile" data-act="pick" data-i="${i}" ${s.picked.includes(i) ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>`
      : `<input id="inp" class="inp" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Пишите по-немецки">
         <div class="keys">${'ä ö ü ß'.split(' ').map(k => `<button data-act="key" data-k="${k}">${k}</button>`).join('')}${SR ? `<button data-act="dictate" class="mic" aria-label="Сказать голосом">${icon('mic')}</button>` : ''}</div>`;
    const hint = s.hint ? `<p class="hint">Подсказка: ${esc(s.hint === 1 ? wordsOf(fillSample(st, st.say[0])).slice(0, 2).join(' ') + ' …' : fillSample(st, st.say[0]))}</p>` : '';
    tray = `<div class="tray"><p class="task">${esc(st.task)}</p>
      <div class="seg"><button data-act="mode" data-m="tiles" aria-pressed="${s.mode === 'tiles'}">Из слов</button><button data-act="mode" data-m="write" aria-pressed="${s.mode === 'write'}">Написать</button></div>
      ${body}${hint}<div class="row"><button class="btn" data-act="check">Проверить</button><button class="btn ghost" data-act="hint">Подсказка</button></div></div>`;
  }
  return `<div class="ses">${bar(s.done ? 1 : s.i / sc.steps.length)}<div class="stitle">${icon(sc.icon)}<b>${esc(sc.t)}</b><span>${esc(sc.ru)}</span></div><div class="chat" id="chat">${chat}</div>${tray}</div>`;
};

/* слова */
function startWords(topic) {
  const due = shuffle(dueIds().filter(id => !topic || W[id].topic === topic)).slice(0, 30);
  const fresh = freshIds(topic ? Math.max(newLeft(), 6) : newLeft(), topic);
  const q = [...due, ...fresh];
  if (!q.length) { toast(topic ? 'В этой теме всё повторено' : 'На сегодня всё. Возвращайтесь завтра!'); return; }
  session = {type:'words', q, total:q.length, i:0, flip:false, earned:0, fresh:new Set(fresh)};
  render();
}
SES.words = () => {
  const s = session;
  if (s.i >= s.q.length) return `<div class="ses">${bar(1)}<div class="tray fin"><p><b>Готово!</b> Карточек: ${s.total}. Искр: +${s.earned}</p><div class="row c"><button class="btn" data-act="close">К словам</button></div></div></div>`;
  const w = W[s.q[s.i]], c = S.cards[w.id], isNew = !c;
  const deFirst = isNew || c.reps % 2 === 0;
  const front = deFirst ? `<div class="flt">${art(w.de)}</div>` : `<div class="fru">${esc(w.ru)}</div>`;
  const back = deFirst ? `<div class="fru">${esc(w.ru)}</div>` : `<div class="flt">${art(w.de)}</div>`;
  return `<div class="ses">${bar(s.i / s.q.length)}
   <div class="fc ${s.flip ? 'open' : ''}">${isNew ? '<span class="tagn">новое слово</span>' : ''}<p class="mut">${deFirst ? 'Что это значит?' : 'Как это по-немецки? Вспомните и артикль.'}</p>${front}${deFirst ? sayBtn(w.de) : ''}
    ${s.flip ? `<hr>${back}${deFirst ? '' : sayBtn(w.de)}${wordExtra(w)}` : ''}</div>
   <div class="tray">${s.flip
     ? `<p class="task">Насколько легко вспомнили?</p><div class="rate"><button data-act="rate" data-g="0">Не помню</button><button data-act="rate" data-g="1">С трудом</button><button data-act="rate" data-g="2">Помню</button><button data-act="rate" data-g="3">Легко</button></div>`
     : `<button class="btn big" data-act="flip">Показать ответ</button>`}</div></div>`;
};

/* игра на артикли */
function startArt() { session = {type:'art', q:artPick(), i:0, ok:0, fb:null, run:0, earned:0}; render(); }
SES.art = () => {
  const s = session;
  if (s.i >= s.q.length) return `<div class="ses">${bar(1)}<div class="tray fin"><div class="bigscore">${s.ok}/15</div><p><b>${s.ok >= 13 ? 'Ausgezeichnet!' : s.ok >= 10 ? 'Gut gemacht!' : 'Weiter üben!'}</b> Лучший результат: ${S.art.best}/15. Искр: +${s.earned}</p>
    <div class="row c"><button class="btn" data-act="art">Ещё раз</button><button class="btn ghost" data-act="close">Готово</button></div></div></div>`;
  const w = s.q[s.i], [a, ...rest] = w.de.split(' '), noun = rest.join(' '), fb = s.fb;
  return `<div class="ses">${bar(s.i / s.q.length)}<div class="stitle">${icon('grid')}<b>der, die или das?</b><span>${s.i + 1} из 15 · верно ${s.ok}${s.run >= 3 ? ` · серия ${s.run}` : ''}</span></div>
   <div class="fc open"><div class="flt">${fb ? `<span class="a-${a}">${a}</span> ` : '<span class="gap">&nbsp;?&nbsp;</span> '}${esc(noun)}</div>${fb ? sayBtn(w.de) : ''}<hr><div class="fru">${esc(w.ru)}</div></div>
   <div class="tray"><div class="artb">${['der', 'die', 'das'].map(x => `<button class="ab a-${x}b ${fb && x === a ? 'right' : fb && x === fb.given ? 'wrong' : ''}" data-act="artans" data-a="${x}" ${fb ? 'disabled' : ''}>${x}</button>`).join('')}</div>
   ${fb ? `<div class="fbk ${fb.ok ? 'good' : 'bad'}"><div><b>${fb.ok ? 'Richtig!' : 'Нет: ' + esc(w.de)}</b></div><button class="btn" data-act="artnext">Weiter</button></div>` : ''}</div></div>`;
};

/* ---------- действия ---------- */
const ACT = {
  role(el) { role = el.dataset.r; lsSet(ROLE, role); if (role === 'student') { location.hash = '#heute'; syncAll(); } render(); scrollTo(0, 0); },
  tjoin() { const c = cleanCode(document.getElementById('tcin').value); if (!okCode(c)) { toast('Код — это 16 букв и цифр'); return; } lsSet(TCODE, c); T.code = ''; render(); },
  dstart() { if (syncOn() || S.t) { ACT.role({dataset:{r:'student'}}); } else { djoin = true; render(); } },
  dnew() { djoin = false; role = 'student'; lsSet(ROLE, role); newCode(); location.hash = '#heute'; render(); scrollTo(0, 0); },
  djoin() { const c = cleanCode(document.getElementById('codein').value); if (!okCode(c)) { toast('Код — это 16 букв и цифр, например ABCD-EFGH-JKLM-NPQR'); return; } djoin = false; role = 'student'; lsSet(ROLE, role); location.hash = '#heute'; setCode(c, false); render(); },
  tleave() { djoin = false; role = ''; lsSet(ROLE, null); lsSet(TCODE, null); T.code = ''; T.data = null; session = null; history.replaceState(null, '', location.pathname); render(); scrollTo(0, 0); },
  trefresh() { if (T.code) teacherLoad(); },
  tpreview() { location.hash = '#t=' + fmtCode(code); },
  go(el) { wordsTopic = ''; if (location.hash === '#' + el.dataset.r) { session = null; render(); } else location.hash = '#' + el.dataset.r; scrollTo(0, 0); },
  say(el) { speak(el.dataset.t, el.dataset.slow); },
  ai() { copyAI(S); },
  tai() { if (T.data) copyAI(T.data); },
  close() { stopAudio(); closePop(); const b = session && session.back; session = b || null; render(); scrollTo(0, b && b.y || 0); },
  lesson(el) { startLesson(el.dataset.id); },
  lnext() { const s = session; if (s.i < s.l.items.length - 1) { s.i++; render(); speak(s.l.items[s.i].de); } else toRule(s); },
  lprev() { const s = session; if (s.i > 0) { s.i--; render(); } },
  practice() { startPractice(); },
  lstart() { const s = session; if (s.l.drills) return toRule(s); s.stage = 'learn'; render(); scrollTo(0, 0); speak(s.l.items[0].de); },
  lread() { session.stage = 'read'; render(); scrollTo(0, 0); },
  opt(el) { const e = session.ex[session.ei]; exAnswer(e.opts[+el.dataset.i]); },
  pick(el) { const s = session, i = +el.dataset.i; if (s.type === 'scene') { s.picked.push(i); } else if (!s.picked.includes(i)) s.picked.push(i); render(); },
  unpick(el) { session.picked.splice(+el.dataset.i, 1); render(); },
  check() {
    const s = session;
    if (s.type === 'scene') {
      const v = s.mode === 'tiles' ? s.picked.map(i => s.tiles[i]).join(' ') : (document.getElementById('inp') || {}).value || '';
      scheck(v); return;
    }
    const e = s.ex[s.ei];
    if (e.k === 'build') { if (!s.picked.length) return; exAnswer(s.picked.map(i => e.tiles[i]).join(' ')); }
    else exAnswer((document.getElementById('inp') || {}).value || '');
  },
  weiter() { exNext(); scrollTo(0, 0); },
  key(el) { const i = document.getElementById('inp'); if (!i) return; const p = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, p) + el.dataset.k + i.value.slice(i.selectionEnd ?? p); i.focus(); i.setSelectionRange(p + 1, p + 1); },
  scene(el) { startScene(el.dataset.id); scrollTo(0, 0); },
  mode(el) { session.mode = el.dataset.m; session.picked = []; render(); },
  hint() { const s = session; if (s.hint < 2) { s.hint++; if (s.first) { s.mist++; s.first = false; } } render(); },
  words(el) { startSmart(el.dataset.topic || ''); },
  cards(el) { startWords(el.dataset.topic || ''); },
  topic(el) { wordsTopic = el.dataset.id; render(); scrollTo(0, 0); },
  flip() { session.flip = true; render(); },
  rate(el) {
    const s = session, id = s.q[s.i], g = +el.dataset.g;
    rate(id, g); if (g === 0) { s.q.push(id); toPool({k:'say', de:W[id].de, ru:W[id].ru}); record('w', W[id].ru, '(не вспомнил)', W[id].de, false); }
    const pts = g ? 2 : 1; s.earned += pts; earn(pts);
    s.i++; s.flip = false; render();
  },
  art() { startArt(); scrollTo(0, 0); },
  artans(el) {
    const s = session, w = s.q[s.i], a = w.de.split(' ')[0], g = el.dataset.a, ok = g === a;
    if (ok) { s.ok++; s.run++; const pts = s.run >= 5 ? 4 : 2; s.earned += pts; earn(pts); record('a', w.de, g, w.de, true); }
    else { s.run = 0; S.art.miss[w.de] = (S.art.miss[w.de] || 0) + 1; toPool({k:'art', de:w.de, ru:w.ru}); record('a', w.de.split(' ').slice(1).join(' ') + ' (' + w.ru + ')', g, w.de, false); }
    s.fb = {ok, given:g}; render(); speak(w.de);
  },
  artnext() { const s = session; s.fb = null; s.i++; if (s.i >= s.q.length) { S.art.best = Math.max(S.art.best, s.ok); save(); } render(); },
  drill(el) { startDrill(el.dataset.id); },
  mix() { startDrill('mix'); },
  pool() { startPool(); },
  saveset() {
    S.name = document.getElementById('nm').value.trim().slice(0, 30) || 'Daniil';
    S.goal = +document.getElementById('goal').value; S.newPerDay = +document.getElementById('npd').value; S.showRu = document.getElementById('sr').checked; S.rate = +document.getElementById('vr').value; S.ret = +document.getElementById('rt').value;
    save(); toast('Сохранено'); render();
  },
  syncnew() { newCode(); },
  syncjoin() { setCode(document.getElementById('codein').value, false); },
  syncnow() { syncAll(true); },
  syncoff() { if (!offArm) { offArm = true; render(); setTimeout(() => { offArm = false; }, 4000); return; } offArm = false; code = ''; lsSet(CODE, null); toast('Синхронизация отключена на этом устройстве'); render(); },
  async share() {
    const url = teacherLink(), text = `Мой прогресс в немецком (Funke): ${url}`;
    if (navigator.share) { try { await navigator.share({title:'Funke — мой прогресс', text:'Мой прогресс в немецком', url}); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text); toast('Ссылка скопирована — отправьте её Алине'); } catch (e) { prompt('Скопируйте ссылку:', url); }
  },
  async bkcopy() { const t = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); try { await navigator.clipboard.writeText(t); toast('Скопировано'); } catch (e) { document.getElementById('bk').value = t; toast('Скопируйте текст из поля'); } },
  restore() { try { const o = JSON.parse(decodeURIComponent(escape(atob(document.getElementById('bk').value.trim())))); if (!o || typeof o !== 'object' || !o.days) throw 0; S = Object.assign(blank(), o); save(); toast('Прогресс восстановлен'); render(); } catch (e) { toast('Не получилось прочитать код'); } },
  reset() { if (!resetArm) { resetArm = true; render(); setTimeout(() => { resetArm = false; }, 4000); return; } resetArm = false; S = blank(); save(); toast('Начинаем заново'); render(); }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
  const a = ACT[el.dataset.act]; if (!a) return;
  if (session || el.dataset.act === 'lesson') tick();
  a(el);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'inp') { e.preventDefault(); ACT.check(); }
  else if (e.target.id === 'tcin') ACT.tjoin();
  else if (e.target.id === 'codein' && djoin) ACT.djoin();
  else if (session && session.fb && !e.target.closest('button')) { e.preventDefault(); session.type === 'art' ? ACT.artnext() : ACT.weiter(); }
  else if (e.target.id === 'wq') e.target.blur();
});

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
/* запуск — в конце plus.js */
