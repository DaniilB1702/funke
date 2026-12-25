/* Funke — уровень A2: 9 тем грамматики и 8 разговорных уроков с текстами и сценами. */
(function (C) {
const d = s => `<span class="de">${s}</span>`;
const G = (id, t, ru, html) => C.grammar.push({id, t, ru, html});
/* упражнения: [фраза с ___, ответ, другие варианты через |, перевод] или [собрать фразу, перевод] */
const D = (id, t, rows) => { C.drills[id] = {t, items:rows.map(r => r.length === 2 ? {b:r[0], ru:r[1]} : {q:r[0], a:r[1], o:[r[1], ...r[2].split('|')], ru:r[3]})}; };
const L = (id, t, ru, icon, rule, items) => C.lessons.push({id, t, ru, icon, rule, items:items.map(x => { const o = {de:x[0], ru:x[1]}; if (x[2]) o.n = x[2]; if (x[3]) o.u = 1; return o; })});
const GL = (id, t, ru, key) => C.lessons.push({id, t, ru, icon:'grid', drills:key, rule:key});
const SCN = (id, t, ru, who, icon, steps) => C.scenes.push({id, t, ru, who, icon, steps:steps.map(s => ({npc:s[0], ru:s[1], task:s[2], say:s[3], dis:s[4].split('|'), err:s[5] ? [{re:s[5][0], tip:s[5][1]}] : []}))});
const R = (id, intro, text, q) => { window.READ[id] = text ? {intro, text, q} : {intro}; };

C.chapters.push(
 {t:'Schritt zu A2', ru:'A2: объясняем и сравниваем', lessons:['g-weil', 'nachbarn', 'g-komparativ', 'reklamation', 'g-wechsel']},
 {t:'Mein Leben', ru:'A2: чувства, планы, работа', lessons:['g-reflexiv', 'bewerbung', 'g-wenn', 'weihnachten', 'g-konjunktiv']},
 {t:'Unter Leuten', ru:'A2: мнения и истории', lessons:['hotel', 'g-adjektiv', 'meinung', 'g-relativ', 'werkstatt', 'g-zu', 'freunde']}
);

/* ---------- грамматика ---------- */
GL('g-weil', 'weil und dass', 'Придаточные: «потому что», «что»', 'weil');
G('weil', 'weil, dass', 'Глагол уходит в конец', `
<p>После ${d('weil')} (потому что), ${d('dass')} (что), ${d('ob')} (ли), ${d('obwohl')} (хотя) спрягаемый глагол стоит <b>в самом конце</b>. Перед союзом всегда запятая.</p>
<table><tr><th>Два предложения</th><th>Одно</th></tr>
<tr><td>Ich bleibe zu Hause. Ich <b>bin</b> krank.</td><td>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</td></tr>
<tr><td>Ich glaube: Er <b>kommt</b> heute.</td><td>Ich glaube, <b>dass</b> er heute <b>kommt</b>.</td></tr>
<tr><td>Ich <b>muss</b> arbeiten.</td><td>…, weil ich arbeiten <b>muss</b>.</td></tr>
<tr><td>Ich <b>habe</b> gelernt.</td><td>…, weil ich gelernt <b>habe</b>.</td></tr></table>
<p>Отделяемая приставка в конце снова срастается с глаголом: ${d('…, weil ich früh <b>aufstehe</b>.')}</p>
<p>А вот ${d('denn')} тоже значит «потому что», но порядок слов не меняет: ${d('…, denn ich <b>bin</b> krank.')}</p>`);
D('weil', 'weil, dass, ob', [
 ['Ich lerne Deutsch, weil ich in Berlin ___.', 'wohne', 'wohnen|gewohnt|wohnt', 'Я учу немецкий, потому что живу в Берлине.'],
 ['Er kommt nicht, ___ er krank ist.', 'weil', 'dass|denn|ob', 'Он не придёт, потому что болен.'],
 ['Er kommt nicht, ___ er ist krank.', 'denn', 'weil|dass|ob', 'Он не придёт, потому что болен. (Глагол на втором месте!)'],
 ['Ich glaube, ___ das richtig ist.', 'dass', 'weil|ob|denn', 'Я думаю, что это правильно.'],
 ['Weißt du, ___ der Laden offen ist?', 'ob', 'dass|weil|denn', 'Ты знаешь, открыт ли магазин?'],
 ['Sie geht spazieren, ___ es regnet.', 'obwohl', 'dass|ob|denn', 'Она идёт гулять, хотя идёт дождь.'],
 ['Ich bin müde, weil ich schlecht geschlafen ___.', 'habe', 'bin|hat|haben', 'Я устал, потому что плохо спал.'],
 ['Schade, dass du nicht kommen ___.', 'kannst', 'kann|können|konnten', 'Жаль, что ты не можешь прийти.'],
 ['Er sagt, dass er um acht ___.', 'anruft', 'ruft an|anrufen|angerufen', 'Он говорит, что позвонит в восемь.'],
 ['Ich freue mich, weil ich Urlaub habe', 'Я рад, потому что у меня отпуск.'],
 ['Ich weiß nicht, ob er Zeit hat', 'Я не знаю, есть ли у него время.'],
 ['Er sagt, dass er morgen kommt', 'Он говорит, что придёт завтра.'],
 ['Sie lernt viel, weil sie eine Prüfung hat', 'Она много учится, потому что у неё экзамен.'],
 ['Ich denke, dass du recht hast', 'Я думаю, что ты прав.']]);
R('g-weil', 'До сих пор вы говорили короткими фразами. Теперь учимся <b>объяснять</b>: «я не приду, потому что болею», «я думаю, что…». Это главный шаг от A1 к A2. Правило одно: после <i>weil</i> и <i>dass</i> глагол терпеливо ждёт до самого конца.');

GL('g-komparativ', 'Komparativ', 'Сравнения: больше, лучше, самый', 'komparativ');
G('komparativ', 'Komparativ und Superlativ', 'Степени сравнения', `
<p>Сравнительная степень: <b>+er</b>. Превосходная: <b>am …sten</b>. Слова «более» в немецком нет.</p>
<table><tr><th></th><th>-er</th><th>am -sten</th></tr>
<tr><td>schnell</td><td>schneller</td><td>am schnellsten</td></tr>
<tr><td>alt</td><td><b>ä</b>lter</td><td>am <b>ä</b>ltesten</td></tr>
<tr><td>groß</td><td>gr<b>ö</b>ßer</td><td>am größten</td></tr>
<tr><td>teuer</td><td>teurer</td><td>am teuersten</td></tr></table>
<p>Короткие слова с a, o, u обычно получают умлаут: alt, jung, kalt, warm, lang, kurz, groß, stark.</p>
<p><b>Запомнить:</b> gut → <b>besser</b> → am besten; viel → <b>mehr</b> → am meisten; gern → <b>lieber</b> → am liebsten; hoch → <b>höher</b> → am höchsten.</p>
<p>«Чем» — ${d('als')}: ${d('Berlin ist größer <b>als</b> Bonn.')} «Такой же, как» — ${d('so … wie')}: ${d('Ich bin <b>so</b> alt <b>wie</b> du.')}</p>`);
D('komparativ', 'Сравнения', [
 ['Der Zug ist ___ als der Bus.', 'schneller', 'schnell|mehr schnell|am schnellsten', 'Поезд быстрее автобуса.'],
 ['Mein Bruder ist ___ als ich.', 'älter', 'alter|alt|am ältesten', 'Мой брат старше меня.'],
 ['Berlin ist größer ___ München.', 'als', 'wie|dann|so', 'Берлин больше Мюнхена.'],
 ['Er ist so groß ___ sein Vater.', 'wie', 'als|dass|so', 'Он такого же роста, как отец.'],
 ['Dieses Café ist ___ als das andere.', 'besser', 'guter|gut|am besten', 'Это кафе лучше другого.'],
 ['Ich trinke ___ Tee als Kaffee.', 'lieber', 'gerner|gern|am liebsten', 'Я больше люблю чай, чем кофе.'],
 ['Du arbeitest ___ als ich.', 'mehr', 'vieler|viel|am meisten', 'Ты работаешь больше меня.'],
 ['Im Juli ist es ___ wärmsten.', 'am', 'als|der|im', 'В июле теплее всего.'],
 ['Die Zugspitze ist ___ als der Brocken.', 'höher', 'hocher|hoch|am höchsten', 'Цугшпитце выше Броккена.'],
 ['Welches Essen magst du am ___?', 'liebsten', 'lieber|gern|besser', 'Какую еду ты любишь больше всего?'],
 ['Heute ist es kälter als gestern', 'Сегодня холоднее, чем вчера.'],
 ['Das Hotel ist teurer als die Wohnung', 'Гостиница дороже квартиры.'],
 ['Meine Schwester ist jünger als ich', 'Моя сестра младше меня.'],
 ['Ich fahre lieber mit dem Fahrrad', 'Я больше люблю ездить на велосипеде.']]);
R('g-komparativ', 'Что дешевле? Где лучше? Кто старше? Сравнивать приходится каждый день. В немецком это проще, чем кажется: добавляем <b>-er</b> и слово <i>als</i>. Отдельно запомним четыре неправильных слова: они же и самые частые.');

GL('g-wechsel', 'Wo oder wohin?', 'Предлоги места: in, an, auf…', 'wechsel');
G('wechsel', 'Wechselpräpositionen', 'Где? — Dativ. Куда? — Akkusativ', `
<p>Девять предлогов (${d('in, an, auf, über, unter, vor, hinter, neben, zwischen')}) работают с двумя падежами. Решает вопрос:</p>
<table><tr><th>Wo? Где? → Dativ</th><th>Wohin? Куда? → Akkusativ</th></tr>
<tr><td>Ich bin <b>im</b> Park. (in dem)</td><td>Ich gehe <b>in den</b> Park.</td></tr>
<tr><td>Sie ist <b>in der</b> Küche.</td><td>Sie geht <b>in die</b> Küche.</td></tr>
<tr><td>Das Buch liegt <b>auf dem</b> Tisch.</td><td>Ich lege das Buch <b>auf den</b> Tisch.</td></tr>
<tr><td>Das Bild hängt <b>an der</b> Wand.</td><td>Ich hänge das Bild <b>an die</b> Wand.</td></tr></table>
<p>По-русски так же: «в парк<b>е</b>» и «в парк», «на стол<b>е</b>» и «на стол».</p>
<p>Пары глаголов: <b>где</b> — ${d('liegen, stehen, sitzen, hängen')}; <b>куда</b> — ${d('legen, stellen, setzen, hängen')}.</p>
<p>Слияния: in dem = <b>im</b>, in das = <b>ins</b>, an dem = <b>am</b>, an das = <b>ans</b>.</p>`);
D('wechsel', 'Где или куда', [
 ['Wir gehen heute ___ Kino.', 'ins', 'im|in der|in den', 'Мы сегодня идём в кино.'],
 ['Wir sind heute ___ Kino.', 'im', 'ins|in die|in das', 'Мы сегодня в кино.'],
 ['Das Buch liegt auf ___ Tisch.', 'dem', 'den|der|das', 'Книга лежит на столе.'],
 ['Ich lege das Buch auf ___ Tisch.', 'den', 'dem|der|das', 'Я кладу книгу на стол.'],
 ['Die Lampe hängt über ___ Bett.', 'dem', 'den|das|die', 'Лампа висит над кроватью.'],
 ['Stell die Flasche in ___ Kühlschrank!', 'den', 'dem|der|das', 'Поставь бутылку в холодильник!'],
 ['Die Milch steht in ___ Kühlschrank.', 'dem', 'den|der|das', 'Молоко стоит в холодильнике.'],
 ['Der Hund schläft unter ___ Bank.', 'der', 'die|den|dem', 'Собака спит под скамейкой.'],
 ['Er ___ das Bild an die Wand.', 'hängt', 'steht|liegt|sitzt', 'Он вешает картину на стену.'],
 ['Die Jacke ___ auf dem Stuhl.', 'liegt', 'legt|stellt|setzt', 'Куртка лежит на стуле.'],
 ['Ich gehe in die Küche', 'Я иду на кухню.'],
 ['Die Kinder spielen im Garten', 'Дети играют в саду.'],
 ['Wir fahren im Sommer ans Meer', 'Летом мы едем на море.'],
 ['Das Auto steht vor dem Haus', 'Машина стоит перед домом.']]);
R('g-wechsel', '«Я в парке» и «я иду в парк». Русский различает «где» и «куда» окончанием, и немецкий делает то же самое, только меняется артикль. Вам это правило даётся легче, чем англичанам: просто спросите себя по-русски «где?» или «куда?».');

GL('g-reflexiv', 'Verben mit sich', 'Возвратные глаголы', 'reflexiv');
G('reflexiv', 'Reflexive Verben', 'Частица «-ся» отдельным словом', `
<p>Русское «-ся» в немецком — отдельное слово, и оно меняется по лицам:</p>
<table><tr><td>ich freue <b>mich</b></td><td>wir freuen <b>uns</b></td></tr>
<tr><td>du freust <b>dich</b></td><td>ihr freut <b>euch</b></td></tr>
<tr><td>er/sie freut <b>sich</b></td><td>sie/Sie freuen <b>sich</b></td></tr></table>
<p>Место — сразу после глагола: ${d('Ich fühle <b>mich</b> heute gut.')} В вопросе — после подлежащего: ${d('Freust du <b>dich</b>?')}</p>
<p>Многие идут с предлогом, его учат вместе с глаголом:</p>
<table><tr><td>sich freuen <b>auf</b> + Akk.</td><td>ждать с радостью (впереди)</td></tr>
<tr><td>sich freuen <b>über</b> + Akk.</td><td>радоваться (уже случилось)</td></tr>
<tr><td>sich interessieren <b>für</b> + Akk.</td><td>интересоваться</td></tr>
<tr><td>sich kümmern <b>um</b> + Akk.</td><td>заботиться о</td></tr>
<tr><td>sich ärgern <b>über</b> + Akk.</td><td>злиться на</td></tr></table>
<p>Не всегда совпадает с русским: ${d('Ich dusche')} — без sich, ${d('Ich erhole mich')} — отдыхаю, с sich.</p>`);
D('reflexiv', 'Глаголы с sich', [
 ['Ich freue ___ auf das Wochenende.', 'mich', 'sich|mir|dich', 'Я с радостью жду выходных.'],
 ['Er interessiert ___ für Sport.', 'sich', 'ihn|mich|ihm', 'Он интересуется спортом.'],
 ['Wir treffen ___ um sieben.', 'uns', 'sich|euch|wir', 'Мы встречаемся в семь.'],
 ['Fühlst du ___ nicht gut?', 'dich', 'dir|sich|mich', 'Ты плохо себя чувствуешь?'],
 ['Beeilt ___, der Bus kommt!', 'euch', 'sich|uns|dich', 'Поторопитесь, автобус идёт!'],
 ['Setzen Sie ___ bitte!', 'sich', 'Sie|Ihnen|euch', 'Садитесь, пожалуйста!'],
 ['Ich interessiere mich ___ Musik.', 'für', 'auf|über|um', 'Я интересуюсь музыкой.'],
 ['Sie kümmert sich ___ ihre Oma.', 'um', 'für|auf|über', 'Она заботится о бабушке.'],
 ['Wir freuen uns ___ den Urlaub im August.', 'auf', 'über|für|um', 'Мы с радостью ждём отпуска в августе.'],
 ['Er ärgert sich ___ den Stau.', 'über', 'auf|für|um', 'Он злится из-за пробки.'],
 ['Ich habe mich erkältet', 'Я простудился.'],
 ['Wir haben uns im Urlaub gut erholt', 'Мы хорошо отдохнули в отпуске.'],
 ['Ich ziehe mich schnell an', 'Я быстро одеваюсь.'],
 ['Interessierst du dich für Politik', 'Ты интересуешься политикой?']]);
R('g-reflexiv', 'Радоваться, встречаться, чувствовать себя, торопиться. По-русски «-ся» приклеено к глаголу, по-немецки оно живёт отдельно и меняется: <i>ich freue <b>mich</b></i>, <i>du freust <b>dich</b></i>. Эти глаголы нужны, чтобы говорить о себе, о настроении и планах.');

GL('g-wenn', 'wenn oder als?', 'Когда и если', 'wenn');
G('wenn', 'wenn, als', '«Если», «когда» сейчас и в прошлом', `
<table><tr><th>Союз</th><th>Когда нужен</th></tr>
<tr><td><b>wenn</b></td><td>«если»; «когда» сейчас, в будущем и много раз</td></tr>
<tr><td><b>als</b></td><td>«когда» в прошлом, <b>один раз</b> или один период</td></tr></table>
<p>${d('<b>Wenn</b> ich Zeit habe, lese ich.')} — Когда (если) есть время, я читаю.<br>
${d('<b>Als</b> ich zehn war, hatte ich einen Hund.')} — Когда мне было десять, у меня была собака.<br>
${d('Immer <b>wenn</b> ich bei Oma war, gab es Kuchen.')} — Каждый раз, когда…</p>
<p>Глагол в придаточном — в конце. Если придаточное стоит <b>первым</b>, главное начинается сразу с глагола: два глагола встречаются у запятой.</p>
<p>${d('Wenn es <b>regnet, bleibe</b> ich zu Hause.')}</p>
<p>Вопрос «когда?» — всегда ${d('wann')}: ${d('Ich weiß nicht, <b>wann</b> er kommt.')}</p>`);
D('wenn', 'wenn, als, wann', [
 ['___ ich klein war, wohnte ich auf dem Land.', 'Als', 'Wenn|Wann|Ob', 'Когда я был маленьким, я жил в деревне.'],
 ['___ es regnet, nehme ich den Bus.', 'Wenn', 'Als|Wann|Ob', 'Если идёт дождь, я еду на автобусе.'],
 ['Ich weiß nicht, ___ der Zug kommt.', 'wann', 'wenn|als|dass', 'Я не знаю, когда придёт поезд.'],
 ['Immer ___ ich ihn anrufe, schläft er.', 'wenn', 'als|wann|ob', 'Каждый раз, когда я звоню, он спит.'],
 ['___ ich gestern nach Hause kam, war niemand da.', 'Als', 'Wenn|Wann|Dass', 'Когда я вчера пришёл домой, никого не было.'],
 ['Wenn du Zeit hast, ___ mich an!', 'ruf', 'rufst|anrufen|rufe ich', 'Если будет время, позвони мне!'],
 ['Wenn ich müde bin, ___ ich Kaffee.', 'trinke', 'ich trinke|trinken|getrunken', 'Когда я устал, я пью кофе.'],
 ['Als er 18 ___, machte er den Führerschein.', 'war', 'ist|hatte|wird', 'Когда ему было 18, он получил права.'],
 ['Sag mir bitte, ___ du kommst.', 'wann', 'wenn|als|dass', 'Скажи, пожалуйста, когда ты придёшь.'],
 ['Wenn ich Geld habe, kaufe ich ein Auto', 'Если у меня будут деньги, я куплю машину.'],
 ['Als ich Kind war, hatte ich eine Katze', 'Когда я был ребёнком, у меня была кошка.'],
 ['Wenn das Wetter schön ist, gehen wir spazieren', 'Если погода хорошая, мы идём гулять.'],
 ['Ich helfe dir, wenn du willst', 'Я помогу тебе, если хочешь.']]);
R('g-wenn', 'В русском одно «когда», а в немецком три слова: <i>wenn, als, wann</i>. Немцы говорят в шутку: «Das erste Mal <i>als</i>, jedes Mal <i>wenn</i>». То есть: один раз в прошлом — <i>als</i>, каждый раз — <i>wenn</i>. А вопрос всегда <i>wann</i>.');

GL('g-konjunktiv', 'würde, könnte, hätte', 'Вежливо и «если бы»', 'konjunktiv');
G('konjunktiv', 'Konjunktiv II', 'Вежливость, желания, советы', `
<p>Русское «бы» передаётся особыми формами:</p>
<table><tr><th></th><th>würde</th><th>hätte</th><th>wäre</th><th>könnte</th></tr>
<tr><td>ich, er/sie</td><td>würde</td><td>hätte</td><td>wäre</td><td>könnte</td></tr>
<tr><td>du</td><td>würdest</td><td>hättest</td><td>wärst</td><td>könntest</td></tr>
<tr><td>wir, sie/Sie</td><td>würden</td><td>hätten</td><td>wären</td><td>könnten</td></tr></table>
<p><b>Просьба:</b> ${d('Könnten Sie mir bitte helfen?')}<br>
<b>Желание:</b> ${d('Ich hätte gern einen Tee. Ich würde gern reisen.')}<br>
<b>Совет:</b> ${d('Du solltest mehr schlafen.')} — Тебе стоило бы больше спать.<br>
<b>Мечта:</b> ${d('Wenn ich reich wäre, würde ich ein Haus kaufen.')}</p>
<p>Почти все глаголы: <b>würde + инфинитив в конце</b>. Только sein, haben и модальные используют свои формы.</p>`);
D('konjunktiv', 'Konjunktiv II', [
 ['___ Sie mir bitte helfen?', 'Könnten', 'Könnte|Können wir|Hätten', 'Не могли бы вы мне помочь?'],
 ['Ich ___ gern ein Glas Wasser.', 'hätte', 'wäre|würde|habe', 'Я бы хотел стакан воды.'],
 ['Ich ___ gern nach Japan reisen.', 'würde', 'hätte|wäre|könnten', 'Я бы хотел поехать в Японию.'],
 ['Du ___ zum Arzt gehen.', 'solltest', 'sollst du|wärst|hättest', 'Тебе стоило бы сходить к врачу.'],
 ['Wenn ich Zeit ___, würde ich kommen.', 'hätte', 'wäre|würde|habe', 'Если бы у меня было время, я бы пришёл.'],
 ['Wenn ich du ___, würde ich warten.', 'wäre', 'hätte|bin|würde', 'На твоём месте я бы подождал.'],
 ['Was ___ du mit einer Million machen?', 'würdest', 'hättest|wärst|würde', 'Что бы ты сделал с миллионом?'],
 ['Das ___ super!', 'wäre', 'hätte|würde|war', 'Это было бы супер!'],
 ['___ du mir das Salz geben?', 'Könntest', 'Könnte|Hättest|Wärst', 'Не мог бы ты передать мне соль?'],
 ['Ich hätte gern einen Termin', 'Я хотел бы записаться на приём.'],
 ['Ich würde gern besser Deutsch sprechen', 'Я хотел бы лучше говорить по-немецки.'],
 ['Könnten Sie das bitte wiederholen', 'Не могли бы вы это повторить?'],
 ['An deiner Stelle würde ich mehr schlafen', 'На твоём месте я бы больше спал.']]);
R('g-konjunktiv', '<i>Ich will einen Kaffee</i> понятно, но звучит грубовато. <i>Ich hätte gern einen Kaffee</i>: и вы сразу вежливый человек. Эти же формы нужны для советов («тебе стоило бы…») и для мечтаний («если бы я был богат…»).');

GL('g-adjektiv', 'Adjektivendungen', 'Окончания прилагательных', 'adjektiv');
G('adjektiv', 'Adjektivendungen', 'ein neuer Tisch, der neue Tisch', `
<p>После глагола прилагательное <b>не меняется</b>: ${d('Der Tisch ist neu.')} Перед существительным появляется окончание.</p>
<table><tr><th></th><th>с der/die/das</th><th>с ein/mein/kein</th></tr>
<tr><td>м. р.</td><td>der neu<b>e</b> Tisch</td><td>ein neu<b>er</b> Tisch</td></tr>
<tr><td>м. р., Akk.</td><td>den neu<b>en</b> Tisch</td><td>einen neu<b>en</b> Tisch</td></tr>
<tr><td>ж. р.</td><td>die neu<b>e</b> Lampe</td><td>eine neu<b>e</b> Lampe</td></tr>
<tr><td>ср. р.</td><td>das neu<b>e</b> Bett</td><td>ein neu<b>es</b> Bett</td></tr>
<tr><td>мн. ч.</td><td>die neu<b>en</b> Möbel</td><td>meine neu<b>en</b> Möbel</td></tr>
<tr><td>Dativ, все</td><td colspan="2">mit dem / einem neu<b>en</b> Tisch</td></tr></table>
<p><b>Логика:</b> род должен быть виден один раз. ${d('der')} уже показывает мужской род, поэтому дальше просто -e. ${d('ein')} род не показывает, поэтому его показывает прилагательное: ein neu<b>er</b>, ein neu<b>es</b>.</p>
<p><b>Dativ и множественное с артиклем — всегда -en.</b></p>`);
D('adjektiv', 'Окончания прилагательных', [
 ['Das ist ein ___ Film.', 'guter', 'gute|gutes|guten', 'Это хороший фильм.'],
 ['Ich habe einen ___ Film gesehen.', 'guten', 'guter|gute|gutes', 'Я посмотрел хороший фильм.'],
 ['Der ___ Mantel ist zu teuer.', 'schwarze', 'schwarzer|schwarzen|schwarz', 'Чёрное пальто слишком дорогое.'],
 ['Sie hat ein ___ Auto.', 'neues', 'neuer|neue|neuen', 'У неё новая машина.'],
 ['Das ist eine ___ Idee!', 'tolle', 'toller|tolles|tollen', 'Отличная идея!'],
 ['Er wohnt in einem ___ Haus.', 'alten', 'altes|alter|alte', 'Он живёт в старом доме.'],
 ['Die ___ Schuhe gefallen mir.', 'roten', 'rote|roter|rotes', 'Мне нравятся красные туфли.'],
 ['Der Kaffee ist ___.', 'kalt', 'kalter|kalten|kalte', 'Кофе холодный.'],
 ['Wir haben einen ___ Hund.', 'kleinen', 'kleiner|kleine|kleines', 'У нас маленькая собака.'],
 ['Ich suche das ___ Buch.', 'deutsche', 'deutsches|deutschen|deutscher', 'Я ищу немецкую книгу.'],
 ['Mein ___ Bruder wohnt in Köln.', 'kleiner', 'kleine|kleinen|kleines', 'Мой младший брат живёт в Кёльне.'],
 ['Ich möchte eine kleine Wohnung', 'Я хотел бы небольшую квартиру.'],
 ['Er trägt einen blauen Pullover', 'На нём синий свитер.'],
 ['Das ist ein sehr schönes Geschenk', 'Это очень красивый подарок.']]);
R('g-adjektiv', 'Самая знаменитая таблица немецкой грамматики. Хорошая новость: если вы ошибётесь в окончании, вас всё равно поймут. Поэтому не зубрите: поймите логику («род должен быть виден один раз») и запомните несколько живых примеров, <i>ein guter Film, eine tolle Idee, ein neues Auto</i>.');

GL('g-relativ', 'Relativsätze', '«который»', 'relativ');
G('relativ', 'Relativsätze', 'der Mann, der… — «который»', `
<p>«Который» = артикль того же рода, что и слово, к которому он относится. Глагол — в конце, запятая обязательна.</p>
<table><tr><td>der Mann, <b>der</b> hier wohnt</td><td>мужчина, который здесь живёт</td></tr>
<tr><td>die Frau, <b>die</b> dort steht</td><td>женщина, которая там стоит</td></tr>
<tr><td>das Kind, <b>das</b> spielt</td><td>ребёнок, который играет</td></tr>
<tr><td>die Leute, <b>die</b> warten</td><td>люди, которые ждут</td></tr></table>
<p>Падеж зависит от роли внутри придаточного:</p>
<p>${d('der Mann, <b>den</b> ich kenne')} — которого я знаю (Akk.)<br>
${d('der Mann, <b>dem</b> ich helfe')} — которому я помогаю (Dat.)<br>
${d('die Frau, <b>mit der</b> ich arbeite')} — с которой я работаю</p>`);
D('relativ', 'Который', [
 ['Das ist der Mann, ___ neben mir wohnt.', 'der', 'den|die|das', 'Это мужчина, который живёт рядом со мной.'],
 ['Die Frau, ___ dort sitzt, ist meine Chefin.', 'die', 'der|den|das', 'Женщина, которая там сидит, — моя начальница.'],
 ['Das Buch, ___ ich lese, ist spannend.', 'das', 'der|den|die', 'Книга, которую я читаю, захватывающая.'],
 ['Der Film, ___ wir gesehen haben, war toll.', 'den', 'der|dem|das', 'Фильм, который мы посмотрели, был отличный.'],
 ['Kennst du die Leute, ___ da warten?', 'die', 'der|den|das', 'Ты знаешь людей, которые там ждут?'],
 ['Der Freund, ___ ich helfe, heißt Jan.', 'dem', 'den|der|das', 'Друга, которому я помогаю, зовут Ян.'],
 ['Die Kollegin, mit ___ ich arbeite, ist nett.', 'der', 'die|dem|den', 'Коллега, с которой я работаю, приятная.'],
 ['Ich suche eine Wohnung, die einen Balkon ___.', 'hat', 'haben|habe|ist', 'Я ищу квартиру, в которой есть балкон.'],
 ['Der Bus, ___ um acht fährt, ist voll.', 'der', 'den|dem|das', 'Автобус, который идёт в восемь, полный.'],
 ['Das ist das Restaurant, das ich mag', 'Это ресторан, который мне нравится.'],
 ['Ich habe einen Freund, der Arzt ist', 'У меня есть друг, который работает врачом.'],
 ['Das ist die Tasche, die ich suche', 'Это сумка, которую я ищу.']]);
R('g-relativ', 'Не знаете слово? Опишите его: «человек, который чинит машины», «вещь, которой открывают бутылки». С <i>der, die, das</i> в роли «который» вы больше никогда не застрянете в разговоре.');

GL('g-zu', 'zu und um … zu', 'Инфинитив с zu', 'zu');
G('zu', 'zu + Infinitiv', '«Чтобы» и «начать делать»', `
<p>Второй глагол обычно получает частицу <b>zu</b> и встаёт в конец:</p>
<p>${d('Ich versuche, Deutsch <b>zu lernen</b>.')}<br>${d('Es ist schwer, früh auf<b>zu</b>stehen.')} (у отделяемых zu внутри!)</p>
<p><b>um … zu</b> — «чтобы» (цель): ${d('Ich lerne Deutsch, <b>um</b> in Berlin <b>zu</b> arbeiten.')}</p>
<table><tr><th>С zu</th><th>Без zu</th></tr>
<tr><td>versuchen, anfangen, aufhören, vergessen, hoffen, Lust haben, Zeit haben, es ist schön / schwer…</td><td>können, müssen, wollen, dürfen, sollen, möchten; gehen; lassen; würde</td></tr></table>
<p>Если «чтобы» относится к другому человеку, нужно ${d('damit')}: ${d('Ich spreche langsam, <b>damit</b> du mich verstehst.')}</p>`);
D('zu', 'zu, um … zu', [
 ['Ich habe keine Lust ___ kochen.', 'zu', 'um|für|—', 'Мне не хочется готовить.'],
 ['Er kann sehr gut ___.', 'schwimmen', 'zu schwimmen|schwimmt|geschwommen', 'Он очень хорошо умеет плавать.'],
 ['Ich fahre nach Berlin, ___ meine Tante zu besuchen.', 'um', 'zu|für|damit', 'Я еду в Берлин, чтобы навестить тётю.'],
 ['Vergiss nicht, die Tür ___!', 'zuzumachen', 'zu zumachen|zumachen|machen zu', 'Не забудь закрыть дверь!'],
 ['Es ist schwer, früh ___.', 'aufzustehen', 'zu aufstehen|aufstehen|steht auf', 'Тяжело рано вставать.'],
 ['Sie muss heute ___.', 'arbeiten', 'zu arbeiten|arbeitet|um arbeiten', 'Она должна сегодня работать.'],
 ['Er spart Geld, um ein Auto zu ___.', 'kaufen', 'kauft|gekauft|kaufe', 'Он копит деньги, чтобы купить машину.'],
 ['Ich spreche langsam, ___ du mich verstehst.', 'damit', 'um|zu|dass', 'Я говорю медленно, чтобы ты меня понял.'],
 ['Hast du Zeit, mir ___ helfen?', 'zu', 'um|—|für', 'У тебя есть время мне помочь?'],
 ['Ich versuche, jeden Tag zu lernen', 'Я стараюсь учиться каждый день.'],
 ['Es macht Spaß, Deutsch zu sprechen', 'Говорить по-немецки — удовольствие.'],
 ['Ich gehe in den Park, um zu joggen', 'Я иду в парк, чтобы побегать.'],
 ['Er hat angefangen zu rauchen', 'Он начал курить.']]);
R('g-zu', 'Зачем вы учите немецкий? <i>Um in Deutschland zu arbeiten? Um Filme zu verstehen?</i> Конструкция <b>um … zu</b> отвечает на вопрос «зачем», а маленькое <b>zu</b> нужно почти каждому второму глаголу в предложении. Кроме модальных: они обходятся без него.');

/* ---------- правила к разговорным урокам ---------- */
G('beschweren', 'Höflich reklamieren', 'Как вежливо пожаловаться', `
<p>Немцы жалуются спокойно и по схеме: приветствие → проблема → просьба.</p>
<table><tr><td>${d('Entschuldigung, ich habe ein Problem.')}</td><td>Извините, у меня проблема.</td></tr>
<tr><td>${d('… funktioniert nicht.')}</td><td>… не работает.</td></tr>
<tr><td>${d('… ist kaputt.')}</td><td>… сломан(а).</td></tr>
<tr><td>${d('Könnten Sie bitte …?')}</td><td>Не могли бы вы …?</td></tr>
<tr><td>${d('Ich möchte … umtauschen.')}</td><td>Я хочу обменять …</td></tr></table>
<p>Вернуть товар просто так магазин не обязан, но на брак есть два года гарантии (<b>Gewährleistung</b>). Сохраняйте чек: ${d('der Kassenbon')}.</p>`);
G('lebenslauf', 'Über die Arbeit sprechen', 'Опыт и сильные стороны', `
<table><tr><td>${d('Ich habe drei Jahre als Koch gearbeitet.')}</td><td>Я три года работал поваром.</td></tr>
<tr><td>${d('Ich arbeite seit 2020 bei …')}</td><td>Я с 2020 года работаю в …</td></tr>
<tr><td>${d('Ich habe Erfahrung mit …')} + Dativ</td><td>У меня есть опыт с …</td></tr>
<tr><td>${d('Ich bin zuverlässig und lerne schnell.')}</td><td>Я надёжный и быстро учусь.</td></tr></table>
<p><b>Важно:</b> действие ещё продолжается — настоящее время + ${d('seit')}. Закончилось — Perfekt без seit.</p>
<p>На «ты» с работодателем переходят, только если он предложил сам.</p>`);
G('meinung', 'Meinung sagen', 'Согласиться, возразить', `
<table><tr><td>${d('Ich finde, dass …')}</td><td>Я считаю, что …</td></tr>
<tr><td>${d('Meiner Meinung nach ist das …')}</td><td>По моему мнению, это …</td></tr>
<tr><td>${d('Da hast du recht.')}</td><td>Тут ты прав.</td></tr>
<tr><td>${d('Das sehe ich anders.')}</td><td>Я смотрю на это иначе.</td></tr>
<tr><td>${d('Einerseits …, andererseits …')}</td><td>С одной стороны …, с другой …</td></tr></table>
<p>После ${d('Meiner Meinung nach')} сразу идёт глагол: это первое место в предложении.</p>`);
G('vergangen', 'Eine Geschichte erzählen', 'Рассказать, что случилось', `
<p>Скелет рассказа: <b>zuerst → dann → plötzlich → zum Glück → am Ende</b>.</p>
<p>${d('<b>Zuerst</b> war alles gut. <b>Dann</b> hat das Auto komische Geräusche gemacht. <b>Plötzlich</b> war es kaputt. <b>Zum Glück</b> war eine Werkstatt in der Nähe.')}</p>
<p>После каждого из этих слов сразу глагол. События — Perfekt, фон — war и hatte.</p>`);

/* ---------- разговорные уроки ---------- */
L('nachbarn', 'Die Nachbarn', 'Соседи: шум и знакомство', 'key', 'weil', [
 ['Ich bin Ihr neuer Nachbar.', 'Я ваш новый сосед.', 'Женщина скажет: Ich bin Ihre neue Nachbarin.'],
 ['Ich wohne im dritten Stock.', 'Я живу на четвёртом этаже.', 'dritter Stock — это четвёртый по-русски: первый этаж немцы не считают.'],
 ['Kommen Sie doch herein!', 'Заходите же!', 'doch делает приглашение тёплым.', 1],
 ['Die Musik ist leider sehr laut.', 'Музыка, к сожалению, очень громкая.'],
 ['Ich kann nicht schlafen, weil es so laut ist.', 'Я не могу спать, потому что очень шумно.', 'weil: глагол в конце.'],
 ['Könnten Sie die Musik bitte leiser machen?', 'Не могли бы вы сделать музыку потише?'],
 ['Oh, das tut mir leid!', 'Ой, мне очень жаль!', '', 1],
 ['Ab zehn Uhr ist Nachtruhe.', 'С десяти часов — ночная тишина.', 'Nachtruhe обычно с 22:00 до 6:00, и её правда соблюдают.', 1],
 ['Kein Problem. Danke für Ihr Verständnis!', 'Без проблем. Спасибо за понимание!']]);
R('nachbarn', 'После переезда в немецком доме принято самому обойти соседей и представиться. А ещё есть <i>Ruhezeiten</i>: после 22 часов и всё воскресенье нельзя шуметь. Сверлить в воскресенье — верный способ познакомиться с соседями с плохой стороны.', [
 ['Marta wohnt seit einem Monat in Leipzig.', 'Марта уже месяц живёт в Лейпциге.'],
 ['Über ihr wohnt ein junger Mann.', 'Над ней живёт молодой человек.'],
 ['Er heißt Felix und spielt Schlagzeug.', 'Его зовут Феликс, и он играет на барабанах.'],
 ['Am Dienstag kann Marta nicht schlafen, weil Felix um elf Uhr noch spielt.', 'Во вторник Марта не может уснуть, потому что Феликс в одиннадцать ещё играет.'],
 ['Sie geht nach oben und klingelt.', 'Она поднимается и звонит в дверь.'],
 ['„Entschuldigung, ich muss morgen früh aufstehen“, sagt sie.', '«Извините, мне завтра рано вставать», — говорит она.'],
 ['Felix wird rot. „Oh, das tut mir leid! Ich habe nicht gewusst, dass man mich hört.“', 'Феликс краснеет: «Ой, простите! Я не знал, что меня слышно».'],
 ['Am nächsten Tag steht ein Kuchen vor Martas Tür.', 'На следующий день перед дверью Марты стоит пирог.'],
 ['Jetzt spielt Felix nur noch bis acht, und manchmal trinken sie zusammen Kaffee.', 'Теперь Феликс играет только до восьми, а иногда они вместе пьют кофе.']],
 [['Felix wohnt unter Marta.', false, 'Он живёт над ней: über ihr.'], ['Marta kann nicht schlafen, weil Felix Musik macht.', true, 'weil Felix um elf Uhr noch spielt.'], ['Felix bringt einen Kuchen.', true, 'Ein Kuchen steht vor Martas Tür.']]);
SCN('nachbarn', 'Zu laut!', 'Просим соседа быть потише', 'Nachbar Felix', 'key', [
 ['Hallo! Ja, bitte?', 'Привет! Да, слушаю?', 'Поздоровайтесь и скажите, что вы новый сосед.', ['Guten Abend, ich bin Ihr neuer Nachbar.', 'Hallo, ich bin Ihr neuer Nachbar.', 'Hallo, ich bin der neue Nachbar.', 'Guten Abend, ich bin Ihre neue Nachbarin.', 'Hallo, ich bin dein neuer Nachbar.'], 'neue|bist'],
 ['Ah, freut mich! Kann ich Ihnen helfen?', 'А, очень приятно! Могу чем-то помочь?', 'Скажите, что музыка очень громкая.', ['Die Musik ist sehr laut.', 'Die Musik ist leider sehr laut.', 'Ihre Musik ist sehr laut.', 'Die Musik ist zu laut.'], 'leise|sind'],
 ['Oh, wirklich? Es ist doch erst zehn.', 'Ой, правда? Ведь только десять.', 'Скажите: «Я не могу спать, потому что мне рано вставать» (muss … aufstehen).', ['Ich kann nicht schlafen, weil ich früh aufstehen muss.', 'Ich kann nicht schlafen, weil ich morgen früh aufstehen muss.', 'Ich muss morgen früh aufstehen.'], 'dass|will', [/weil ich muss/, 'После weil глагол в конце: weil ich früh aufstehen <b>muss</b>.']],
 ['Das habe ich nicht gewusst.', 'Я этого не знал.', 'Вежливо попросите сделать музыку тише.', ['Könnten Sie die Musik bitte leiser machen?', 'Können Sie die Musik bitte leiser machen?', 'Könnten Sie bitte die Musik leiser machen?', 'Könnten Sie bitte leiser sein?'], 'lauter|macht'],
 ['Natürlich, sofort! Es tut mir leid.', 'Конечно, сейчас же! Извините.', 'Скажите «без проблем» и пожелайте доброй ночи.', ['Kein Problem. Gute Nacht!', 'Kein Problem, gute Nacht!', 'Kein Problem. Danke und gute Nacht!'], 'Morgen|keine']]);

L('reklamation', 'Die Reklamation', 'Вернуть покупку', 'cart', 'beschweren', [
 ['Ich habe diese Kopfhörer letzte Woche gekauft.', 'Я купил эти наушники на прошлой неделе.'],
 ['Leider funktionieren sie nicht.', 'К сожалению, они не работают.'],
 ['Haben Sie den Kassenbon noch?', 'Чек у вас ещё есть?', '', 1],
 ['Ja, hier ist der Kassenbon.', 'Да, вот чек.'],
 ['Ich möchte sie gern umtauschen.', 'Я хотел бы их обменять.', 'umtauschen — обменять, zurückgeben — вернуть.'],
 ['Kann ich mein Geld zurückbekommen?', 'Могу я получить деньги обратно?'],
 ['Wir können Ihnen einen Gutschein geben.', 'Мы можем дать вам купон.', '', 1],
 ['Dieses Modell ist besser, aber auch teurer.', 'Эта модель лучше, но и дороже.', 'Сравнения из прошлого урока.', 1],
 ['Dann nehme ich lieber das günstigere.', 'Тогда я лучше возьму более дешёвую.']]);
R('reklamation', 'Купили, принесли домой, а оно не работает. В Германии это решается спокойно: чек (<i>der Kassenbon</i>), короткое объяснение и вежливая просьба. Часто предлагают на выбор: обмен, ремонт, деньги или <i>Gutschein</i>, купон на покупку.', [
 ['Herr Weber hat einen Wasserkocher gekauft.', 'Господин Вебер купил электрочайник.'],
 ['Zu Hause merkt er, dass das Gerät nicht funktioniert.', 'Дома он замечает, что прибор не работает.'],
 ['Er ärgert sich und fährt zurück ins Geschäft.', 'Он злится и едет обратно в магазин.'],
 ['„Haben Sie den Kassenbon?“, fragt die Verkäuferin.', '«Чек у вас есть?» — спрашивает продавщица.'],
 ['Herr Weber sucht in allen Taschen, aber er findet ihn nicht.', 'Господин Вебер ищет во всех карманах, но не находит его.'],
 ['Zum Glück hat er mit Karte bezahlt.', 'К счастью, он платил картой.'],
 ['Die Verkäuferin findet den Kauf im Computer.', 'Продавщица находит покупку в компьютере.'],
 ['Er bekommt einen neuen Wasserkocher, der sogar schöner ist als der alte.', 'Он получает новый чайник, который даже красивее старого.'],
 ['Zu Hause findet er den Kassenbon: in seinem Schuh.', 'Дома он находит чек: в своём ботинке.']],
 [['Der Wasserkocher war kaputt.', true, 'das Gerät funktioniert nicht.'], ['Herr Weber hat bar bezahlt.', false, 'Он платил картой: mit Karte.'], ['Der Kassenbon war im Schuh.', true, 'in seinem Schuh.']]);
SCN('reklamation', 'Umtauschen', 'Наушники не работают', 'Verkäuferin Frau Sommer', 'cart', [
 ['Guten Tag, kann ich Ihnen helfen?', 'Добрый день, могу помочь?', 'Скажите, что вы купили эти наушники вчера.', ['Ja, ich habe diese Kopfhörer gestern gekauft.', 'Guten Tag, ich habe diese Kopfhörer gestern gekauft.', 'Ich habe diese Kopfhörer gestern gekauft.', 'Ich habe gestern diese Kopfhörer gekauft.'], 'bin|kaufen', [/kopfhörer kaufen|habe kaufen/, 'В Perfekt нужно причастие: ich habe … <b>gekauft</b>.']],
 ['Ja, und was ist das Problem?', 'Да, и в чём проблема?', 'Скажите, что они, к сожалению, не работают.', ['Leider funktionieren sie nicht.', 'Sie funktionieren leider nicht.', 'Sie funktionieren nicht.', 'Sie sind leider kaputt.', 'Sie sind kaputt.'], 'funktioniert|kein'],
 ['Oh, das tut mir leid. Haben Sie den Kassenbon?', 'Ох, мне жаль. Чек у вас есть?', 'Скажите: «Да, вот чек».', ['Ja, hier ist der Kassenbon.', 'Ja, hier ist er.', 'Ja, hier bitte.'], 'die|dort'],
 ['Danke. Möchten Sie das Geld zurück oder neue Kopfhörer?', 'Спасибо. Хотите деньги обратно или новые наушники?', 'Скажите, что хотели бы их обменять.', ['Ich möchte sie umtauschen.', 'Ich möchte sie gern umtauschen.', 'Ich würde sie gern umtauschen.', 'Ich hätte gern neue Kopfhörer.', 'Ich möchte neue Kopfhörer.'], 'ihn|umziehen'],
 ['Diese hier sind besser und kosten zehn Euro mehr.', 'Вот эти лучше и стоят на десять евро больше.', 'Согласитесь: «Хорошо, я беру их».', ['Gut, ich nehme sie.', 'Gut, die nehme ich.', 'Okay, ich nehme sie.', 'Gut, dann nehme ich sie.'], 'nimmt|ihn']]);

L('bewerbung', 'Das Vorstellungsgespräch', 'Собеседование', 'briefcase', 'lebenslauf', [
 ['Erzählen Sie bitte etwas über sich.', 'Расскажите, пожалуйста, немного о себе.', '', 1],
 ['Ich habe fünf Jahre als Verkäufer gearbeitet.', 'Я пять лет работал продавцом.', 'Закончилось: Perfekt, без seit.'],
 ['Ich arbeite seit zwei Jahren in einem Büro.', 'Я уже два года работаю в офисе.', 'Продолжается: настоящее время + seit.'],
 ['Warum möchten Sie bei uns arbeiten?', 'Почему вы хотите работать у нас?', '', 1],
 ['Ich interessiere mich für diese Stelle.', 'Меня интересует эта вакансия.'],
 ['Ich arbeite gern im Team.', 'Я люблю работать в команде.'],
 ['Was sind Ihre Stärken?', 'Какие у вас сильные стороны?', '', 1],
 ['Ich bin zuverlässig und lerne schnell.', 'Я надёжный и быстро учусь.'],
 ['Wann könnten Sie anfangen?', 'Когда вы могли бы начать?', '', 1],
 ['Ich könnte am ersten März anfangen.', 'Я мог бы начать первого марта.']]);
R('bewerbung', 'На немецком собеседовании ценят конкретику: сколько лет, где, что именно делали. Опоздать нельзя, прийти за пять-десять минут — идеально. В конце обязательно спросят: <i>Haben Sie noch Fragen?</i> Хороший вопрос всегда лучше, чем «нет».', [
 ['Elena kommt aus Rumänien und sucht Arbeit in Dresden.', 'Елена из Румынии и ищет работу в Дрездене.'],
 ['Sie hat sich bei einer Bäckerei beworben.', 'Она подала заявление в пекарню.'],
 ['Heute hat sie ein Vorstellungsgespräch und ist sehr nervös.', 'Сегодня у неё собеседование, и она очень нервничает.'],
 ['Der Chef fragt: „Haben Sie Erfahrung?“', 'Начальник спрашивает: «У вас есть опыт?»'],
 ['„Ja, ich habe vier Jahre in einem Café gearbeitet“, antwortet sie.', '«Да, я четыре года работала в кафе», — отвечает она.'],
 ['„Bei uns beginnt die Arbeit um vier Uhr morgens. Ist das ein Problem?“', '«У нас работа начинается в четыре утра. Это проблема?»'],
 ['Elena lacht: „Nein. Ich habe ein kleines Kind, ich bin immer früh wach.“', 'Елена смеётся: «Нет. У меня маленький ребёнок, я всегда рано на ногах».'],
 ['Der Chef lacht auch. „Können Sie am Montag anfangen?“', 'Начальник тоже смеётся: «Можете начать в понедельник?»']],
 [['Elena sucht Arbeit in einer Bäckerei.', true, 'Sie hat sich bei einer Bäckerei beworben.'], ['Sie hat keine Erfahrung.', false, 'Четыре года в кафе: vier Jahre in einem Café.'], ['Die Arbeit beginnt sehr früh.', true, 'um vier Uhr morgens.']]);
SCN('bewerbung', 'Im Gespräch', 'Собеседование в фирме', 'Personalchefin Frau Lang', 'briefcase', [
 ['Guten Tag! Schön, dass Sie da sind. Haben Sie Erfahrung?', 'Добрый день! Хорошо, что вы пришли. У вас есть опыт?', 'Скажите, что три года работали в офисе.', ['Ja, ich habe drei Jahre in einem Büro gearbeitet.', 'Ich habe drei Jahre in einem Büro gearbeitet.', 'Ja, ich habe drei Jahre im Büro gearbeitet.', 'Ich habe drei Jahre im Büro gearbeitet.'], 'bin|arbeiten', [/seit drei/, 'Работа закончилась, поэтому без seit: ich habe drei Jahre … gearbeitet.']],
 ['Sehr gut. Warum möchten Sie bei uns arbeiten?', 'Очень хорошо. Почему хотите работать у нас?', 'Скажите: «Потому что я люблю работать в команде» (weil).', ['Weil ich gern im Team arbeite.', 'Weil ich gerne im Team arbeite.', 'Ich arbeite gern im Team.'], 'arbeiten|dass', [/weil ich arbeite/, 'После weil глагол в конце: weil ich gern im Team <b>arbeite</b>.']],
 ['Schön! Was sind Ihre Stärken?', 'Прекрасно! Какие у вас сильные стороны?', 'Скажите, что вы надёжны и быстро учитесь.', ['Ich bin zuverlässig und lerne schnell.', 'Ich bin zuverlässig und ich lerne schnell.'], 'habe|lernt'],
 ['Wann könnten Sie anfangen?', 'Когда вы могли бы начать?', 'Скажите, что могли бы начать в понедельник.', ['Ich könnte am Montag anfangen.', 'Ich kann am Montag anfangen.', 'Am Montag.', 'Ich könnte schon am Montag anfangen.'], 'im|fange'],
 ['Perfekt. Haben Sie noch Fragen?', 'Отлично. Есть ещё вопросы?', 'Спросите, сколько дней отпуска у вас будет.', ['Ja, wie viele Urlaubstage habe ich?', 'Wie viele Urlaubstage habe ich?', 'Wie viele Tage Urlaub habe ich?', 'Ja, wie viele Tage Urlaub habe ich?', 'Wie viele Urlaubstage gibt es?'], 'viel|hat', [/wie viel urlaubstage|wie viel tage/, 'Считаем штуками: wie <b>viele</b> Tage.']]]);

L('weihnachten', 'Weihnachten', 'Рождество и подарки', 'gift', 'wenn', [
 ['Frohe Weihnachten!', 'С Рождеством!', 'И на Новый год: Guten Rutsch!'],
 ['Was machst du an Weihnachten?', 'Что ты делаешь на Рождество?', '', 1],
 ['Wir feiern mit der ganzen Familie.', 'Мы празднуем всей семьёй.'],
 ['An Heiligabend gibt es Kartoffelsalat mit Würstchen.', 'В сочельник едят картофельный салат с сосисками.', 'Правда! Самое популярное блюдо 24 декабря.', 1],
 ['Als ich Kind war, habe ich an den Weihnachtsmann geglaubt.', 'Когда я был ребёнком, я верил в Деда Мороза.', 'als — один период в прошлом.'],
 ['Was wünschst du dir?', 'Что ты хочешь в подарок?', 'Дословно «чего ты себе желаешь».', 1],
 ['Ich wünsche mir ein gutes Buch.', 'Я хочу хорошую книгу.'],
 ['Was schenkst du deiner Mutter?', 'Что ты подаришь маме?', 'Кому? Dativ: deiner Mutter.'],
 ['Ich schenke ihr einen warmen Schal.', 'Я подарю ей тёплый шарф.'],
 ['Vielen Dank! Das ist sehr lieb von dir.', 'Большое спасибо! Это очень мило с твоей стороны.']]);
R('weihnachten', 'Главный праздник года в Германии. Четыре недели <i>Advent</i>, рождественские рынки с глинтвейном, календарь с окошками для детей. Подарки дарят вечером 24 декабря, в <i>Heiligabend</i>. Магазины закрываются в два часа дня, а 25-го и 26-го не работает почти ничего.', [
 ['Es ist der vierundzwanzigste Dezember, vier Uhr nachmittags.', 'Двадцать четвёртое декабря, четыре часа дня.'],
 ['Familie Hoffmann schmückt den Weihnachtsbaum.', 'Семья Хоффман наряжает ёлку.'],
 ['Die Kinder sind sehr aufgeregt, weil heute die Geschenke kommen.', 'Дети очень взволнованы, потому что сегодня будут подарки.'],
 ['„Wo ist der Kartoffelsalat?“, ruft Papa aus der Küche.', '«Где картофельный салат?» — кричит папа из кухни.'],
 ['Niemand antwortet.', 'Никто не отвечает.'],
 ['Unter dem Tisch sitzt der Hund und sieht sehr zufrieden aus.', 'Под столом сидит собака и выглядит очень довольной.'],
 ['Die Geschäfte sind schon geschlossen.', 'Магазины уже закрыты.'],
 ['Also gibt es dieses Jahr Pizza aus dem Gefrierschrank.', 'Поэтому в этом году на ужин пицца из морозилки.'],
 ['„Das ist das beste Weihnachten!“, sagen die Kinder.', '«Это лучшее Рождество!» — говорят дети.']],
 [['Der Hund hat den Kartoffelsalat gegessen.', true, 'Он сидит под столом очень довольный.'], ['Papa kauft einen neuen Salat.', false, 'Магазины уже закрыты.'], ['Die Kinder sind traurig.', false, 'Das ist das beste Weihnachten!']]);
SCN('weihnachten', 'Geschenke', 'Говорим о подарках', 'Freundin Lisa', 'gift', [
 ['Hallo! Frohe Weihnachten!', 'Привет! С Рождеством!', 'Поздравьте в ответ.', ['Frohe Weihnachten!', 'Danke, frohe Weihnachten!', 'Dir auch frohe Weihnachten!', 'Danke, dir auch!', 'Danke, ebenfalls!'], 'Froher|gute'],
 ['Danke! Was machst du heute Abend?', 'Спасибо! Что делаешь сегодня вечером?', 'Скажите, что празднуете с семьёй.', ['Ich feiere mit meiner Familie.', 'Ich feiere mit der Familie.', 'Wir feiern mit der Familie.', 'Heute Abend feiere ich mit meiner Familie.'], 'meine|feiern', [/mit meine /, 'После mit — Dativ: mit mein<b>er</b> Familie.']],
 ['Schön! Was schenkst du deiner Mutter?', 'Здорово! Что подаришь маме?', 'Скажите, что подарите ей книгу.', ['Ich schenke ihr ein Buch.', 'Ich schenke ihr ein gutes Buch.', 'Ein Buch.'], 'sie|einen', [/schenke sie/, 'Кому? Dativ: Ich schenke <b>ihr</b> ein Buch.']],
 ['Gute Idee! Und hier, das ist für dich!', 'Хорошая идея! А это тебе!', 'Поблагодарите: «Большое спасибо! Очень мило с твоей стороны».', ['Vielen Dank! Das ist sehr lieb von dir.', 'Vielen Dank! Das ist lieb von dir.', 'Vielen Dank! Das ist sehr nett von dir.', 'Danke! Das ist sehr lieb von dir.', 'Vielen Dank!'], 'dich|viele'],
 ['Gern geschehen! Und was machst du an Silvester?', 'Не за что! А на Новый год что делаешь?', 'Скажите: «Если погода хорошая, мы пойдём гулять» (wenn).', ['Wenn das Wetter schön ist, gehen wir spazieren.', 'Wenn das Wetter gut ist, gehen wir spazieren.', 'Wir gehen spazieren, wenn das Wetter schön ist.', 'Wir gehen spazieren, wenn das Wetter gut ist.'], 'als|geht', [/wir gehen spazieren$/, 'После придаточного сразу глагол: Wenn …, <b>gehen wir</b> spazieren.']]]);

L('hotel', 'Im Hotel', 'Гостиница и проблемы с номером', 'key', 'konjunktiv', [
 ['Ich habe ein Zimmer reserviert.', 'Я забронировал номер.'],
 ['Auf welchen Namen, bitte?', 'На какое имя?', '', 1],
 ['Ist das Frühstück inklusive?', 'Завтрак включён?'],
 ['Ich hätte gern ein ruhiges Zimmer.', 'Я хотел бы тихий номер.', 'hätte gern вежливее, чем will.'],
 ['Die Heizung funktioniert nicht.', 'Отопление не работает.'],
 ['Im Bad gibt es kein warmes Wasser.', 'В ванной нет горячей воды.'],
 ['Könnte ich ein anderes Zimmer bekommen?', 'Можно мне другой номер?'],
 ['Einen Moment, ich schicke jemanden.', 'Минутку, я пришлю кого-нибудь.', '', 1],
 ['Bis wann muss ich auschecken?', 'До скольки нужно освободить номер?'],
 ['Ich würde gern mit Karte zahlen.', 'Я хотел бы заплатить картой.']]);
R('hotel', 'Новые вежливые формы <i>hätte, könnte, würde</i> лучше всего тренировать там, где вы гость. В немецких отелях завтрак часто считают отдельно, номер сдают в 10–11 утра, а в туристических городах берут небольшой налог: <i>die Kurtaxe</i>.', [
 ['Oskar kommt spät am Abend im Hotel an.', 'Оскар поздно вечером приезжает в гостиницу.'],
 ['Er ist müde und möchte nur noch schlafen.', 'Он устал и хочет только спать.'],
 ['Im Zimmer 12 ist es aber sehr kalt.', 'Но в номере 12 очень холодно.'],
 ['Er geht zur Rezeption: „Könnte ich bitte ein anderes Zimmer bekommen?“', 'Он идёт на ресепшен: «Можно мне, пожалуйста, другой номер?»'],
 ['Im Zimmer 14 ist es warm, aber über ihm feiert jemand Geburtstag.', 'В номере 14 тепло, но над ним кто-то празднует день рождения.'],
 ['Oskar geht nach oben, um sich zu beschweren.', 'Оскар поднимается наверх, чтобы пожаловаться.'],
 ['Die Tür geht auf: „Komm rein! Es gibt Torte!“', 'Дверь открывается: «Заходи! Есть торт!»'],
 ['Um drei Uhr nachts tanzt Oskar immer noch.', 'В три часа ночи Оскар всё ещё танцует.']],
 [['Im ersten Zimmer ist es zu kalt.', true, 'Im Zimmer 12 ist es sehr kalt.'], ['Oskar schläft die ganze Nacht.', false, 'В три часа ночи он ещё танцует.'], ['Über ihm ist eine Party.', true, 'Über ihm feiert jemand Geburtstag.']]);
SCN('hotel', 'An der Rezeption', 'Холодно в номере', 'Rezeptionist', 'key', [
 ['Guten Abend und herzlich willkommen!', 'Добрый вечер и добро пожаловать!', 'Скажите, что вы забронировали номер.', ['Guten Abend, ich habe ein Zimmer reserviert.', 'Ich habe ein Zimmer reserviert.', 'Guten Abend! Ich habe ein Zimmer gebucht.', 'Ich habe ein Zimmer gebucht.'], 'bin|einen'],
 ['Ja, hier: Zimmer 12, für zwei Nächte.', 'Да, вот: номер 12, на две ночи.', 'Спросите, включён ли завтрак.', ['Ist das Frühstück inklusive?', 'Ist Frühstück inklusive?', 'Ist das Frühstück dabei?'], 'der|sind'],
 ['Ja, von sieben bis zehn. … Oh, Sie sind wieder da?', 'Да, с семи до десяти. … О, вы вернулись?', 'Скажите, что отопление не работает.', ['Ja, die Heizung funktioniert nicht.', 'Die Heizung funktioniert nicht.', 'Die Heizung funktioniert leider nicht.', 'Die Heizung ist kaputt.', 'Ja, die Heizung ist kaputt.'], 'kein|funktionieren'],
 ['Oh, das tut mir sehr leid!', 'Ох, мне очень жаль!', 'Вежливо попросите другой номер (könnte).', ['Könnte ich ein anderes Zimmer bekommen?', 'Könnte ich bitte ein anderes Zimmer bekommen?', 'Kann ich ein anderes Zimmer bekommen?', 'Könnte ich ein anderes Zimmer haben?', 'Ich hätte gern ein anderes Zimmer.'], 'andere|könnten', [/ein andere zimmer|ein anderer zimmer/, 'Zimmer среднего рода: ein ander<b>es</b> Zimmer.']],
 ['Natürlich, Zimmer 20 ist frei und sehr ruhig.', 'Конечно, номер 20 свободен, и там очень тихо.', 'Поблагодарите за помощь и пожелайте доброй ночи.', ['Vielen Dank für Ihre Hilfe. Gute Nacht!', 'Danke für Ihre Hilfe. Gute Nacht!', 'Vielen Dank für die Hilfe. Gute Nacht!', 'Vielen Dank und gute Nacht!', 'Danke für die Hilfe. Gute Nacht!'], 'guten|Ihnen']]);

L('meinung', 'Meine Meinung', 'Спорим вежливо', 'wave', 'meinung', [
 ['Was denkst du darüber?', 'Что ты об этом думаешь?', '', 1],
 ['Ich finde, dass das eine gute Idee ist.', 'Я считаю, что это хорошая идея.'],
 ['Meiner Meinung nach ist die Stadt zu laut.', 'По-моему, город слишком шумный.'],
 ['Da hast du recht.', 'Тут ты прав.'],
 ['Das sehe ich anders.', 'Я смотрю на это иначе.', 'Мягче, чем «ты не прав».'],
 ['Auf dem Land ist es ruhiger als in der Stadt.', 'В деревне спокойнее, чем в городе.'],
 ['Einerseits ist es billiger, andererseits braucht man ein Auto.', 'С одной стороны, дешевле, с другой — нужна машина.'],
 ['Das kommt darauf an.', 'Смотря по обстоятельствам.'],
 ['Ich bin nicht sicher, ob das stimmt.', 'Я не уверен, что это так.']]);
R('meinung', 'Немцы любят обсуждать и не боятся не соглашаться: прямое «я вижу это иначе» никого не обижает. Важно только аргументировать: <i>weil…, einerseits…, andererseits…</i>. Тема для разминки вечная: город или деревня?', [
 ['Sabine und Uwe sind seit zwanzig Jahren verheiratet.', 'Сабина и Уве женаты уже двадцать лет.'],
 ['Sie möchte aufs Land ziehen, er möchte in der Stadt bleiben.', 'Она хочет переехать в деревню, он хочет остаться в городе.'],
 ['„Auf dem Land ist die Luft besser“, sagt Sabine.', '«В деревне воздух лучше», — говорит Сабина.'],
 ['„Aber in der Stadt gibt es Kinos und Restaurants“, antwortet Uwe.', '«Зато в городе есть кино и рестораны», — отвечает Уве.'],
 ['„Wann warst du das letzte Mal im Kino?“', '«Когда ты последний раз был в кино?»'],
 ['Uwe denkt lange nach. „Vor vier Jahren“, sagt er leise.', 'Уве долго думает. «Четыре года назад», — тихо говорит он.'],
 ['Am Ende finden sie eine Lösung: ein Haus mit Garten am Stadtrand.', 'В конце они находят решение: дом с садом на окраине.'],
 ['Und das Kino ist nur zehn Minuten entfernt.', 'А до кино всего десять минут.']],
 [['Uwe möchte auf dem Land wohnen.', false, 'Он хочет остаться в городе.'], ['Uwe geht oft ins Kino.', false, 'Последний раз — четыре года назад.'], ['Am Ende ziehen sie an den Stadtrand.', true, 'ein Haus mit Garten am Stadtrand.']]);
SCN('meinung', 'Stadt oder Land?', 'Где лучше жить', 'Kollege Uwe', 'wave', [
 ['Ich finde das Leben in der Stadt super. Und du?', 'По-моему, жизнь в городе — супер. А ты?', 'Скажите: «Я смотрю на это иначе».', ['Das sehe ich anders.', 'Ich sehe das anders.'], 'andere|sehen'],
 ['Wirklich? Warum denn?', 'Правда? Почему же?', 'Скажите: «Потому что город слишком шумный» (weil).', ['Weil die Stadt zu laut ist.', 'Weil es in der Stadt zu laut ist.', 'Meiner Meinung nach ist die Stadt zu laut.', 'Die Stadt ist zu laut.'], 'sind|dass', [/weil die stadt ist/, 'После weil глагол в конце: weil die Stadt zu laut <b>ist</b>.']],
 ['Na ja. Aber auf dem Land gibt es keine Arbeit.', 'Ну да. Но в деревне нет работы.', 'Согласитесь: «Тут ты прав».', ['Da hast du recht.', 'Ja, da hast du recht.', 'Du hast recht.', 'Ja, du hast recht.'], 'bist|hat', [/bist recht/, 'По-немецки «иметь право»: du <b>hast</b> recht.']],
 ['Siehst du! Und wo sind die Wohnungen billiger?', 'Вот видишь! А где квартиры дешевле?', 'Скажите, что в деревне они дешевле, чем в городе.', ['Auf dem Land sind sie billiger als in der Stadt.', 'Auf dem Land sind die Wohnungen billiger als in der Stadt.', 'Sie sind auf dem Land billiger als in der Stadt.'], 'wie|ist', [/billiger wie/, '«Чем» при сравнении — <b>als</b>.']],
 ['Stimmt. Vielleicht sollten wir zusammen umziehen!', 'Верно. Может, нам вместе переехать!', 'Скажите, что это хорошая идея.', ['Das ist eine gute Idee!', 'Gute Idee!', 'Ich finde, dass das eine gute Idee ist.', 'Ja, das ist eine gute Idee!'], 'ein|guter']]);

L('werkstatt', 'In der Werkstatt', 'Машина сломалась', 'briefcase', 'vergangen', [
 ['Mein Auto ist kaputt.', 'Моя машина сломалась.'],
 ['Was ist denn passiert?', 'А что случилось?', '', 1],
 ['Plötzlich hat der Motor nicht mehr funktioniert.', 'Внезапно двигатель перестал работать.'],
 ['Das Auto macht ein komisches Geräusch.', 'Машина издаёт странный звук.'],
 ['Ich habe eine Panne auf der Autobahn gehabt.', 'У меня была поломка на автобане.', 'die Panne — поломка в дороге.'],
 ['Könnten Sie das Auto reparieren?', 'Не могли бы вы починить машину?'],
 ['Wie lange dauert die Reparatur?', 'Сколько займёт ремонт?'],
 ['Bis morgen ist es fertig.', 'До завтра будет готово.', '', 1],
 ['Was kostet das ungefähr?', 'Сколько это примерно стоит?'],
 ['Ich brauche das Auto, um zur Arbeit zu fahren.', 'Машина нужна мне, чтобы ездить на работу.']]);
R('werkstatt', 'Объяснить, что случилось, — полезное умение и в автосервисе, и у врача, и в полиции. Строим рассказ по шагам: <i>zuerst, dann, plötzlich, zum Glück</i>. А перед ремонтом в Германии всегда просят смету: <i>der Kostenvoranschlag</i>.', [
 ['Letzten Freitag wollte Tim zu seiner Freundin nach Bremen fahren.', 'В прошлую пятницу Тим хотел поехать к своей девушке в Бремен.'],
 ['Zuerst war alles gut.', 'Сначала всё было хорошо.'],
 ['Dann hat das Auto ein komisches Geräusch gemacht.', 'Потом машина издала странный звук.'],
 ['Plötzlich ist es mitten auf der Landstraße stehen geblieben.', 'Внезапно она остановилась прямо посреди шоссе.'],
 ['Zum Glück ist ein Bauer mit seinem Traktor vorbeigekommen.', 'К счастью, мимо проезжал фермер на тракторе.'],
 ['Er hat Tim und das Auto bis zur nächsten Werkstatt gebracht.', 'Он довёз Тима с машиной до ближайшей мастерской.'],
 ['„Der Motor ist völlig in Ordnung“, hat der Mechaniker gesagt.', '«Двигатель в полном порядке», — сказал механик.'],
 ['„Sie haben nur kein Benzin mehr.“', '«У вас просто кончился бензин».']],
 [['Tim war auf dem Weg nach Bremen.', true, 'zu seiner Freundin nach Bremen.'], ['Ein Polizist hat ihm geholfen.', false, 'Фермер на тракторе: ein Bauer.'], ['Der Motor war kaputt.', false, 'Кончился бензин: kein Benzin mehr.']]);
SCN('werkstatt', 'Eine Panne', 'В автосервисе', 'Mechaniker Herr Krause', 'briefcase', [
 ['Guten Tag! Was kann ich für Sie tun?', 'Добрый день! Чем могу помочь?', 'Скажите, что ваша машина сломалась.', ['Mein Auto ist kaputt.', 'Guten Tag, mein Auto ist kaputt.', 'Guten Tag! Mein Auto ist kaputtgegangen.'], 'meine|hat'],
 ['Oh je. Was ist denn passiert?', 'Ой. А что случилось?', 'Скажите: «Внезапно двигатель перестал работать» (Perfekt).', ['Plötzlich hat der Motor nicht mehr funktioniert.', 'Der Motor hat plötzlich nicht mehr funktioniert.', 'Plötzlich hat der Motor nicht funktioniert.'], 'ist|funktionieren', [/plötzlich der motor/, 'После plötzlich сразу глагол: Plötzlich <b>hat</b> der Motor …']],
 ['Ich sehe mir das an. … Ja, das kann ich reparieren.', 'Посмотрю. … Да, это я починю.', 'Спросите, сколько это займёт времени.', ['Wie lange dauert das?', 'Wie lange dauert die Reparatur?', 'Wie lange dauert es?'], 'lang|kostet'],
 ['Bis morgen Nachmittag.', 'До завтрашнего дня.', 'Спросите, сколько это примерно стоит.', ['Was kostet das ungefähr?', 'Wie viel kostet das ungefähr?', 'Was kostet das?', 'Wie viel kostet das?', 'Was kostet die Reparatur?'], 'kosten|wer'],
 ['Ungefähr zweihundert Euro.', 'Примерно двести евро.', 'Скажите: «Хорошо. Мне нужна машина, чтобы ездить на работу» (um … zu).', ['Gut. Ich brauche das Auto, um zur Arbeit zu fahren.', 'Okay. Ich brauche das Auto, um zur Arbeit zu fahren.', 'Ich brauche das Auto, um zur Arbeit zu fahren.'], 'für|fahre']]);

L('freunde', 'Alte Freunde', 'Встреча через много лет: итог A2', 'family', 'relativ', [
 ['Lange nicht gesehen!', 'Давно не виделись!'],
 ['Du hast dich gar nicht verändert!', 'Ты совсем не изменился!', '', 1],
 ['Was machst du jetzt so?', 'Чем ты сейчас занимаешься?', '', 1],
 ['Ich habe geheiratet und bin umgezogen.', 'Я женился и переехал.', 'heiraten — haben, umziehen — sein.'],
 ['Erinnerst du dich an unseren Lehrer?', 'Помнишь нашего учителя?', 'sich erinnern an + Akkusativ.'],
 ['Meinst du den Mann, der immer zu spät kam?', 'Ты про того, который всегда опаздывал?'],
 ['Als wir jung waren, hatten wir mehr Zeit.', 'Когда мы были молоды, у нас было больше времени.'],
 ['Wir sollten uns öfter treffen.', 'Нам стоит встречаться чаще.'],
 ['Ich freue mich auf das nächste Mal!', 'Жду следующей встречи!']]);
R('freunde', 'Последний урок собирает всё, чему вы научились на A2: рассказать о прошлом (<i>als</i>, Perfekt), сравнить тогда и сейчас, описать человека (<i>der Mann, der…</i>), предложить встретиться снова (<i>wir sollten…</i>). Если эта беседа у вас получится, A2 у вас в кармане.', [
 ['Nach fünfzehn Jahren trifft Peter im Zug eine Frau, die er kennt.', 'Через пятнадцать лет Петер встречает в поезде женщину, которую знает.'],
 ['„Katrin? Katrin Müller aus der Klasse 10b?“', '«Катрин? Катрин Мюллер из 10 „Б“?»'],
 ['„Peter! Du hast ja gar keine Haare mehr!“', '«Петер! У тебя же совсем не осталось волос!»'],
 ['Sie lachen und erzählen von früher.', 'Они смеются и рассказывают о прошлом.'],
 ['„Erinnerst du dich an den Lehrer, der im Unterricht eingeschlafen ist?“', '«Помнишь учителя, который заснул на уроке?»'],
 ['„Natürlich! Das war mein Vater“, sagt Katrin.', '«Конечно! Это был мой отец», — говорит Катрин.'],
 ['Peter wird ganz rot.', 'Петер краснеет.'],
 ['„Kein Problem“, lacht sie. „Er schläft heute noch überall ein.“', '«Ничего страшного, — смеётся она. — Он до сих пор везде засыпает».'],
 ['Sie reden so lange, dass beide ihre Station verpassen.', 'Они говорят так долго, что оба проезжают свою станцию.']],
 [['Peter und Katrin waren in einer Klasse.', true, 'aus der Klasse 10b.'], ['Der Lehrer war Peters Vater.', false, 'Это был отец Катрин.'], ['Beide steigen an der richtigen Station aus.', false, 'Они проезжают свою станцию.']]);
SCN('freunde', 'Lange nicht gesehen!', 'Старая подруга в поезде', 'Katrin', 'family', [
 ['Hey! Bist du das wirklich?', 'Эй! Это правда ты?', 'Скажите: «Да! Давно не виделись!»', ['Ja! Lange nicht gesehen!', 'Lange nicht gesehen!', 'Ja, lange nicht gesehen!'], 'sehen|kein'],
 ['Erzähl mal, was machst du jetzt?', 'Рассказывай, чем сейчас занимаешься?', 'Скажите, что вы переехали и учите немецкий.', ['Ich bin umgezogen und lerne Deutsch.', 'Ich bin umgezogen und ich lerne Deutsch.'], 'habe|lernt', [/habe umgezogen/, 'Перемена места — sein: ich <b>bin</b> umgezogen.']],
 ['Toll! Und warum lernst du Deutsch?', 'Здорово! А зачем учишь немецкий?', 'Ответьте: «Чтобы здесь работать» (um … zu).', ['Um hier zu arbeiten.', 'Ich lerne Deutsch, um hier zu arbeiten.', 'Weil ich hier arbeiten möchte.', 'Weil ich hier arbeite.'], 'für|arbeite'],
 ['Sag mal, erinnerst du dich an unseren Lehrer?', 'Слушай, помнишь нашего учителя?', 'Спросите: «Мужчину, который всегда спал?»', ['Den Mann, der immer geschlafen hat?', 'Meinst du den Mann, der immer geschlafen hat?', 'Der Mann, der immer geschlafen hat?'], 'die|ist'],
 ['Genau den! Oh, ich muss hier aussteigen.', 'Его самого! Ой, мне выходить.', 'Скажите: «Нам стоит встречаться чаще!» (sollten)', ['Wir sollten uns öfter treffen!', 'Wir sollten uns öfter sehen!', 'Wir müssen uns öfter treffen!'], 'sich|oft', [/sollten sich/, 'wir — <b>uns</b>: Wir sollten uns öfter treffen.']]]);
})(window.CONTENT);
