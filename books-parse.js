/* Funke — разбор книг из books-1.js и books-2.js (формат описан в books-1.js). */
(function () {
  /* служебные слова: перевод по умолчанию; пустой — под словом ничего не пишем */
  const D = {}; 'der=;die=;das=;den=;dem=;des=;ein=;eine=;einen=;einem=;einer=;eines=;ich=я;du=ты;er=он;wir=мы;mich=меня;dich=тебя;mir=мне;dir=тебе;uns=нас;ihn=его;ihm=ему;ihnen=им;und=и;oder=или;aber=но;nicht=не;ist=(есть);sind=(есть);hat=;haben=;habe=;hast=;hatte=;hatten=;war=;waren=;in=в;im=в;ins=в;mit=с;zu=;sehr=очень;so=так;da=тут;dann=потом;nun=теперь;auch=тоже;noch=ещё;schon=уже;nur=только;dass=что;weil=потому что;wenn=если;als=когда;wie=как;wo=где;was=что;wer=кто;hier=здесь;dort=там;immer=всегда;jetzt=сейчас;man=(люди);sich=-ся;es=это;das ist=это;ganz=совсем;gar=совсем;ja=да;doch=же;denn=ведь;durch=через;vor=перед;oh=о;herr=господин;für=;an=на;daran=на этом;wieder=снова;etwas=что-то;bin=(есть);bist=(есть);geht=идёт;machte=сделал;machten=сделали;eben=как раз;ab=прочь'.split(';').forEach(x => { const i = x.indexOf('='); D[x.slice(0, i)] = x.slice(i + 1); });
  const TOK = /([A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß’]*(?:-[A-Za-zÄÖÜäöüß]+)*-?|’s)(?:=([^\s.,!?;:“”„«»—‘‚|]+))?/g;
  const warn = []; let VAR = {};
  const words = t => ' ' + t.toLowerCase().replace(/[^а-яё-]+/g, ' ') + ' ';
/* частые слова: род и лицо берём из перевода фразы, иначе первый вариант */
  const GV = {}; 'kann=может,могу,можешь,можем,умеет;konnte=мог,могла,могло,могли;muss=должен,должна,должно,должны,надо;musst=должен,должна;allein=один,одна,одни;arm=бедный,бедная,беден,бедна;gut=хорошо,хороший,хорошая,хорошее,добрая,добра,доброй;alt=старый,старая,старое,старые,стар,стара;jung=молодой,молодая,юная,юной'.split(';').forEach(x => { const [k, v] = x.split('='); GV[k] = v.split(','); });
  /* из нескольких переводов слова берём тот, что стоит в переводе фразы; если слово повторяется — по порядку */
  function best(k, ru, n) {
    const v = [...new Set([...(VAR[k] || []), ...(GV[k] || [])])]; if (v.length < 2) return ''; const r = words(ru);
    const f = v.map(g => [r.indexOf(' ' + g.toLowerCase() + ' '), g]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]);
    return f.length ? f[Math.min(n, f.length - 1)][1] : '';
  }
  /* строка → части: строка (пробел, знак) или слово {w, g: перевод, l: лемма, p: приставка} */
  function line(raw, mem, where, ru) {
    const out = []; const seen = {}; let last = 0, m, lem = ''; TOK.lastIndex = 0;
    while ((m = TOK.exec(raw))) {
      if (m.index > last) out.push(raw.slice(last, m.index)); last = TOK.lastIndex;
      const w = m[1], k = w.toLowerCase(), t = {w}, n = seen[k] = k in seen ? seen[k] + 1 : 0; let g = m[2];
      if (g === undefined) { if (k in D) g = D[k]; else if (k in mem || GV[k]) {
          const x = best(k, ru, n); g = x || (GV[k] ? (/^(kann)$/.test(k) && /\bich\b/i.test(raw) ? 'могу' : GV[k][0]) : mem[k]);
          if (!x && !GV[k] && (VAR[k] || []).length > 1) warn.push([where, w, 'выбор: ' + g + ' || ' + ru]);
        }
        else { g = ''; warn.push([where, w, 'нет перевода']); } }
      else {
        const i = g.indexOf('/'); if (i > 0) { t.l = lem = g.slice(i + 1); g = g.slice(0, i); }
        if (g === '+') { t.p = 1; t.l = lem; g = ''; if (!lem) warn.push([where, w, 'приставка без глагола']); }
        else { g = g === '0' ? '' : g.replace(/_/g, ' '); if (!(k in D)) mem[k] = g; }
      }
      if (g) t.g = g; out.push(t);
    }
    if (last < raw.length) out.push(raw.slice(last));
    return out;
  }
  function parse(src) {
    const L = src.trim().split('\n'), h = L[0].slice(2).split('|');
    const b = {id:h[0], t:h[1], ru:h[2], au:h[3], kind:h[4], about:h[5], ch:[]}, mem = {}; let c = null, bl = null;
    VAR = {}; L.filter(s => /^[123] /.test(s)).forEach(s => { for (const m of s.slice(2).split(' || ')[0].matchAll(TOK)) if (m[2]) { const k = m[1].toLowerCase(), g = m[2].replace(/\/.*/, '').replace(/_/g, ' '); if (g !== '0' && g !== '+' && !(k in D)) { const a = VAR[k] || (VAR[k] = []); if (!a.includes(g)) a.push(g); } } });
    for (const s of L.slice(1)) {
      const x = s.slice(2).trim();
      if (s.startsWith('## ')) { const [t, ru] = s.slice(3).split('|'); c = {t, ru, bl:[], q:[]}; b.ch.push(c); }
      else if (s.startsWith('---')) { bl = {1:[], 2:[], 3:[]}; c.bl.push(bl); }
      else if (/^[123] /.test(s)) { const [de, ru] = x.split(' || '); if (!ru) warn.push([b.id, x, 'нет перевода фразы']); const p = line(de, mem, b.id + ' ' + s[0], ru || ''); bl[s[0]].push({p, ru:ru || '', de:p.map(y => y.w || y).join('')}); }
      else if (s.startsWith('? ')) { const [q, v, e] = x.split('|'); c.q.push([q, v === '1', e]); }
      else if (s.trim()) warn.push([b.id, s, 'непонятная строка']);
    }
    return b;
  }
  window.LIB = (window.BOOKS || []).map(parse); window.LIBWARN = warn; window.LDEF = D; window.LPARSE = parse; window.BOOKS = null;
})();
