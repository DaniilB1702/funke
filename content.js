/* Funke — учебный контент: повторение A1 и шаг к A2.
   Уроки: фразы (items) → правило (rule) → тренировка → разговор (сцена с тем же id).
   u:1 — фразу нужно только понимать (её говорит собеседник). n — пояснение.
   В ответах сцен «*» — любое одно слово (имя, город, число). */
window.CONTENT = {

chapters: [
  {t:'Erste Schritte', ru:'Первые шаги', lessons:['laute','hallo','zahlen','g-sein']},
  {t:'Grundlagen', ru:'Основа грамматики', lessons:['g-artikel','g-verben','g-satz']},
  {t:'Alltag', ru:'Повседневная жизнь', lessons:['familie','cafe','einkaufen','g-akk','tag']},
  {t:'Unterwegs', ru:'В городе и в пути', lessons:['weg','g-modal','bahnhof','g-dativ','arzt']},
  {t:'Über mich', ru:'О себе: итог A1', lessons:['g-perfekt','ich']}
],

lessons: [
{id:'laute', t:'Laute', ru:'Буквы и звуки', icon:'abc', items:[
 {de:'Hallo!', ru:'Привет!', n:'Ударение в немецком почти всегда на первом слоге: HAL-lo.'},
 {de:'die Straße', ru:'улица', n:'ß — это долгое «с». После долгой гласной пишут ß, после краткой — ss: Straße, но Wasser.'},
 {de:'schön', ru:'красивый', n:'sch = «ш». ö — губы как для «о», язык как для «е».'},
 {de:'die Tür', ru:'дверь', n:'ü — губы как для «у», язык как для «и». Не «ю»!'},
 {de:'das Mädchen', ru:'девочка', n:'ä звучит как открытое «э». ch после e, i, ä, ö, ü — мягкое, как шипящее «хь».'},
 {de:'acht', ru:'восемь', n:'ch после a, o, u — твёрдое, как русское «х».'},
 {de:'der Wein', ru:'вино', n:'ei читается «ай», w — как русское «в».'},
 {de:'wie', ru:'как', n:'ie — долгое «и». Запомните пару: Wein «вайн» — wie «ви».'},
 {de:'heute', ru:'сегодня', n:'eu и äu читаются «ой»: heute, Häuser.'},
 {de:'spielen', ru:'играть', n:'sp и st в начале слова: «шп» и «шт». z = «ц», v обычно = «ф» (der Vater).'}
], rule:'aussprache'},

{id:'hallo', t:'Hallo!', ru:'Приветствие и знакомство', icon:'wave', items:[
 {de:'Guten Morgen!', ru:'Доброе утро!'},
 {de:'Guten Tag!', ru:'Добрый день!', n:'Самое универсальное вежливое приветствие.'},
 {de:'Wie heißen Sie?', ru:'Как вас зовут?', u:1, n:'Sie с большой буквы — вежливое «вы».'},
 {de:'Ich heiße Daniil.', ru:'Меня зовут Даниил.', n:'Можно и так: Mein Name ist Daniil.'},
 {de:'Woher kommen Sie?', ru:'Откуда вы?', u:1},
 {de:'Ich wohne in Vilnius.', ru:'Я живу в Вильнюсе.', n:'Подставляйте свой город. «Я родом из…» — Ich komme aus …'},
 {de:'Wie geht es Ihnen?', ru:'Как у вас дела?', u:1, n:'С друзьями проще: Wie geht\'s?'},
 {de:'Danke, gut. Und Ihnen?', ru:'Спасибо, хорошо. А у вас?', n:'С другом на «ты»: Und dir?'},
 {de:'Freut mich!', ru:'Очень приятно!'},
 {de:'Auf Wiedersehen!', ru:'До свидания!', n:'С друзьями: Tschüss!'}
], rule:'sie-du'},

{id:'zahlen', t:'Zahlen', ru:'Числа, возраст, телефон', icon:'num', items:[
 {de:'eins, zwei, drei', ru:'один, два, три'},
 {de:'zwölf', ru:'двенадцать', n:'11 = elf, 12 = zwölf — их надо просто запомнить.'},
 {de:'siebzehn', ru:'семнадцать', n:'13–19: число + zehn. Но sechzehn (без s) и siebzehn (без en).'},
 {de:'zwanzig', ru:'двадцать', n:'Десятки: zwanzig, dreißig (с ß!), vierzig, fünfzig…'},
 {de:'einundzwanzig', ru:'двадцать один', n:'Сначала единицы, потом десятки: «один-и-двадцать».'},
 {de:'hundert', ru:'сто'},
 {de:'Wie alt bist du?', ru:'Сколько тебе лет?', u:1},
 {de:'Ich bin dreißig Jahre alt.', ru:'Мне тридцать лет.', n:'Дословно «я тридцать лет старый». Глагол sein, а не haben!'},
 {de:'Wie ist Ihre Telefonnummer?', ru:'Какой у вас номер телефона?', u:1},
 {de:'Das kostet zehn Euro.', ru:'Это стоит десять евро.'}
], rule:'zahlen'},

{id:'g-sein', t:'sein und haben', ru:'Местоимения, «быть» и «иметь»', icon:'grid', drills:'sein', rule:'sein'},
{id:'g-artikel', t:'der, die, das', ru:'Род и артикли', icon:'grid', drills:'artikel', rule:'artikel'},
{id:'g-verben', t:'Verben', ru:'Глаголы в настоящем времени', icon:'grid', drills:'verben', rule:'verben'},
{id:'g-satz', t:'Satzbau', ru:'Порядок слов и вопросы', icon:'grid', drills:'satz', rule:'satz'},

{id:'familie', t:'Familie', ru:'Семья', icon:'family', items:[
 {de:'Das ist meine Mutter.', ru:'Это моя мама.', n:'die Mutter → meine (женский род). der Vater → mein.'},
 {de:'Das ist mein Bruder.', ru:'Это мой брат.'},
 {de:'Hast du Geschwister?', ru:'У тебя есть братья или сёстры?', u:1, n:'Geschwister — братья и сёстры одним словом.'},
 {de:'Ich habe eine Schwester.', ru:'У меня есть сестра.', n:'После haben — винительный падеж, но для die/das ничего не меняется: eine Schwester.'},
 {de:'Bist du verheiratet?', ru:'Ты женат?', u:1},
 {de:'Ja, ich bin verheiratet.', ru:'Да, я женат.', n:'Не женат — ledig.'},
 {de:'Wir haben zwei Kinder.', ru:'У нас двое детей.'},
 {de:'Meine Eltern wohnen in Riga.', ru:'Мои родители живут в Риге.', n:'die Eltern — родители, всегда во множественном.'},
 {de:'Wie heißt deine Schwester?', ru:'Как зовут твою сестру?', u:1},
 {de:'Sie heißt Anna.', ru:'Её зовут Анна.', n:'sie (она) → heißt, как er.'}
], rule:'possessiv'},

{id:'cafe', t:'Im Café', ru:'В кафе', icon:'coffee', items:[
 {de:'Was möchten Sie?', ru:'Что вы желаете?', u:1},
 {de:'Ich möchte einen Kaffee, bitte.', ru:'Я бы хотел кофе, пожалуйста.', n:'der Kaffee → einen Kaffee: после möchte мужской род меняет артикль.'},
 {de:'Mit Milch und Zucker?', ru:'С молоком и сахаром?', u:1},
 {de:'Mit Milch, ohne Zucker.', ru:'С молоком, без сахара.'},
 {de:'Ein Wasser, bitte.', ru:'Воду, пожалуйста.', n:'das Wasser → ein Wasser (средний род не меняется).'},
 {de:'Und ein Stück Kuchen.', ru:'И кусок пирога.'},
 {de:'Die Rechnung, bitte!', ru:'Счёт, пожалуйста!', n:'Ещё говорят: Zahlen, bitte!'},
 {de:'Zusammen oder getrennt?', ru:'Вместе или раздельно?', u:1, n:'Официант спрашивает, платите вы вместе или каждый за себя.'},
 {de:'Das macht acht Euro fünfzig.', ru:'С вас восемь евро пятьдесят.', u:1},
 {de:'Stimmt so.', ru:'Сдачи не надо.', n:'Так оставляют чаевые: дают 10 € и говорят Stimmt so.'}
], rule:'moechte'},

{id:'einkaufen', t:'Einkaufen', ru:'Покупки', icon:'cart', items:[
 {de:'Kann ich Ihnen helfen?', ru:'Могу я вам помочь?', u:1},
 {de:'Ich suche Brot.', ru:'Я ищу хлеб.'},
 {de:'Haben Sie Äpfel?', ru:'У вас есть яблоки?', n:'der Apfel → die Äpfel: во множественном часто появляется умлаут.'},
 {de:'Ein Kilo Tomaten, bitte.', ru:'Килограмм помидоров, пожалуйста.', n:'После Kilo, Liter, Flasche — просто слово, без «из» и падежа.'},
 {de:'Was kostet das?', ru:'Сколько это стоит?'},
 {de:'Das ist zu teuer.', ru:'Это слишком дорого.', n:'billig — дёшево.'},
 {de:'Noch etwas?', ru:'Что-нибудь ещё?', u:1},
 {de:'Nein, danke. Das ist alles.', ru:'Нет, спасибо. Это всё.'},
 {de:'Ich nehme zwei Flaschen Wasser.', ru:'Я возьму две бутылки воды.'},
 {de:'Kann ich mit Karte zahlen?', ru:'Можно заплатить картой?', n:'Наличными — bar.'}
], rule:'plural'},

{id:'g-akk', t:'Akkusativ', ru:'Винительный падеж, kein и nicht', icon:'grid', drills:'akk', rule:'akk'},

{id:'tag', t:'Mein Tag', ru:'Время и распорядок дня', icon:'clock', items:[
 {de:'Wie spät ist es?', ru:'Который час?', u:1},
 {de:'Es ist acht Uhr.', ru:'Сейчас восемь часов.'},
 {de:'Es ist halb neun.', ru:'Сейчас половина девятого.', n:'Ловушка! halb neun = 8:30, «половина до девяти».'},
 {de:'Ich stehe um sieben Uhr auf.', ru:'Я встаю в семь часов.', n:'aufstehen — отделяемый глагол: auf уходит в конец фразы. «В … часов» — um.'},
 {de:'Ich frühstücke.', ru:'Я завтракаю.'},
 {de:'Ich fange um neun Uhr an.', ru:'Я начинаю в девять.', n:'anfangen: ich fange … an.'},
 {de:'Am Mittag esse ich.', ru:'В обед я ем.', n:'Если фраза начинается с времени, глагол всё равно второй, а ich — после него.'},
 {de:'Am Abend sehe ich fern.', ru:'Вечером я смотрю телевизор.', n:'fernsehen: ich sehe fern.'},
 {de:'Ich gehe um elf Uhr ins Bett.', ru:'Я ложусь спать в одиннадцать.'},
 {de:'Am Wochenende habe ich frei.', ru:'На выходных я свободен.'}
], rule:'trennbar'},

{id:'weg', t:'Der Weg', ru:'Где это? Как пройти?', icon:'map', items:[
 {de:'Entschuldigung!', ru:'Извините!'},
 {de:'Wo ist der Bahnhof?', ru:'Где вокзал?'},
 {de:'Gehen Sie geradeaus.', ru:'Идите прямо.', u:1},
 {de:'Dann links.', ru:'Потом налево.', u:1, n:'rechts — направо.'},
 {de:'Ist das weit?', ru:'Это далеко?'},
 {de:'Nein, nur fünf Minuten.', ru:'Нет, всего пять минут.', u:1},
 {de:'Gibt es hier eine Apotheke?', ru:'Здесь есть аптека?', n:'Es gibt + винительный: es gibt einen Park, eine Bank.'},
 {de:'Die Apotheke ist neben der Bank.', ru:'Аптека рядом с банком.', n:'neben, vor, hinter, zwischen + где? → дательный падеж: der Bank.'},
 {de:'Ich verstehe nicht.', ru:'Я не понимаю.'},
 {de:'Können Sie das bitte wiederholen?', ru:'Можете повторить, пожалуйста?'}
], rule:'wo'},

{id:'g-modal', t:'Modalverben', ru:'können, müssen, wollen…', icon:'grid', drills:'modal', rule:'modal'},

{id:'bahnhof', t:'Am Bahnhof', ru:'На вокзале', icon:'train', items:[
 {de:'Eine Fahrkarte nach Berlin, bitte.', ru:'Один билет до Берлина, пожалуйста.', n:'В город или страну — nach: nach Berlin, nach Hause.'},
 {de:'Einfach oder hin und zurück?', ru:'В одну сторону или туда и обратно?', u:1},
 {de:'Hin und zurück, bitte.', ru:'Туда и обратно, пожалуйста.'},
 {de:'Wann fährt der Zug?', ru:'Когда отправляется поезд?'},
 {de:'Um zehn Uhr fünfzehn.', ru:'В десять пятнадцать.', u:1},
 {de:'Von welchem Gleis?', ru:'С какого пути?'},
 {de:'Von Gleis drei.', ru:'С третьего пути.', u:1},
 {de:'Muss ich umsteigen?', ru:'Мне нужно делать пересадку?'},
 {de:'Der Zug hat Verspätung.', ru:'Поезд опаздывает.', u:1, n:'Очень полезная фраза для Германии.'},
 {de:'Wo kann ich eine Fahrkarte kaufen?', ru:'Где можно купить билет?'}
], rule:'zeit'},

{id:'g-dativ', t:'Dativ', ru:'Дательный падеж и предлоги', icon:'grid', drills:'dativ', rule:'dativ'},

{id:'arzt', t:'Beim Arzt', ru:'У врача', icon:'doctor', items:[
 {de:'Ich möchte einen Termin machen.', ru:'Я хотел бы записаться на приём.', n:'der Termin — назначенная встреча, запись.'},
 {de:'Haben Sie morgen Zeit?', ru:'У вас есть время завтра?', u:1},
 {de:'Ja, morgen passt gut.', ru:'Да, завтра подходит.'},
 {de:'Was fehlt Ihnen?', ru:'Что вас беспокоит?', u:1, n:'Дословно «чего вам не хватает?» — так спрашивает врач.'},
 {de:'Ich habe Kopfschmerzen.', ru:'У меня болит голова.', n:'der Kopf + die Schmerzen. Так же Bauchschmerzen, Halsschmerzen.'},
 {de:'Mein Hals tut weh.', ru:'У меня болит горло.', n:'… tut weh — «делает больно». Во множественном: Meine Füße tun weh.'},
 {de:'Ich habe Fieber.', ru:'У меня температура.'},
 {de:'Seit wann?', ru:'С каких пор?', u:1},
 {de:'Seit zwei Tagen.', ru:'Два дня.', n:'seit + дательный падеж: zwei Tage → seit zwei Tagen.'},
 {de:'Ich brauche eine Krankmeldung.', ru:'Мне нужен больничный.'}
], rule:'weh'},

{id:'g-perfekt', t:'Perfekt', ru:'Прошедшее время', icon:'grid', drills:'perfekt', rule:'perfekt'},

{id:'ich', t:'Über mich', ru:'Рассказ о себе', icon:'user', items:[
 {de:'Ich heiße Daniil und bin dreißig Jahre alt.', ru:'Меня зовут Даниил, мне тридцать лет.'},
 {de:'Ich arbeite als Programmierer.', ru:'Я работаю программистом.', n:'als + профессия, без артикля. Подставьте свою профессию.'},
 {de:'Ich lerne Deutsch.', ru:'Я учу немецкий.'},
 {de:'Ich spreche Russisch und ein bisschen Deutsch.', ru:'Я говорю по-русски и немного по-немецки.'},
 {de:'In meiner Freizeit lese ich gern.', ru:'В свободное время я люблю читать.', n:'gern + глагол = «люблю делать». Ich spiele gern Fußball.'},
 {de:'Ich koche nicht gern.', ru:'Я не люблю готовить.'},
 {de:'Am Wochenende habe ich Freunde getroffen.', ru:'На выходных я встретился с друзьями.'},
 {de:'Letztes Jahr bin ich nach Deutschland gefahren.', ru:'В прошлом году я ездил в Германию.', n:'fahren — движение → Perfekt с sein: bin gefahren.'},
 {de:'Was machst du gern?', ru:'Что ты любишь делать?', u:1},
 {de:'Ich möchte besser Deutsch sprechen.', ru:'Я хочу лучше говорить по-немецки.'}
], rule:'gern'}
],

/* ---------- правила ---------- */
grammar: [
{id:'aussprache', t:'Aussprache', ru:'Как читать по-немецки', html:`
<p>Немецкий читается почти так, как пишется — надо выучить всего несколько сочетаний.</p>
<table><tr><th>Пишем</th><th>Читаем</th><th>Пример</th></tr>
<tr><td>ei</td><td>ай</td><td><span class="de">mein</span> — мой</td></tr>
<tr><td>ie</td><td>долгое и</td><td><span class="de">Bier</span> — пиво</td></tr>
<tr><td>eu, äu</td><td>ой</td><td><span class="de">neu</span> — новый</td></tr>
<tr><td>sch</td><td>ш</td><td><span class="de">Schule</span> — школа</td></tr>
<tr><td>sp-, st- (в начале)</td><td>шп, шт</td><td><span class="de">Stadt</span> — город</td></tr>
<tr><td>z</td><td>ц</td><td><span class="de">Zeit</span> — время</td></tr>
<tr><td>v</td><td>ф</td><td><span class="de">Vater</span> — отец</td></tr>
<tr><td>w</td><td>в</td><td><span class="de">Wasser</span> — вода</td></tr>
<tr><td>h после гласной</td><td>не читается, гласная долгая</td><td><span class="de">Jahr</span> — год</td></tr>
<tr><td>-er в конце</td><td>почти «а»</td><td><span class="de">Lehrer</span> — учитель</td></tr></table>
<p><b>Умлауты:</b> ä ≈ «э», ö — «о» с губами трубочкой и языком как для «е», ü — «у» с языком как для «и». На клавиатуре без умлаутов пишут ae, oe, ue, а ß — ss.</p>`},

{id:'sie-du', t:'Sie oder du?', ru:'Вы или ты', html:`
<p><span class="de">Sie</span> (с большой буквы) — вежливое «вы»: с незнакомыми, в магазине, у врача, на работе. <span class="de">du</span> — «ты»: друзья, семья, дети, часто коллеги.</p>
<table><tr><th>Вежливо</th><th>Дружески</th></tr>
<tr><td><span class="de">Wie heißen Sie?</span></td><td><span class="de">Wie heißt du?</span></td></tr>
<tr><td><span class="de">Wie geht es Ihnen?</span></td><td><span class="de">Wie geht's dir?</span></td></tr>
<tr><td><span class="de">Guten Tag! Auf Wiedersehen!</span></td><td><span class="de">Hallo! Tschüss!</span></td></tr></table>
<p>Глагол с <span class="de">Sie</span> — как с «мы»: <span class="de">Sie kommen, wir kommen</span>.</p>`},

{id:'zahlen', t:'Zahlen', ru:'Числа', html:`
<table><tr><td>0 null</td><td>1 eins</td><td>2 zwei</td><td>3 drei</td></tr>
<tr><td>4 vier</td><td>5 fünf</td><td>6 sechs</td><td>7 sieben</td></tr>
<tr><td>8 acht</td><td>9 neun</td><td>10 zehn</td><td>11 elf</td></tr>
<tr><td>12 zwölf</td><td>13 dreizehn</td><td>16 sechzehn</td><td>17 siebzehn</td></tr>
<tr><td>20 zwanzig</td><td>30 dreißig</td><td>40 vierzig</td><td>100 hundert</td></tr></table>
<p><b>Двузначные — наоборот:</b> 25 = <span class="de">fünfundzwanzig</span> («пять-и-двадцать»), 47 = <span class="de">siebenundvierzig</span>. В составе пишется <span class="de">ein</span>: 21 = <span class="de">einundzwanzig</span>.</p>
<p>Цены: 3,50 € = <span class="de">drei Euro fünfzig</span>. Телефон диктуют по одной-две цифры.</p>`},

{id:'sein', t:'sein und haben', ru:'Быть и иметь', html:`
<p>В русском «я — врач» без глагола. В немецком глагол <b>обязателен</b>: <span class="de">Ich bin Arzt.</span></p>
<table><tr><th></th><th>sein — быть</th><th>haben — иметь</th></tr>
<tr><td>ich — я</td><td><span class="de">bin</span></td><td><span class="de">habe</span></td></tr>
<tr><td>du — ты</td><td><span class="de">bist</span></td><td><span class="de">hast</span></td></tr>
<tr><td>er / sie / es — он / она / оно</td><td><span class="de">ist</span></td><td><span class="de">hat</span></td></tr>
<tr><td>wir — мы</td><td><span class="de">sind</span></td><td><span class="de">haben</span></td></tr>
<tr><td>ihr — вы (много друзей)</td><td><span class="de">seid</span></td><td><span class="de">habt</span></td></tr>
<tr><td>sie / Sie — они / Вы</td><td><span class="de">sind</span></td><td><span class="de">haben</span></td></tr></table>
<p>Возраст — через sein: <span class="de">Ich bin 30.</span> «У меня есть» — через haben: <span class="de">Ich habe ein Auto.</span></p>`},

{id:'artikel', t:'der, die, das', ru:'Три рода', html:`
<p>У каждого существительного свой род, и он часто не совпадает с русским: <span class="de">der Tisch</span> (стол, м.), <span class="de">die Lampe</span> (лампа, ж.), <span class="de">das Buch</span> (книга — средний!). Учите слово сразу с артиклем.</p>
<table><tr><th></th><th>Мужской</th><th>Женский</th><th>Средний</th><th>Множ.</th></tr>
<tr><td>определённый</td><td><span class="de">der</span></td><td><span class="de">die</span></td><td><span class="de">das</span></td><td><span class="de">die</span></td></tr>
<tr><td>неопределённый</td><td><span class="de">ein</span></td><td><span class="de">eine</span></td><td><span class="de">ein</span></td><td>—</td></tr></table>
<p><b>Подсказки:</b> на <i>-ung, -heit, -keit, -ion, -e</i> — чаще <span class="de">die</span>: <span class="de">die Zeitung</span>. На <i>-chen, -lein</i> — всегда <span class="de">das</span>: <span class="de">das Mädchen</span>. Дни, месяцы, времена года — <span class="de">der</span>. Множественное число — всегда <span class="de">die</span>.</p>
<p><span class="de">ein</span> — «какой-то, один», когда предмет упоминается впервые; <span class="de">der</span> — «тот самый, известный».</p>`},

{id:'verben', t:'Präsens', ru:'Настоящее время', html:`
<p>Берём основу (инфинитив без <i>-en</i>) и добавляем окончание:</p>
<table><tr><th></th><th>wohnen — жить</th><th>arbeiten — работать</th></tr>
<tr><td>ich</td><td>wohn<b>e</b></td><td>arbeit<b>e</b></td></tr>
<tr><td>du</td><td>wohn<b>st</b></td><td>arbeit<b>est</b></td></tr>
<tr><td>er/sie/es</td><td>wohn<b>t</b></td><td>arbeit<b>et</b></td></tr>
<tr><td>wir</td><td>wohn<b>en</b></td><td>arbeit<b>en</b></td></tr>
<tr><td>ihr</td><td>wohn<b>t</b></td><td>arbeit<b>et</b></td></tr>
<tr><td>sie/Sie</td><td>wohn<b>en</b></td><td>arbeit<b>en</b></td></tr></table>
<p>Если основа на <i>-t, -d</i> — вставляем <i>e</i>: <span class="de">du arbeitest</span>. Основа на <i>-s, -ß, -z</i> — у du только <i>-t</i>: <span class="de">du heißt</span>.</p>
<p><b>Сильные глаголы</b> меняют гласную у du и er: <span class="de">fahren → du fährst, er fährt</span>; <span class="de">essen → du isst</span>; <span class="de">sehen → er sieht</span>; <span class="de">nehmen → er nimmt</span>; <span class="de">sprechen → er spricht</span>.</p>`},

{id:'satz', t:'Satzbau', ru:'Порядок слов', html:`
<p><b>Главное правило: глагол — на втором месте.</b> На первом может стоять что угодно, но тогда подлежащее уходит за глагол:</p>
<table><tr><th>1</th><th>2 (глагол)</th><th>…</th></tr>
<tr><td><span class="de">Ich</span></td><td><span class="de">arbeite</span></td><td><span class="de">heute.</span></td></tr>
<tr><td><span class="de">Heute</span></td><td><span class="de">arbeite</span></td><td><span class="de">ich.</span></td></tr>
<tr><td><span class="de">In Berlin</span></td><td><span class="de">wohnt</span></td><td><span class="de">meine Schwester.</span></td></tr></table>
<p><b>Вопрос с вопросительным словом</b> — тоже глагол вторым: <span class="de">Wo wohnst du?</span> Слова: <span class="de">wer</span> кто, <span class="de">was</span> что, <span class="de">wo</span> где, <span class="de">woher</span> откуда, <span class="de">wohin</span> куда, <span class="de">wann</span> когда, <span class="de">wie</span> как, <span class="de">warum</span> почему, <span class="de">wie viel</span> сколько.</p>
<p><b>Вопрос «да/нет»</b> — глагол первым: <span class="de">Wohnst du hier?</span></p>`},

{id:'possessiv', t:'mein, dein…', ru:'Притяжательные местоимения', html:`
<table><tr><th></th><th>der / das</th><th>die / множ.</th></tr>
<tr><td>я → мой</td><td><span class="de">mein</span> Bruder</td><td><span class="de">meine</span> Mutter</td></tr>
<tr><td>ты → твой</td><td><span class="de">dein</span></td><td><span class="de">deine</span></td></tr>
<tr><td>он → его</td><td><span class="de">sein</span></td><td><span class="de">seine</span></td></tr>
<tr><td>она → её</td><td><span class="de">ihr</span></td><td><span class="de">ihre</span></td></tr>
<tr><td>мы → наш</td><td><span class="de">unser</span></td><td><span class="de">unsere</span></td></tr>
<tr><td>Вы → Ваш</td><td><span class="de">Ihr</span></td><td><span class="de">Ihre</span></td></tr></table>
<p>Окончания такие же, как у <span class="de">ein / eine</span>. Русского «свой» нет: <span class="de">Er liebt seine Frau</span> — «он любит свою (его) жену».</p>`},

{id:'moechte', t:'Ich möchte…', ru:'Вежливая просьба', html:`
<p><span class="de">möchte</span> — «хотел бы». Самый вежливый способ что-то заказать или попросить.</p>
<table><tr><td>ich möchte</td><td>wir möchten</td></tr><tr><td>du möchtest</td><td>ihr möchtet</td></tr><tr><td>er/sie möchte</td><td>sie/Sie möchten</td></tr></table>
<p>То, что вы хотите, стоит в винительном падеже. Меняется только мужской род: <span class="de">der Kaffee → einen Kaffee</span>. Женский и средний — без изменений: <span class="de">eine Cola, ein Wasser</span>.</p>
<p>С другим глаголом он уходит в конец: <span class="de">Ich möchte bitte <b>zahlen</b>.</span></p>`},

{id:'plural', t:'Plural', ru:'Множественное число', html:`
<p>Единого окончания нет — учите множественное вместе со словом. Артикль всегда <span class="de">die</span>.</p>
<table><tr><th>Тип</th><th>Пример</th></tr>
<tr><td>-e (часто с умлаутом)</td><td><span class="de">der Tag → die Tage</span>, <span class="de">der Stuhl → die Stühle</span></td></tr>
<tr><td>-(e)n — почти все слова женского рода</td><td><span class="de">die Tomate → die Tomaten</span>, <span class="de">die Frau → die Frauen</span></td></tr>
<tr><td>-er (+ умлаут)</td><td><span class="de">das Kind → die Kinder</span>, <span class="de">das Buch → die Bücher</span></td></tr>
<tr><td>-s — заимствования</td><td><span class="de">das Auto → die Autos</span></td></tr>
<tr><td>без окончания (-er, -el, -en)</td><td><span class="de">der Lehrer → die Lehrer</span>, <span class="de">der Apfel → die Äpfel</span></td></tr></table>`},

{id:'akk', t:'Akkusativ', ru:'Кого? Что?', html:`
<p>Прямое дополнение (кого? что?) стоит в винительном падеже. <b>Меняется только мужской род:</b></p>
<table><tr><th></th><th>Мужской</th><th>Женский</th><th>Средний</th><th>Множ.</th></tr>
<tr><td>Кто? Что?</td><td>der / ein / kein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td>Кого? Что?</td><td><b>den / einen / keinen</b></td><td>die / eine</td><td>das / ein</td><td>die</td></tr></table>
<p><span class="de">Ich habe einen Bruder. Ich sehe den Bus. Ich trinke keinen Kaffee.</span></p>
<p>Местоимения: ich → <span class="de">mich</span>, du → <span class="de">dich</span>, er → <span class="de">ihn</span>, sie → sie, wir → <span class="de">uns</span>.</p>
<p><b>kein или nicht?</b> <span class="de">kein</span> — вместо <span class="de">ein</span> или существительного без артикля: <span class="de">Ich habe keine Zeit.</span> <span class="de">nicht</span> — во всех остальных случаях: <span class="de">Ich komme nicht. Das ist nicht teuer. Das ist nicht mein Auto.</span></p>`},

{id:'trennbar', t:'Trennbare Verben', ru:'Отделяемые приставки и время', html:`
<p>У многих глаголов приставка в предложении уходит <b>в самый конец</b>:</p>
<table><tr><th>Глагол</th><th>В предложении</th></tr>
<tr><td><span class="de">aufstehen</span> — вставать</td><td><span class="de">Ich stehe um 7 Uhr auf.</span></td></tr>
<tr><td><span class="de">anfangen</span> — начинать</td><td><span class="de">Der Kurs fängt um 9 an.</span></td></tr>
<tr><td><span class="de">einkaufen</span> — делать покупки</td><td><span class="de">Wir kaufen am Samstag ein.</span></td></tr>
<tr><td><span class="de">fernsehen</span> — смотреть ТВ</td><td><span class="de">Er sieht am Abend fern.</span></td></tr>
<tr><td><span class="de">anrufen</span> — звонить</td><td><span class="de">Ich rufe dich an.</span></td></tr></table>
<p><b>Время:</b> <span class="de">um 8 Uhr</span> — в 8 часов; <span class="de">Viertel nach acht</span> — 8:15; <span class="de">halb neun</span> — 8:30 (!); <span class="de">Viertel vor neun</span> — 8:45.</p>`},

{id:'wo', t:'Wo?', ru:'Где? Предлоги места', html:`
<p>На вопрос <b>где?</b> предлоги <span class="de">in, an, auf, neben, vor, hinter, über, unter, zwischen</span> требуют дательного падежа:</p>
<table><tr><th></th><th>der → dem</th><th>die → der</th><th>das → dem</th></tr>
<tr><td>пример</td><td><span class="de">im (in dem) Park</span></td><td><span class="de">in der Stadt</span></td><td><span class="de">neben dem Haus</span></td></tr></table>
<p>Слияния: <span class="de">in dem → im</span>, <span class="de">an dem → am</span>.</p>
<p><span class="de">es gibt</span> — «есть, имеется»: <span class="de">Hier gibt es einen Supermarkt.</span></p>`},

{id:'modal', t:'Modalverben', ru:'Модальные глаголы', html:`
<table><tr><th></th><th>können<br>мочь, уметь</th><th>müssen<br>быть должным</th><th>wollen<br>хотеть</th><th>dürfen<br>можно</th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td></tr>
<tr><td>er/sie</td><td>kann</td><td>muss</td><td>will</td><td>darf</td></tr>
<tr><td>wir/sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td></tr></table>
<p>У ich и er/sie — одинаковая форма, без окончания. Второй глагол — в инфинитиве <b>в конце</b>: <span class="de">Ich kann gut <b>schwimmen</b>. Du musst heute <b>arbeiten</b>.</span></p>
<p><span class="de">Kann ich hier parken?</span> — можно здесь припарковаться? <span class="de">Hier darf man nicht rauchen.</span> — здесь нельзя курить.</p>`},

{id:'zeit', t:'um, am, im', ru:'Предлоги времени', html:`
<table><tr><th>Предлог</th><th>Когда</th><th>Пример</th></tr>
<tr><td><span class="de">um</span></td><td>точное время</td><td><span class="de">um 10 Uhr</span></td></tr>
<tr><td><span class="de">am</span></td><td>дни, части дня</td><td><span class="de">am Montag, am Abend, am Wochenende</span></td></tr>
<tr><td><span class="de">im</span></td><td>месяцы, времена года</td><td><span class="de">im Mai, im Winter</span></td></tr>
<tr><td><span class="de">von … bis</span></td><td>с … до</td><td><span class="de">von 9 bis 17 Uhr</span></td></tr></table>
<p>Но: <span class="de">in der Nacht</span> — ночью. Направление: <span class="de">nach Berlin</span> (в город), <span class="de">zum Bahnhof</span> (к месту), <span class="de">nach Hause</span> — домой, <span class="de">zu Hause</span> — дома.</p>`},

{id:'dativ', t:'Dativ', ru:'Кому? С кем? Где?', html:`
<p>Дательный падеж нужен после предлогов <span class="de">mit, bei, nach, aus, von, zu, seit</span> — всегда, и после глаголов вроде <span class="de">helfen, danken, gefallen</span>.</p>
<table><tr><th></th><th>Мужской</th><th>Женский</th><th>Средний</th><th>Множ.</th></tr>
<tr><td>определённый</td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>den</b> (+n)</td></tr>
<tr><td>неопределённый</td><td><b>einem</b></td><td><b>einer</b></td><td><b>einem</b></td><td>—</td></tr></table>
<p><span class="de">Ich fahre mit dem Bus. Ich wohne bei meiner Mutter. Ich gehe zum (zu dem) Arzt. Ich komme aus der Arbeit.</span></p>
<p>Местоимения: <span class="de">mir</span> мне, <span class="de">dir</span> тебе, <span class="de">ihm</span> ему, <span class="de">ihr</span> ей, <span class="de">uns</span> нам, <span class="de">Ihnen</span> Вам. <span class="de">Wie geht es dir?</span> — «как идёт тебе?»</p>`},

{id:'weh', t:'Gesundheit', ru:'Говорим о здоровье', html:`
<p>Три способа сказать «болит»:</p>
<table><tr><td><span class="de">Ich habe Kopfschmerzen.</span></td><td>часть тела + Schmerzen</td></tr>
<tr><td><span class="de">Mein Bauch tut weh.</span></td><td>… tut weh</td></tr>
<tr><td><span class="de">Mir tut der Rücken weh.</span></td><td>Mir (мне) + tut … weh</td></tr></table>
<p>Если болит несколько: <span class="de">Meine Füße tun weh.</span> Полезно: <span class="de">Ich bin krank</span> — я болен, <span class="de">Ich bin erkältet</span> — я простужен, <span class="de">Gute Besserung!</span> — выздоравливай!</p>`},

{id:'perfekt', t:'Perfekt', ru:'Разговорное прошедшее', html:`
<p>В разговоре о прошлом немцы почти всегда используют Perfekt: <b>haben/sein</b> на втором месте + <b>причастие</b> в конце.</p>
<p><span class="de">Ich <b>habe</b> gestern Pizza <b>gegessen</b>.</span> — Я вчера ел пиццу.</p>
<table><tr><th>Тип</th><th>Как образуется</th><th>Пример</th></tr>
<tr><td>слабые</td><td>ge- + основа + -t</td><td><span class="de">machen → gemacht, kaufen → gekauft</span></td></tr>
<tr><td>сильные</td><td>ge- + (иная) основа + -en</td><td><span class="de">sehen → gesehen, trinken → getrunken</span></td></tr>
<tr><td>отделяемые</td><td>ge внутри</td><td><span class="de">einkaufen → eingekauft, aufstehen → aufgestanden</span></td></tr>
<tr><td>на -ieren, be-, ver-</td><td>без ge-</td><td><span class="de">studieren → studiert, besuchen → besucht</span></td></tr></table>
<p><b>sein</b> — с глаголами движения и изменения состояния: <span class="de">Ich bin nach Hause gegangen. Er ist gefahren. Wir sind aufgestanden.</span> Все остальные — с <b>haben</b>.</p>`},

{id:'gern', t:'gern', ru:'Люблю / не люблю', html:`
<p><span class="de">gern</span> после глагола = «люблю (делать)»:</p>
<table><tr><td><span class="de">Ich lese gern.</span></td><td>Я люблю читать.</td></tr>
<tr><td><span class="de">Ich koche nicht gern.</span></td><td>Я не люблю готовить.</td></tr>
<tr><td><span class="de">Ich trinke lieber Tee.</span></td><td>Я больше люблю чай.</td></tr>
<tr><td><span class="de">Am liebsten spiele ich Fußball.</span></td><td>Больше всего люблю играть в футбол.</td></tr></table>
<p>Про людей и вещи: <span class="de">Ich mag Musik. Ich mag dich.</span> (mögen: ich mag, du magst, er mag).</p>
<p>Для рассказа о себе (как на экзамене A1, Teil «Sich vorstellen»): имя, возраст, страна, город, языки, работа, хобби.</p>`}
],

/* ---------- упражнения к грамматике ----------
   q — фраза с ___, a — верный ответ, o — варианты; или b — собрать фразу из слов. */
drills: {
sein: {t:'sein und haben', items:[
 {q:'Ich ___ müde.', a:'bin', o:['bin','bist','ist','sind'], ru:'Я устал.'},
 {q:'Du ___ sehr nett.', a:'bist', o:['bin','bist','ist','seid'], ru:'Ты очень милый.'},
 {q:'Er ___ Lehrer.', a:'ist', o:['bin','bist','ist','sind'], ru:'Он учитель.'},
 {q:'Wir ___ aus Litauen.', a:'sind', o:['sind','seid','ist','bin'], ru:'Мы из Литвы.'},
 {q:'Ihr ___ zu spät.', a:'seid', o:['sind','seid','ist','bist'], ru:'Вы (ребята) опоздали.'},
 {q:'___ Sie Frau Müller?', a:'Sind', o:['Sind','Ist','Seid','Bist'], ru:'Вы госпожа Мюллер?'},
 {q:'Ich ___ eine Frage.', a:'habe', o:['habe','hast','hat','haben'], ru:'У меня вопрос.'},
 {q:'___ du Zeit?', a:'Hast', o:['Habe','Hast','Hat','Habt'], ru:'У тебя есть время?'},
 {q:'Sie ___ zwei Kinder.', a:'hat', o:['habe','hast','hat','habt'], ru:'У неё двое детей.'},
 {q:'Wir ___ keinen Hunger.', a:'haben', o:['haben','habt','hat','hast'], ru:'Мы не голодны.'},
 {q:'___ ihr ein Auto?', a:'Habt', o:['Haben','Habt','Hat','Hast'], ru:'У вас (ребята) есть машина?'},
 {q:'Das ___ mein Freund.', a:'ist', o:['ist','hat','sind','bin'], ru:'Это мой друг.'},
 {q:'Ich ___ dreißig Jahre alt.', a:'bin', o:['bin','habe','ist','hat'], ru:'Мне тридцать лет.'},
 {q:'Er ___ Kopfschmerzen.', a:'hat', o:['ist','hat','sind','habt'], ru:'У него болит голова.'},
 {b:'Ich bin nicht verheiratet.', ru:'Я не женат.'},
 {b:'Hast du heute Zeit?', ru:'У тебя есть сегодня время?'}
]},
artikel: {t:'der, die, das', items:[
 {q:'___ Tisch ist neu.', a:'Der', o:['Der','Die','Das'], ru:'Стол новый.'},
 {q:'___ Lampe ist kaputt.', a:'Die', o:['Der','Die','Das'], ru:'Лампа сломана.'},
 {q:'___ Buch ist interessant.', a:'Das', o:['Der','Die','Das'], ru:'Книга интересная.'},
 {q:'___ Zeitung liegt hier.', a:'Die', o:['Der','Die','Das'], ru:'Газета лежит здесь.'},
 {q:'___ Mädchen heißt Lena.', a:'Das', o:['Der','Die','Das'], ru:'Девочку зовут Лена.'},
 {q:'___ Montag ist schwer.', a:'Der', o:['Der','Die','Das'], ru:'Понедельник тяжёлый.'},
 {q:'___ Kinder spielen.', a:'Die', o:['Der','Die','Das'], ru:'Дети играют.'},
 {q:'Das ist ___ Apfel.', a:'ein', o:['ein','eine'], ru:'Это яблоко.'},
 {q:'Das ist ___ Tasche.', a:'eine', o:['ein','eine'], ru:'Это сумка.'},
 {q:'Das ist ___ Haus.', a:'ein', o:['ein','eine'], ru:'Это дом.'},
 {q:'___ Wohnung ist groß.', a:'Die', o:['Der','Die','Das'], ru:'Квартира большая.'},
 {q:'___ Auto ist rot.', a:'Das', o:['Der','Die','Das'], ru:'Машина красная.'},
 {q:'___ Kaffee ist heiß.', a:'Der', o:['Der','Die','Das'], ru:'Кофе горячий.'},
 {q:'___ Information ist wichtig.', a:'Die', o:['Der','Die','Das'], ru:'Информация важная.'},
 {b:'Das ist eine Lampe.', ru:'Это лампа.'}
]},
verben: {t:'Präsens', items:[
 {q:'Ich ___ in Vilnius. (wohnen)', a:'wohne', o:['wohne','wohnst','wohnt','wohnen'], ru:'Я живу в Вильнюсе.'},
 {q:'Wo ___ du? (arbeiten)', a:'arbeitest', o:['arbeitest','arbeitst','arbeitet','arbeiten'], ru:'Где ты работаешь?'},
 {q:'Er ___ gut Deutsch. (sprechen)', a:'spricht', o:['spricht','sprecht','sprechst','sprechen'], ru:'Он хорошо говорит по-немецки.'},
 {q:'Wir ___ Kaffee. (trinken)', a:'trinken', o:['trinken','trinkt','trinke','trinkst'], ru:'Мы пьём кофе.'},
 {q:'Wie ___ du? (heißen)', a:'heißt', o:['heißt','heißst','heiße','heißen'], ru:'Как тебя зовут?'},
 {q:'Sie ___ nach Berlin. (fahren, она)', a:'fährt', o:['fährt','fahrt','fährst','fahren'], ru:'Она едет в Берлин.'},
 {q:'___ du Fleisch? (essen)', a:'Isst', o:['Isst','Esst','Esse','Essen'], ru:'Ты ешь мясо?'},
 {q:'Ihr ___ sehr gut. (kochen)', a:'kocht', o:['kocht','kochst','kochen','koche'], ru:'Вы (ребята) отлично готовите.'},
 {q:'Er ___ einen Film. (sehen)', a:'sieht', o:['sieht','seht','siehst','sehen'], ru:'Он смотрит фильм.'},
 {q:'Ich ___ den Bus. (nehmen)', a:'nehme', o:['nehme','nimmst','nimmt','nehmen'], ru:'Я сажусь на автобус.'},
 {q:'Du ___ das Taxi. (nehmen)', a:'nimmst', o:['nehmst','nimmst','nimmt','nehmt'], ru:'Ты берёшь такси.'},
 {q:'Was ___ Sie? (machen)', a:'machen', o:['machen','macht','machst','mache'], ru:'Чем вы занимаетесь?'},
 {q:'Sie ___ Deutsch. (lernen, они)', a:'lernen', o:['lernen','lernt','lernst','lerne'], ru:'Они учат немецкий.'},
 {q:'Er ___ ein Buch. (lesen)', a:'liest', o:['liest','lest','lese','lesen'], ru:'Он читает книгу.'},
 {b:'Meine Schwester arbeitet in Berlin.', ru:'Моя сестра работает в Берлине.'},
 {b:'Fährst du heute nach Hause?', ru:'Ты сегодня едешь домой?'}
]},
satz: {t:'Satzbau', items:[
 {b:'Heute arbeite ich nicht.', ru:'Сегодня я не работаю.'},
 {b:'Am Montag habe ich einen Kurs.', ru:'В понедельник у меня курс.'},
 {b:'Wo wohnst du?', ru:'Где ты живёшь?'},
 {b:'Woher kommen Sie?', ru:'Откуда вы?'},
 {b:'Sprichst du Englisch?', ru:'Ты говоришь по-английски?'},
 {b:'In Berlin wohnt mein Bruder.', ru:'В Берлине живёт мой брат.'},
 {b:'Wann beginnt der Film?', ru:'Когда начинается фильм?'},
 {b:'Morgen fahren wir nach München.', ru:'Завтра мы едем в Мюнхен.'},
 {q:'___ ist das? — Das ist mein Kollege.', a:'Wer', o:['Wer','Was','Wo','Wie'], ru:'Кто это? — Это мой коллега.'},
 {q:'___ kommst du? — Aus Litauen.', a:'Woher', o:['Wo','Woher','Wohin','Wann'], ru:'Откуда ты? — Из Литвы.'},
 {q:'___ fährst du? — Nach Hause.', a:'Wohin', o:['Wo','Woher','Wohin','Wie'], ru:'Куда ты едешь? — Домой.'},
 {q:'___ kostet das? — Fünf Euro.', a:'Wie viel', o:['Wie viel','Was','Wann','Wie'], ru:'Сколько это стоит? — Пять евро.'},
 {q:'___ lernst du Deutsch? — Für die Arbeit.', a:'Warum', o:['Warum','Wann','Wo','Wer'], ru:'Почему ты учишь немецкий? — Для работы.'},
 {q:'Am Abend ___ ich Musik.', a:'höre', o:['höre','ich höre','hören'], ru:'Вечером я слушаю музыку.'}
]},
akk: {t:'Akkusativ · kein · nicht', items:[
 {q:'Ich habe ___ Bruder.', a:'einen', o:['ein','einen','eine','einem'], ru:'У меня есть брат.'},
 {q:'Ich sehe ___ Bus.', a:'den', o:['der','den','dem','die'], ru:'Я вижу автобус.'},
 {q:'Ich kaufe ___ Tasche.', a:'eine', o:['ein','einen','eine'], ru:'Я покупаю сумку.'},
 {q:'Wir brauchen ___ Auto.', a:'ein', o:['ein','einen','eine'], ru:'Нам нужна машина.'},
 {q:'Ich trinke ___ Kaffee.', a:'keinen', o:['kein','keinen','keine','nicht'], ru:'Я не пью кофе.'},
 {q:'Ich habe ___ Zeit.', a:'keine', o:['kein','keinen','keine','nicht'], ru:'У меня нет времени.'},
 {q:'Das ist ___ teuer.', a:'nicht', o:['kein','keine','nicht'], ru:'Это недорого.'},
 {q:'Er kommt heute ___.', a:'nicht', o:['kein','keinen','nicht'], ru:'Он сегодня не придёт.'},
 {q:'Ich liebe ___. (du)', a:'dich', o:['dich','dir','du'], ru:'Я люблю тебя.'},
 {q:'Kennst du ___? (er)', a:'ihn', o:['er','ihn','ihm'], ru:'Ты его знаешь?'},
 {q:'Ich nehme ___ Salat.', a:'den', o:['der','den','das'], ru:'Я возьму салат.'},
 {q:'Gibt es hier ___ Supermarkt?', a:'einen', o:['ein','einen','eine'], ru:'Здесь есть супермаркет?'},
 {q:'Das ist ___ Problem.', a:'kein', o:['kein','keinen','nicht'], ru:'Это не проблема.'},
 {b:'Ich habe keinen Hunger.', ru:'Я не голоден.'},
 {b:'Ich verstehe dich nicht.', ru:'Я тебя не понимаю.'}
]},
modal: {t:'Modalverben', items:[
 {q:'Ich ___ gut schwimmen.', a:'kann', o:['kann','kannst','können','könnt'], ru:'Я хорошо умею плавать.'},
 {q:'Du ___ heute arbeiten.', a:'musst', o:['muss','musst','müssen','müsst'], ru:'Ты должен сегодня работать.'},
 {q:'Er ___ nach Hause gehen.', a:'will', o:['will','willst','wollen','wollt'], ru:'Он хочет пойти домой.'},
 {q:'Hier ___ man nicht rauchen.', a:'darf', o:['darf','darfst','dürfen','muss'], ru:'Здесь нельзя курить.'},
 {q:'___ ich hier parken?', a:'Kann', o:['Kann','Kannst','Können','Muss'], ru:'Можно мне здесь припарковаться?'},
 {q:'Wir ___ morgen früh aufstehen.', a:'müssen', o:['muss','müssen','müsst','musst'], ru:'Нам завтра рано вставать.'},
 {q:'___ Sie mir helfen?', a:'Können', o:['Kann','Können','Könnt','Kannst'], ru:'Можете мне помочь?'},
 {q:'Ihr ___ hier nicht spielen.', a:'dürft', o:['darf','dürft','dürfen','darfst'], ru:'Вам (ребята) здесь нельзя играть.'},
 {q:'Was ___ du trinken?', a:'willst', o:['will','willst','wollen','wollt'], ru:'Что ты хочешь пить?'},
 {q:'Ich kann heute nicht ___.', a:'kommen', o:['kommen','komme','kommt'], ru:'Я не могу сегодня прийти.'},
 {b:'Ich muss heute lange arbeiten.', ru:'Мне сегодня нужно долго работать.'},
 {b:'Kannst du mir helfen?', ru:'Ты можешь мне помочь?'},
 {b:'Wir wollen am Wochenende Fußball spielen.', ru:'На выходных мы хотим поиграть в футбол.'}
]},
dativ: {t:'Dativ', items:[
 {q:'Ich fahre mit ___ Bus.', a:'dem', o:['der','den','dem','das'], ru:'Я еду на автобусе.'},
 {q:'Ich fahre mit ___ U-Bahn.', a:'der', o:['der','die','dem','den'], ru:'Я еду на метро.'},
 {q:'Er wohnt bei ___ Eltern.', a:'seinen', o:['seine','seinen','seinem','seiner'], ru:'Он живёт у родителей.'},
 {q:'Ich gehe zu ___ Arzt.', a:'dem', o:['der','den','dem'], ru:'Я иду к врачу.'},
 {q:'Wir treffen uns nach ___ Arbeit.', a:'der', o:['die','der','dem'], ru:'Встречаемся после работы.'},
 {q:'Das Buch ist von ___ Freundin.', a:'meiner', o:['meine','meiner','meinem','meinen'], ru:'Книга от моей подруги.'},
 {q:'Ich lerne seit ___ Jahr Deutsch.', a:'einem', o:['ein','einen','einem','einer'], ru:'Я учу немецкий год.'},
 {q:'Kannst du ___ helfen? (ich)', a:'mir', o:['mich','mir','ich'], ru:'Ты можешь мне помочь?'},
 {q:'Wie geht es ___? (du)', a:'dir', o:['dich','dir','du'], ru:'Как у тебя дела?'},
 {q:'Ich danke ___. (Sie)', a:'Ihnen', o:['Sie','Ihnen','Ihr'], ru:'Благодарю вас.'},
 {q:'Die Katze ist unter ___ Tisch.', a:'dem', o:['der','den','dem'], ru:'Кошка под столом.'},
 {q:'Ich wohne in ___ Stadt.', a:'der', o:['die','der','dem'], ru:'Я живу в городе.'},
 {q:'Das Handy liegt ___ Tisch. (an + dem)', a:'am', o:['am','im','zum'], ru:'Телефон лежит на столе.'},
 {b:'Ich fahre mit dem Zug nach Berlin.', ru:'Я еду на поезде в Берлин.'},
 {b:'Wir gehen heute zum Arzt.', ru:'Мы сегодня идём к врачу.'}
]},
perfekt: {t:'Perfekt', items:[
 {q:'Ich ___ gestern Fußball gespielt.', a:'habe', o:['habe','bin','hat','ist'], ru:'Вчера я играл в футбол.'},
 {q:'Wir ___ nach Hamburg gefahren.', a:'sind', o:['haben','sind','hat','ist'], ru:'Мы поехали в Гамбург.'},
 {q:'Er ___ um sieben Uhr aufgestanden.', a:'ist', o:['hat','ist','habe','bin'], ru:'Он встал в семь.'},
 {q:'Hast du schon ___? (essen)', a:'gegessen', o:['gegessen','geesst','gegesst','essen'], ru:'Ты уже поел?'},
 {q:'Ich habe einen Kaffee ___. (trinken)', a:'getrunken', o:['getrinkt','getrunken','getranken','trinkte'], ru:'Я выпил кофе.'},
 {q:'Was hast du am Wochenende ___? (machen)', a:'gemacht', o:['gemacht','gemachen','macht','gemachtet'], ru:'Что ты делал на выходных?'},
 {q:'Wir haben im Supermarkt ___. (einkaufen)', a:'eingekauft', o:['eingekauft','geeinkauft','einkauft','eingekaufen'], ru:'Мы закупились в супермаркете.'},
 {q:'Sie hat Medizin ___. (studieren)', a:'studiert', o:['studiert','gestudiert','studieren','gestudieren'], ru:'Она изучала медицину.'},
 {q:'Ich ___ zu Hause geblieben.', a:'bin', o:['habe','bin','ist','hat'], ru:'Я остался дома.'},
 {q:'Hast du den Film ___? (sehen)', a:'gesehen', o:['gesehen','gesieht','gesehnt','sehen'], ru:'Ты посмотрел фильм?'},
 {q:'Er hat mich ___. (anrufen)', a:'angerufen', o:['angerufen','geanrufen','anrufen','angeruft'], ru:'Он мне позвонил.'},
 {q:'Ich habe meine Oma ___. (besuchen)', a:'besucht', o:['besucht','gebesucht','besuchen','gesucht'], ru:'Я навестил бабушку.'},
 {b:'Ich habe gestern lange gearbeitet.', ru:'Вчера я долго работал.'},
 {b:'Wir sind am Sonntag ins Kino gegangen.', ru:'В воскресенье мы ходили в кино.'},
 {b:'Hast du gut geschlafen?', ru:'Ты хорошо спал?'}
]}
},

/* ---------- разговоры: собеседник говорит, вы отвечаете ---------- */
scenes: [
{id:'hallo', t:'Auf der Party', ru:'Знакомство на вечеринке', who:'Lena', icon:'wave', steps:[
 {npc:'Hallo! Ich bin Lena. Und wer bist du?', ru:'Привет! Я Лена. А ты кто?', task:'Поздоровайтесь и назовите своё имя.', say:['Hallo! Ich bin *.','Hallo, ich heiße *.','Hallo! Ich heiße *.','Hallo, ich bin *.','Ich heiße *.','Ich bin *.','Hallo! Mein Name ist *.'], dis:['Sie','heißen']},
 {npc:'Freut mich! Woher kommst du?', ru:'Приятно! Откуда ты?', fill:'Litauen', task:'Скажите, откуда вы родом (любая страна или город).', say:['Ich komme aus *.','Aus *.'], dis:['in','wohne']},
 {npc:'Und wo wohnst du jetzt?', ru:'А где ты сейчас живёшь?', fill:'Vilnius', task:'Скажите, что живёте в Вильнюсе (или своём городе).', say:['Ich wohne in *.','In *.','Jetzt wohne ich in *.'], dis:['aus','komme']},
 {npc:'Cool! Wie geht\'s dir?', ru:'Круто! Как дела?', task:'Ответьте «Спасибо, хорошо. А у тебя?»', say:['Danke, gut. Und dir?','Gut, danke. Und dir?','Danke, gut! Und dir?','Sehr gut, danke. Und dir?'], dis:['Ihnen','Sie']},
 {npc:'Auch gut, danke! Ich muss jetzt los. Tschüss!', ru:'Тоже хорошо, спасибо! Мне пора. Пока!', task:'Попрощайтесь по-дружески.', say:['Tschüss!','Tschüss, Lena!','Bis bald!','Tschüss! Bis bald!','Ciao!'], dis:['Wiedersehen','Auf']}
]},
{id:'familie', t:'Fotos', ru:'Разговор о семье', who:'Kollegin Sara', icon:'family', steps:[
 {npc:'Ist das ein Foto von deiner Familie?', ru:'Это фото твоей семьи?', task:'Скажите «Да, это моя семья».', say:['Ja, das ist meine Familie.','Ja, das ist meine Familie!'], dis:['mein','ist']},
 {npc:'Und wer ist das?', ru:'А кто это?', task:'Скажите «Это мой брат».', say:['Das ist mein Bruder.','Das ist mein Bruder!'], dis:['meine','Schwester']},
 {npc:'Wie heißt er?', ru:'Как его зовут?', fill:'Max', task:'Назовите имя брата.', say:['Er heißt *.','Sein Name ist *.'], dis:['sie','heiße']},
 {npc:'Bist du verheiratet?', ru:'Ты женат?', task:'Ответьте «да, я женат» или «нет, я не женат».', say:['Ja, ich bin verheiratet.','Nein, ich bin nicht verheiratet.','Nein, ich bin ledig.','Ja.','Nein.'], dis:['habe','kein']},
 {npc:'Hast du Kinder?', ru:'У тебя есть дети?', task:'Ответьте: «Нет, у меня нет детей» или «Да, у меня … детей».', say:['Nein, ich habe keine Kinder.','Ja, ich habe * Kinder.','Ja, ich habe ein Kind.','Ja, ich habe einen Sohn.','Ja, ich habe eine Tochter.','Nein.'], dis:['nicht','bin']}
]},
{id:'cafe', t:'Im Café', ru:'Заказ в кафе', who:'Kellner', icon:'coffee', steps:[
 {npc:'Guten Tag! Was möchten Sie trinken?', ru:'Добрый день! Что будете пить?', task:'Закажите кофе.', say:['Ich möchte einen Kaffee, bitte.','Einen Kaffee, bitte.','Ich nehme einen Kaffee.','Ich hätte gern einen Kaffee.'], dis:['ein','eine'], err:[{re:/\bein kaffee\b/, tip:'der Kaffee → <b>einen</b> Kaffee: после möchte мужской род в винительном падеже.'}]},
 {npc:'Mit Milch und Zucker?', ru:'С молоком и сахаром?', task:'Скажите: с молоком, без сахара.', say:['Mit Milch, ohne Zucker.','Mit Milch, aber ohne Zucker.','Nur mit Milch, bitte.','Mit Milch, ohne Zucker, bitte.'], dis:['und','kein']},
 {npc:'Möchten Sie auch etwas essen?', ru:'Хотите что-нибудь поесть?', task:'Попросите кусок пирога.', say:['Ja, ein Stück Kuchen, bitte.','Ein Stück Kuchen, bitte.','Ja, ich möchte ein Stück Kuchen.','Ich nehme ein Stück Kuchen.'], dis:['einen','eine']},
 {npc:'Gern. Sonst noch etwas?', ru:'С удовольствием. Что-нибудь ещё?', task:'Скажите «Нет, спасибо».', say:['Nein, danke.','Nein, danke. Das ist alles.','Nein danke, das ist alles.'], dis:['nicht','kein']},
 {npc:'…', ru:'(через полчаса)', task:'Попросите счёт.', say:['Die Rechnung, bitte!','Zahlen, bitte!','Ich möchte zahlen, bitte.','Ich möchte bitte zahlen.'], dis:['der','Rechnungen']},
 {npc:'Das macht acht Euro fünfzig.', ru:'С вас 8,50 €.', task:'Дайте 10 € и скажите, что сдачи не надо.', say:['Stimmt so.','Zehn Euro, stimmt so.','Stimmt so, danke.','Hier sind zehn Euro. Stimmt so.'], dis:['richtig','ist']}
]},
{id:'einkaufen', t:'Auf dem Markt', ru:'На рынке', who:'Verkäuferin', icon:'cart', steps:[
 {npc:'Guten Morgen! Was darf es sein?', ru:'Доброе утро! Что желаете?', task:'Попросите килограмм помидоров.', say:['Ein Kilo Tomaten, bitte.','Ich möchte ein Kilo Tomaten.','Ich hätte gern ein Kilo Tomaten.','Ich möchte ein Kilo Tomaten, bitte.'], dis:['von','Tomate']},
 {npc:'Bitte schön. Noch etwas?', ru:'Пожалуйста. Что-нибудь ещё?', task:'Спросите, есть ли у них яблоки.', say:['Haben Sie Äpfel?','Haben Sie auch Äpfel?'], dis:['Apfel','hast']},
 {npc:'Ja, natürlich. Wie viele möchten Sie?', ru:'Да, конечно. Сколько вам?', task:'Попросите шесть штук: «Шесть, пожалуйста».', say:['Sechs, bitte.','Sechs Äpfel, bitte.','Ich möchte sechs Äpfel.','Sechs Stück, bitte.'], dis:['sieben','sex']},
 {npc:'Sonst noch etwas?', ru:'Ещё что-нибудь?', task:'Скажите «Нет, это всё. Сколько это стоит?»', say:['Nein, das ist alles. Was kostet das?','Das ist alles. Was kostet das?','Nein, danke. Was kostet das?','Nein, das ist alles. Wie viel kostet das?'], dis:['kosten','wer']},
 {npc:'Das macht sechs Euro zwanzig.', ru:'С вас 6,20 €.', task:'Спросите, можно ли заплатить картой.', say:['Kann ich mit Karte zahlen?','Kann ich mit Karte bezahlen?'], dis:['kannst','bar']}
]},
{id:'tag', t:'Mein Tag', ru:'Обычный день', who:'Freund Max', icon:'clock', steps:[
 {npc:'Wann stehst du normalerweise auf?', ru:'Когда ты обычно встаёшь?', task:'Скажите, что встаёте в семь часов.', say:['Ich stehe um sieben Uhr auf.','Um sieben Uhr.','Um sieben.','Ich stehe um * Uhr auf.','Um * Uhr.'], dis:['am','aufstehe'], err:[{re:/aufstehe/, tip:'aufstehen — отделяемый глагол: Ich <b>stehe</b> um sieben Uhr <b>auf</b>.'}]},
 {npc:'Und wann fängt deine Arbeit an?', ru:'А когда начинается работа?', task:'Скажите: в девять часов.', say:['Um neun Uhr.','Meine Arbeit fängt um neun Uhr an.','Um neun.','Um * Uhr.','Sie fängt um neun Uhr an.'], dis:['am','halb']},
 {npc:'Was machst du am Abend?', ru:'Что делаешь вечером?', task:'Скажите, что вечером смотрите телевизор.', say:['Am Abend sehe ich fern.','Ich sehe fern.','Ich sehe am Abend fern.'], dis:['ich','fernsehe'], err:[{re:/am abend ich/, tip:'Глагол — на втором месте: Am Abend <b>sehe ich</b> fern.'}]},
 {npc:'Hast du am Wochenende Zeit?', ru:'У тебя есть время на выходных?', task:'Скажите «Да, на выходных я свободен».', say:['Ja, am Wochenende habe ich frei.','Ja, ich habe am Wochenende frei.','Ja, ich habe Zeit.','Ja, am Wochenende habe ich Zeit.'], dis:['bin','im']}
]},
{id:'weg', t:'Wo ist…?', ru:'Спрашиваем дорогу', who:'Passant', icon:'map', steps:[
 {npc:'(Вы останавливаете прохожего.)', ru:'', task:'Извинитесь и спросите, где вокзал.', say:['Entschuldigung, wo ist der Bahnhof?','Entschuldigung! Wo ist der Bahnhof?','Wo ist der Bahnhof?'], dis:['die','wohin']},
 {npc:'Gehen Sie hier geradeaus und dann links.', ru:'Идите прямо, а потом налево.', task:'Спросите, далеко ли это.', say:['Ist das weit?','Ist es weit?'], dis:['viel','wie']},
 {npc:'Nein, nur fünf Minuten zu Fuß.', ru:'Нет, всего пять минут пешком.', task:'Спросите, есть ли тут аптека.', say:['Gibt es hier eine Apotheke?','Gibt es hier auch eine Apotheke?'], dis:['ein','ist']},
 {npc:'Ja, die Apotheke ist neben der Bank, gegenüber vom Rathaus.', ru:'Да, аптека рядом с банком, напротив ратуши.', task:'Скажите, что не поняли, и попросите повторить.', say:['Ich verstehe nicht. Können Sie das bitte wiederholen?','Entschuldigung, können Sie das bitte wiederholen?','Können Sie das bitte wiederholen?','Noch einmal, bitte.','Wie bitte?'], dis:['kann','du']},
 {npc:'Neben der Bank. Ganz einfach!', ru:'Рядом с банком. Очень просто!', task:'Поблагодарите.', say:['Vielen Dank!','Danke schön!','Danke!','Vielen Dank! Auf Wiedersehen!'], dis:['bitte','gern']}
]},
{id:'bahnhof', t:'Am Schalter', ru:'В кассе вокзала', who:'Mitarbeiter', icon:'train', steps:[
 {npc:'Guten Tag, wohin möchten Sie?', ru:'Добрый день, куда вам?', task:'Попросите билет до Берлина.', say:['Eine Fahrkarte nach Berlin, bitte.','Nach Berlin, bitte.','Ich möchte eine Fahrkarte nach Berlin.','Einmal nach Berlin, bitte.'], dis:['zu','in'], err:[{re:/\b(zu|in) berlin\b/, tip:'В город — <b>nach</b>: nach Berlin.'}]},
 {npc:'Einfach oder hin und zurück?', ru:'В одну сторону или туда-обратно?', task:'Туда и обратно.', say:['Hin und zurück, bitte.','Hin und zurück.'], dis:['einfach','oder']},
 {npc:'Gern. Das macht neunundachtzig Euro.', ru:'Хорошо. С вас 89 евро.', task:'Спросите, когда отправляется поезд.', say:['Wann fährt der Zug?','Wann fährt der Zug ab?','Um wie viel Uhr fährt der Zug?'], dis:['wo','fahrt']},
 {npc:'Um zehn Uhr fünfzehn.', ru:'В 10:15.', task:'Спросите, с какого пути.', say:['Von welchem Gleis?','Von welchem Gleis fährt der Zug?','Welches Gleis?'], dis:['welche','wo']},
 {npc:'Von Gleis drei.', ru:'С третьего пути.', task:'Спросите, нужна ли пересадка.', say:['Muss ich umsteigen?'], dis:['musst','um']},
 {npc:'Nein, der Zug fährt direkt. Gute Reise!', ru:'Нет, поезд прямой. Хорошей поездки!', task:'Поблагодарите и попрощайтесь.', say:['Vielen Dank! Auf Wiedersehen!','Danke! Auf Wiedersehen!','Danke schön!','Vielen Dank!','Danke!'], dis:['Tschüs','bitte']}
]},
{id:'arzt', t:'In der Praxis', ru:'Звонок и приём у врача', who:'Ärztin', icon:'doctor', steps:[
 {npc:'Praxis Dr. Weber, guten Tag!', ru:'Практика доктора Вебера, добрый день!', task:'Скажите, что хотите записаться на приём.', say:['Guten Tag, ich möchte einen Termin machen.','Ich möchte einen Termin machen.','Guten Tag! Ich möchte einen Termin.','Ich brauche einen Termin.'], dis:['ein','Termine']},
 {npc:'Haben Sie morgen um neun Uhr Zeit?', ru:'У вас есть время завтра в девять?', task:'Ответьте, что завтра подходит.', say:['Ja, morgen passt gut.','Ja, das passt gut.','Ja, morgen passt.','Ja, ich habe Zeit.','Ja, gern.'], dis:['bin','gut']},
 {npc:'(На следующий день.) Was fehlt Ihnen?', ru:'Что вас беспокоит?', task:'Скажите, что у вас болит голова.', say:['Ich habe Kopfschmerzen.','Mein Kopf tut weh.','Mir tut der Kopf weh.'], dis:['bin','Kopf']},
 {npc:'Haben Sie auch Fieber?', ru:'У вас есть температура?', task:'Да, и ещё болит горло.', say:['Ja, und mein Hals tut weh.','Ja, und ich habe Halsschmerzen.','Ja. Mein Hals tut auch weh.','Ja, und der Hals tut weh.'], dis:['tun','bin']},
 {npc:'Seit wann haben Sie die Schmerzen?', ru:'С каких пор у вас боли?', task:'Два дня.', say:['Seit zwei Tagen.','Seit zwei Tage.'], dis:['vor','Tag'], err:[{re:/seit zwei tage$/, tip:'После seit — дательный падеж: seit zwei Tage<b>n</b>.'}]},
 {npc:'Sie sind erkältet. Bleiben Sie drei Tage zu Hause.', ru:'Вы простужены. Оставайтесь три дня дома.', task:'Попросите больничный.', say:['Ich brauche eine Krankmeldung.','Brauche ich eine Krankmeldung?','Kann ich eine Krankmeldung bekommen?','Ich brauche eine Krankmeldung, bitte.'], dis:['einen','Krank']}
]},
{id:'ich', t:'Sich vorstellen', ru:'Расскажите о себе', who:'Prüferin', icon:'user', steps:[
 {npc:'Guten Tag! Stellen Sie sich bitte vor. Wie heißen Sie?', ru:'Добрый день! Представьтесь, пожалуйста. Как вас зовут?', task:'Назовите имя.', say:['Ich heiße *.','Mein Name ist *.','Ich bin *.'], dis:['heißen','du']},
 {npc:'Wie alt sind Sie?', ru:'Сколько вам лет?', fill:'dreißig', task:'Скажите возраст (цифрами или словами).', say:['Ich bin * Jahre alt.','Ich bin *.','*.'], dis:['habe','Jahr'], err:[{re:/^ich habe/, tip:'Возраст — через sein: Ich <b>bin</b> … Jahre alt.'}]},
 {npc:'Was sind Sie von Beruf?', ru:'Кто вы по профессии?', fill:'Programmierer', task:'Скажите, кем работаете: «Я работаю …» или «Я — …».', say:['Ich arbeite als *.','Ich bin *.','Ich bin * von Beruf.'], dis:['ein','eine']},
 {npc:'Welche Sprachen sprechen Sie?', ru:'Какими языками вы владеете?', task:'Русский и немного немецкий.', say:['Ich spreche Russisch und ein bisschen Deutsch.','Russisch und ein bisschen Deutsch.','Ich spreche Russisch, Englisch und ein bisschen Deutsch.','Ich spreche Russisch und Deutsch.'], dis:['sprichst','russisch']},
 {npc:'Was machen Sie gern in Ihrer Freizeit?', ru:'Что вы любите делать в свободное время?', fill:'lese', task:'Скажите, что любите (читать / играть в футбол / готовить…).', say:['Ich * gern.','Ich * gern *.','In meiner Freizeit * ich gern.','In meiner Freizeit * ich gern *.'], dis:['mag','liebe']},
 {npc:'Was haben Sie letztes Wochenende gemacht?', ru:'Что вы делали в прошлые выходные?', task:'Скажите, что встретились с друзьями.', say:['Ich habe Freunde getroffen.','Am Wochenende habe ich Freunde getroffen.','Letztes Wochenende habe ich Freunde getroffen.','Ich habe meine Freunde getroffen.'], dis:['bin','getreffen']}
]}
],

/* ---------- словарь по темам (существительные с артиклем) ---------- */
topics: [
{id:'menschen', t:'Menschen', ru:'Люди и семья', words:[
 ['der Mann','мужчина; муж'],['die Frau','женщина; жена'],['das Kind','ребёнок'],['die Eltern','родители'],['die Mutter','мать'],['der Vater','отец'],['der Bruder','брат'],['die Schwester','сестра'],['der Sohn','сын'],['die Tochter','дочь'],['die Oma','бабушка'],['der Opa','дедушка'],['der Freund','друг'],['die Freundin','подруга'],['der Kollege','коллега'],['der Nachbar','сосед'],['das Baby','младенец'],['die Familie','семья'],['verheiratet','женат / замужем'],['ledig','холост']
]},
{id:'essen', t:'Essen und Trinken', ru:'Еда и напитки', words:[
 ['das Brot','хлеб'],['das Brötchen','булочка'],['die Butter','масло'],['der Käse','сыр'],['das Ei','яйцо'],['die Milch','молоко'],['der Kaffee','кофе'],['der Tee','чай'],['das Wasser','вода'],['der Saft','сок'],['das Bier','пиво'],['der Apfel','яблоко'],['die Kartoffel','картофель'],['die Tomate','помидор'],['das Fleisch','мясо'],['der Fisch','рыба'],['der Zucker','сахар'],['der Kuchen','пирог, торт'],['das Frühstück','завтрак'],['das Abendessen','ужин'],['lecker','вкусный'],['der Hunger','голод']
]},
{id:'zeit', t:'Zeit', ru:'Время и календарь', words:[
 ['der Montag','понедельник'],['der Dienstag','вторник'],['der Mittwoch','среда'],['der Donnerstag','четверг'],['der Freitag','пятница'],['der Samstag','суббота'],['der Sonntag','воскресенье'],['das Wochenende','выходные'],['der Tag','день'],['die Woche','неделя'],['der Monat','месяц'],['das Jahr','год'],['die Stunde','час'],['die Minute','минута'],['der Morgen','утро'],['der Abend','вечер'],['die Nacht','ночь'],['heute','сегодня'],['morgen','завтра'],['gestern','вчера'],['jetzt','сейчас'],['immer','всегда'],['oft','часто'],['manchmal','иногда']
]},
{id:'wohnung', t:'Wohnung', ru:'Дом и квартира', words:[
 ['die Wohnung','квартира'],['das Haus','дом'],['das Zimmer','комната'],['die Küche','кухня'],['das Bad','ванная'],['das Schlafzimmer','спальня'],['der Tisch','стол'],['der Stuhl','стул'],['das Bett','кровать'],['der Schrank','шкаф'],['die Lampe','лампа'],['das Fenster','окно'],['die Tür','дверь'],['der Schlüssel','ключ'],['die Miete','аренда, квартплата'],['der Balkon','балкон'],['groß','большой'],['klein','маленький'],['hell','светлый'],['ruhig','тихий']
]},
{id:'stadt', t:'Stadt und Verkehr', ru:'Город и транспорт', words:[
 ['die Stadt','город'],['die Straße','улица'],['der Bahnhof','вокзал'],['der Zug','поезд'],['der Bus','автобус'],['die U-Bahn','метро'],['das Auto','машина'],['das Fahrrad','велосипед'],['die Haltestelle','остановка'],['die Fahrkarte','билет'],['der Flughafen','аэропорт'],['die Apotheke','аптека'],['die Bank','банк; скамейка'],['der Supermarkt','супермаркет'],['das Restaurant','ресторан'],['die Post','почта'],['das Kino','кино'],['der Park','парк'],['links','налево'],['rechts','направо'],['geradeaus','прямо'],['weit','далеко']
]},
{id:'koerper', t:'Körper und Gesundheit', ru:'Тело и здоровье', words:[
 ['der Kopf','голова'],['das Auge','глаз'],['das Ohr','ухо'],['die Nase','нос'],['der Mund','рот'],['der Zahn','зуб'],['der Hals','горло, шея'],['der Arm','рука (от плеча)'],['die Hand','кисть, рука'],['der Bauch','живот'],['der Rücken','спина'],['das Bein','нога'],['der Fuß','ступня'],['der Arzt','врач'],['die Ärztin','врач (ж.)'],['das Krankenhaus','больница'],['der Termin','запись, встреча'],['das Fieber','температура'],['die Tablette','таблетка'],['krank','больной'],['gesund','здоровый']
]},
{id:'arbeit', t:'Arbeit und Freizeit', ru:'Работа и свободное время', words:[
 ['die Arbeit','работа'],['der Beruf','профессия'],['das Büro','офис'],['der Chef','начальник'],['der Computer','компьютер'],['das Handy','мобильный телефон'],['die E-Mail','электронное письмо'],['der Kurs','курс'],['die Schule','школа'],['das Hobby','хобби'],['der Sport','спорт'],['die Musik','музыка'],['das Buch','книга'],['der Film','фильм'],['die Reise','путешествие'],['der Urlaub','отпуск'],['das Wetter','погода'],['die Sonne','солнце'],['der Regen','дождь'],['frei','свободный']
]},
{id:'verben', t:'Verben', ru:'Главные глаголы', words:[
 ['sein','быть'],['haben','иметь'],['machen','делать'],['gehen','идти'],['fahren','ехать'],['kommen','приходить'],['wohnen','жить (где-то)'],['arbeiten','работать'],['lernen','учить'],['sprechen','говорить'],['verstehen','понимать'],['essen','есть'],['trinken','пить'],['kaufen','покупать'],['brauchen','нуждаться'],['nehmen','брать'],['sehen','видеть'],['lesen','читать'],['schreiben','писать'],['schlafen','спать'],['helfen','помогать'],['spielen','играть'],['kochen','готовить'],['suchen','искать'],['finden','находить'],['aufstehen','вставать'],['anrufen','звонить'],['einkaufen','делать покупки']
]},
{id:'adjektive', t:'Adjektive', ru:'Прилагательные и наречия', words:[
 ['gut','хороший'],['schlecht','плохой'],['neu','новый'],['alt','старый'],['jung','молодой'],['teuer','дорогой'],['billig','дешёвый'],['schön','красивый'],['schnell','быстрый'],['langsam','медленный'],['früh','рано'],['spät','поздно'],['kalt','холодный'],['warm','тёплый'],['heiß','горячий'],['müde','уставший'],['wichtig','важный'],['richtig','правильный'],['falsch','неправильный'],['leicht','лёгкий'],['schwer','тяжёлый; трудный'],['viel','много'],['wenig','мало'],['gern','охотно']
]}
]
};
