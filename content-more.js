/* Funke — расширение до полного A1: 8 уроков с разговорами, 2 урока грамматики, словарь ~700 слов.
   Новые слова только ДОПИСЫВАЮТСЯ в конец тем (id слова = тема + номер), чтобы не сбить прогресс. */
(function (C) {

/* ---------- главы: две новые перед итоговой ---------- */
C.chapters.splice(4, 1,
  {t:'Mehr Alltag', ru:'Ещё о повседневном', lessons:['kleidung','wetter','restaurant','g-imperativ','einladung']},
  {t:'Arbeit und Ämter', ru:'Работа, жильё, учреждения', lessons:['arbeit','wohnen','amt','g-perfekt','g-war','wochenende']},
  {t:'Über mich', ru:'О себе: итог A1', lessons:['ich']}
);

/* ---------- уроки ---------- */
C.lessons.push(
{id:'kleidung', t:'Kleidung', ru:'Покупаем одежду', icon:'shirt', items:[
 {de:'Ich suche eine Jacke.', ru:'Я ищу куртку.'},
 {de:'Welche Größe haben Sie?', ru:'Какой у вас размер?', u:1},
 {de:'Größe M, bitte.', ru:'Размер M, пожалуйста.', n:'Одежда: S, M, L. Обувь: Ich habe Schuhgröße 42.'},
 {de:'Kann ich die Jacke anprobieren?', ru:'Можно примерить куртку?', n:'С модальным глаголом отделяемый глагол стоит в конце целиком: anprobieren.'},
 {de:'Die Umkleidekabine ist dort hinten.', ru:'Примерочная там, сзади.', u:1},
 {de:'Die Jacke ist zu klein.', ru:'Куртка слишком маленькая.', n:'zu + прилагательное = «слишком»: zu groß, zu teuer.'},
 {de:'Haben Sie die Jacke auch in Schwarz?', ru:'У вас есть эта куртка в чёрном цвете?', n:'После in цвет пишется с большой буквы: in Schwarz, in Rot.'},
 {de:'Wie gefällt Ihnen die Farbe?', ru:'Как вам цвет?', u:1},
 {de:'Die Farbe gefällt mir gut.', ru:'Цвет мне нравится.', n:'gefallen: то, что нравится, — подлежащее, «кому» — дательный: mir, dir, Ihnen.'},
 {de:'Ich nehme sie.', ru:'Я её беру.', n:'die Jacke → sie. der Pullover → ihn, das Hemd → es.'}
], rule:'gefallen'},

{id:'wetter', t:'Das Wetter', ru:'Погода и даты', icon:'sun', items:[
 {de:'Wie ist das Wetter heute?', ru:'Какая сегодня погода?'},
 {de:'Die Sonne scheint.', ru:'Светит солнце.'},
 {de:'Es regnet.', ru:'Идёт дождь.', n:'О погоде говорят через es: es regnet, es schneit, es ist kalt.'},
 {de:'Es ist kalt und windig.', ru:'Холодно и ветрено.'},
 {de:'Es sind zwanzig Grad.', ru:'Двадцать градусов.', n:'Es sind … Grad. Ниже нуля: minus fünf Grad.'},
 {de:'Im Winter schneit es oft.', ru:'Зимой часто идёт снег.', n:'Времена года и месяцы — с im: im Winter, im Mai.'},
 {de:'Welches Datum ist heute?', ru:'Какое сегодня число?', u:1},
 {de:'Heute ist der dritte Mai.', ru:'Сегодня третье мая.', n:'Даты — порядковыми числительными: der erste, zweite, dritte, vierte…'},
 {de:'Wann hast du Geburtstag?', ru:'Когда у тебя день рождения?', u:1},
 {de:'Am zwölften Juli.', ru:'Двенадцатого июля.', n:'«Какого числа?» — am + числительное на -ten: am ersten, am zwölften, am zwanzigsten.'}
], rule:'datum'},

{id:'restaurant', t:'Im Restaurant', ru:'В ресторане', icon:'fork', items:[
 {de:'Haben Sie einen Tisch für zwei Personen?', ru:'У вас есть столик на двоих?'},
 {de:'Ich habe reserviert.', ru:'Я бронировал столик.', n:'Бронь на имя: … auf den Namen Daniil.'},
 {de:'Die Speisekarte, bitte.', ru:'Меню, пожалуйста.'},
 {de:'Was empfehlen Sie?', ru:'Что вы посоветуете?'},
 {de:'Ich nehme die Suppe und dann das Schnitzel.', ru:'Я возьму суп, а потом шницель.'},
 {de:'Ich esse kein Fleisch.', ru:'Я не ем мясо.', n:'Существительное без артикля отрицается через kein. Вегетарианец — Vegetarier.'},
 {de:'Ich mag keinen Fisch.', ru:'Я не люблю рыбу.', n:'mögen + существительное: Ich mag Pizza. Глагол: ich mag, du magst, er mag.'},
 {de:'Hat es Ihnen geschmeckt?', ru:'Вам понравилось?', u:1, n:'schmecken — про вкус: Das schmeckt gut!'},
 {de:'Ja, sehr lecker!', ru:'Да, очень вкусно!'},
 {de:'Wir möchten bitte zahlen.', ru:'Мы хотели бы расплатиться.'}
], rule:'moegen'},

{id:'g-imperativ', t:'Imperativ', ru:'Просьбы и указания', icon:'grid', drills:'imperativ', rule:'imperativ'},

{id:'einladung', t:'Die Einladung', ru:'Приглашение в гости', icon:'gift', items:[
 {de:'Hast du am Samstag Zeit?', ru:'У тебя есть время в субботу?'},
 {de:'Ich mache eine Party.', ru:'Я устраиваю вечеринку.'},
 {de:'Komm doch vorbei!', ru:'Заходи!', n:'Повелительное для du: kommen → komm. doch смягчает: «да заходи же».'},
 {de:'Gern! Um wie viel Uhr?', ru:'С удовольствием! Во сколько?'},
 {de:'Bring bitte etwas zu trinken mit.', ru:'Принеси, пожалуйста, что-нибудь попить.', n:'mitbringen → bring … mit.'},
 {de:'Leider kann ich nicht.', ru:'К сожалению, я не могу.'},
 {de:'Ich muss arbeiten.', ru:'Мне надо работать.'},
 {de:'Schade!', ru:'Жаль!'},
 {de:'Vielen Dank für die Einladung!', ru:'Спасибо за приглашение!', n:'danke für + винительный падеж.'},
 {de:'Herzlichen Glückwunsch zum Geburtstag!', ru:'С днём рождения!', n:'Короче: Alles Gute!'}
], rule:'doch'},

{id:'arbeit', t:'Bei der Arbeit', ru:'Работа и коллеги', icon:'briefcase', items:[
 {de:'Was sind Sie von Beruf?', ru:'Кем вы работаете?', u:1},
 {de:'Ich bin Ingenieur.', ru:'Я инженер.', n:'Профессия — без артикля. Женщина: Ingenieurin, Lehrerin — обычно + -in.'},
 {de:'Ich arbeite bei einer IT-Firma.', ru:'Я работаю в IT-компании.', n:'bei + фирма (дательный падеж): bei Siemens, bei einer Bank.'},
 {de:'Ich arbeite von neun bis fünf.', ru:'Я работаю с девяти до пяти.'},
 {de:'Ich arbeite oft im Homeoffice.', ru:'Я часто работаю из дома.'},
 {de:'Die Arbeit macht mir Spaß.', ru:'Мне нравится моя работа.', n:'… macht mir Spaß — «доставляет мне удовольствие».'},
 {de:'Wir haben um zehn ein Meeting.', ru:'У нас в десять совещание.', n:'Ещё говорят die Besprechung.'},
 {de:'Ich bin morgen nicht im Büro.', ru:'Завтра меня не будет в офисе.'},
 {de:'Ich habe nächste Woche Urlaub.', ru:'На следующей неделе у меня отпуск.'},
 {de:'Schönen Feierabend!', ru:'Хорошего вечера! (после работы)', n:'der Feierabend — время после работы.'}
], rule:'beruf'},

{id:'wohnen', t:'Wohnungssuche', ru:'Ищем квартиру', icon:'key', items:[
 {de:'Ich rufe wegen der Wohnung an.', ru:'Я звоню по поводу квартиры.', n:'anrufen: ich rufe … an.'},
 {de:'Ist die Wohnung noch frei?', ru:'Квартира ещё свободна?'},
 {de:'Wie groß ist die Wohnung?', ru:'Какая площадь у квартиры?'},
 {de:'Sie hat zwei Zimmer, Küche und Bad.', ru:'В ней две комнаты, кухня и ванная.', u:1},
 {de:'Sie ist sechzig Quadratmeter groß.', ru:'Площадь — шестьдесят квадратных метров.', u:1},
 {de:'Wie hoch ist die Miete?', ru:'Какая арендная плата?'},
 {de:'Siebenhundert Euro warm.', ru:'Семьсот евро с коммунальными.', u:1, n:'warm — вместе с отоплением и коммунальными, kalt — без них.'},
 {de:'Gibt es einen Balkon?', ru:'Есть балкон?'},
 {de:'Wann kann ich die Wohnung besichtigen?', ru:'Когда можно посмотреть квартиру?'},
 {de:'Passt Ihnen Donnerstag um sechs?', ru:'Вам подходит четверг в шесть?', u:1}
], rule:'wohnen'},

{id:'amt', t:'Beim Amt', ru:'В учреждении: регистрация', icon:'doc', items:[
 {de:'Ich möchte mich anmelden.', ru:'Я хочу зарегистрироваться по месту жительства.', n:'die Anmeldung — регистрация адреса. В Германии её нужно сделать после переезда.'},
 {de:'Ich habe um zehn Uhr einen Termin.', ru:'У меня запись на десять часов.'},
 {de:'Ihren Ausweis, bitte.', ru:'Ваше удостоверение, пожалуйста.', u:1, n:'der Ausweis — удостоверение личности, der Pass — паспорт.'},
 {de:'Hier ist mein Pass.', ru:'Вот мой паспорт.'},
 {de:'Füllen Sie bitte das Formular aus.', ru:'Заполните, пожалуйста, бланк.', u:1, n:'Вежливое повелительное: глагол + Sie. ausfüllen — отделяемый.'},
 {de:'Mein Familienname ist Petrow.', ru:'Моя фамилия — Петров.', n:'Подставьте свою фамилию. Имя — der Vorname.'},
 {de:'Können Sie das bitte buchstabieren?', ru:'Можете продиктовать по буквам?', u:1},
 {de:'Ich wohne in der Goethestraße zwölf.', ru:'Я живу на улице Гёте, дом двенадцать.', n:'Сначала улица, потом номер дома: in der …straße + номер.'},
 {de:'Unterschreiben Sie bitte hier.', ru:'Распишитесь здесь, пожалуйста.', u:1},
 {de:'Wo muss ich unterschreiben?', ru:'Где мне нужно расписаться?'}
], rule:'formular'},

{id:'g-war', t:'war und hatte', ru:'Прошедшее время: sein, haben, модальные', icon:'grid', drills:'war', rule:'war'},

{id:'wochenende', t:'Das Wochenende', ru:'Рассказываем о выходных', icon:'calendar', items:[
 {de:'Wie war dein Wochenende?', ru:'Как прошли твои выходные?', u:1},
 {de:'Es war super!', ru:'Было супер!', n:'war — прошедшее время от sein.'},
 {de:'Am Samstag war ich im Kino.', ru:'В субботу я был в кино.'},
 {de:'Am Sonntag hatte ich Besuch.', ru:'В воскресенье у меня были гости.', n:'hatte — прошедшее время от haben.'},
 {de:'Wir haben zusammen gekocht.', ru:'Мы вместе готовили.'},
 {de:'Danach sind wir spazieren gegangen.', ru:'После этого мы пошли гулять.', n:'danach — «после этого», глагол сразу за ним, на втором месте.'},
 {de:'Und du? Was hast du gemacht?', ru:'А ты? Что ты делал?'},
 {de:'Ich hatte keine Zeit, ich musste arbeiten.', ru:'У меня не было времени, мне пришлось работать.', n:'musste — прошедшее время от müssen.'},
 {de:'Leider war das Wetter schlecht.', ru:'К сожалению, погода была плохая.'},
 {de:'Das klingt toll!', ru:'Звучит здорово!'}
], rule:'erzaehlen'}
);

/* ---------- правила ---------- */
C.grammar.push(
{id:'gefallen', t:'gefallen', ru:'Нравится, цвета, «слишком»', html:`
<p><span class="de">gefallen</span> — «нравиться». Как и в русском, то, что нравится, — подлежащее, а «кому» — в дательном падеже.</p>
<table><tr><td><span class="de">Die Jacke gefällt mir.</span></td><td>Куртка мне нравится.</td></tr>
<tr><td><span class="de">Die Schuhe gefallen mir.</span></td><td>Туфли мне нравятся (мн. ч.).</td></tr>
<tr><td><span class="de">Gefällt dir das Kleid?</span></td><td>Тебе нравится платье?</td></tr>
<tr><td><span class="de">Wie gefällt Ihnen …?</span></td><td>Как вам …?</td></tr></table>
<p><b>Местоимения вместо вещей</b> (винительный падеж): der Pullover → <span class="de">ihn</span>, die Jacke → <span class="de">sie</span>, das Hemd → <span class="de">es</span>, die Schuhe → <span class="de">sie</span>. <span class="de">Ich nehme ihn.</span></p>
<p><b>Цвета:</b> rot, blau, grün, gelb, schwarz, weiß, grau, braun. После sein — без окончания: <span class="de">Die Jacke ist schwarz.</span> Как название цвета — с большой буквы: <span class="de">in Schwarz</span>.</p>
<p><b>zu</b> + прилагательное = «слишком»: <span class="de">zu groß, zu teuer</span>.</p>`},

{id:'datum', t:'Datum und Wetter', ru:'Даты, месяцы, погода', html:`
<p><b>Порядковые числа:</b> до 19 добавляем <i>-te</i>, с 20 — <i>-ste</i>. Исключения: <span class="de">erste, dritte, siebte, achte</span>.</p>
<table><tr><td>1. der erste</td><td>2. der zweite</td><td>3. der dritte</td><td>4. der vierte</td></tr>
<tr><td>7. der siebte</td><td>8. der achte</td><td>19. der neunzehnte</td><td>20. der zwanzigste</td></tr></table>
<p>Какое сегодня число? — <span class="de">Heute ist der dritte Mai.</span> Какого числа? — <span class="de">am dritten Mai</span>. На письме: 3.5. = «der dritte Fünfte».</p>
<p><b>Месяцы и времена года</b> — мужского рода, с <span class="de">im</span>: <span class="de">im Januar, im Sommer</span>.</p>
<p><b>Погода</b> — через <span class="de">es</span>: <span class="de">Es regnet. Es schneit. Es ist kalt / warm / sonnig. Es sind 20 Grad.</span></p>`},

{id:'moegen', t:'möchte, mag, gern', ru:'Хотеть и любить', html:`
<table><tr><td><span class="de">Ich möchte einen Kaffee.</span></td><td>Я бы хотел кофе (сейчас, вежливо).</td></tr>
<tr><td><span class="de">Ich mag Kaffee.</span></td><td>Я люблю кофе (вообще).</td></tr>
<tr><td><span class="de">Ich trinke gern Kaffee.</span></td><td>Я люблю пить кофе.</td></tr></table>
<p><b>mögen:</b> ich mag, du magst, er/sie mag, wir mögen, ihr mögt, sie/Sie mögen.</p>
<p>Отрицание: <span class="de">Ich mag keinen Fisch.</span> или <span class="de">Ich mag Fisch nicht.</span></p>
<p><span class="de">schmecken</span> — про вкус: <span class="de">Das schmeckt gut! Hat es geschmeckt?</span></p>`},

{id:'imperativ', t:'Imperativ', ru:'Повелительное наклонение', html:`
<table><tr><th></th><th>kommen</th><th>sprechen</th><th>sein</th></tr>
<tr><td>du</td><td><span class="de">Komm!</span></td><td><span class="de">Sprich!</span></td><td><span class="de">Sei!</span></td></tr>
<tr><td>ihr</td><td><span class="de">Kommt!</span></td><td><span class="de">Sprecht!</span></td><td><span class="de">Seid!</span></td></tr>
<tr><td>Sie</td><td><span class="de">Kommen Sie!</span></td><td><span class="de">Sprechen Sie!</span></td><td><span class="de">Seien Sie!</span></td></tr></table>
<p><b>du:</b> берём форму <span class="de">du kommst</span> и убираем <i>du</i> и <i>-st</i> → <span class="de">Komm!</span> Смена e → i остаётся: <span class="de">Sprich! Lies! Iss! Nimm! Hilf!</span> А вот a → ä — нет: <span class="de">du fährst → Fahr!</span></p>
<p><b>Отделяемые глаголы:</b> приставка в конце: <span class="de">Ruf mich an! Bring Brot mit! Füllen Sie das Formular aus!</span></p>
<p><b>Вежливость:</b> <span class="de">bitte, doch, mal</span> смягчают: <span class="de">Komm doch mal vorbei!</span></p>`},

{id:'doch', t:'Ja, nein, doch', ru:'Соглашаемся и отказываемся', html:`
<p><span class="de">doch</span> — «да», когда вопрос был с отрицанием:</p>
<table><tr><td><span class="de">Hast du Zeit? — Ja!</span></td><td>Есть время? — Да!</td></tr>
<tr><td><span class="de">Hast du keine Zeit? — Doch!</span></td><td>У тебя нет времени? — Есть!</td></tr>
<tr><td><span class="de">Kommst du nicht? — Doch, ich komme.</span></td><td>Ты не придёшь? — Приду.</td></tr></table>
<p><b>Принять приглашение:</b> <span class="de">Gern! Gute Idee! Super, ich komme!</span></p>
<p><b>Отказаться:</b> <span class="de">Leider kann ich nicht. Ich muss arbeiten. Vielleicht nächstes Mal.</span> Ответ: <span class="de">Schade!</span></p>`},

{id:'beruf', t:'Beruf', ru:'Говорим о работе', html:`
<p><b>Женские формы</b> обычно с <i>-in</i>: <span class="de">der Lehrer → die Lehrerin</span>, <span class="de">der Arzt → die Ärztin</span>, <span class="de">der Koch → die Köchin</span>.</p>
<p>Профессия — без артикля: <span class="de">Ich bin Lehrer.</span> Или: <span class="de">Ich arbeite als Ingenieur.</span></p>
<p><b>Где:</b> <span class="de">bei</span> + фирма: <span class="de">bei Siemens, bei einer Bank</span>; место: <span class="de">im Büro, im Krankenhaus, in einer Schule, zu Hause / im Homeoffice</span>.</p>
<p><b>Сколько:</b> <span class="de">von 9 bis 17 Uhr</span>, <span class="de">Vollzeit</span> — полный день, <span class="de">Teilzeit</span> — неполный. <span class="de">Ich bin arbeitslos</span> — я безработный.</p>`},

{id:'wohnen', t:'Wohnungsanzeigen', ru:'Объявления о квартирах', html:`
<table><tr><th>В объявлении</th><th>Значит</th></tr>
<tr><td>2-Zi.-Whg.</td><td><span class="de">Zwei-Zimmer-Wohnung</span> — двухкомнатная (кухня не считается)</td></tr>
<tr><td>60 m²</td><td><span class="de">sechzig Quadratmeter</span></td></tr>
<tr><td>KM / WM</td><td><span class="de">Kaltmiete</span> — без коммунальных / <span class="de">Warmmiete</span> — с ними</td></tr>
<tr><td>NK</td><td><span class="de">Nebenkosten</span> — коммунальные платежи</td></tr>
<tr><td>EG, 1. OG</td><td><span class="de">Erdgeschoss</span> — первый этаж, <span class="de">erster Stock</span> — второй (!)</td></tr>
<tr><td>Kaution</td><td>залог</td></tr></table>
<p>По телефону прощаются <span class="de">Auf Wiederhören!</span> — «до услышания».</p>`},

{id:'formular', t:'Formulare', ru:'Анкеты и личные данные', html:`
<table><tr><td><span class="de">Vorname</span></td><td>имя</td><td><span class="de">Familienname / Nachname</span></td><td>фамилия</td></tr>
<tr><td><span class="de">Geburtsdatum</span></td><td>дата рождения</td><td><span class="de">Geburtsort</span></td><td>место рождения</td></tr>
<tr><td><span class="de">Staatsangehörigkeit</span></td><td>гражданство</td><td><span class="de">Familienstand</span></td><td>семейное положение</td></tr>
<tr><td><span class="de">Straße, Hausnummer</span></td><td>улица, дом</td><td><span class="de">PLZ, Wohnort</span></td><td>индекс, город</td></tr>
<tr><td><span class="de">Unterschrift</span></td><td>подпись</td><td><span class="de">Datum</span></td><td>дата</td></tr></table>
<p>Семейное положение: <span class="de">ledig</span> — холост, <span class="de">verheiratet</span> — женат, <span class="de">geschieden</span> — разведён.</p>
<p><b>Алфавит</b> для диктовки по буквам — непривычные буквы: E [э], I [и], J [йот], V [фау], W [ве], Y [ипсилон], Z [цет], ß [эсцет], Ä [э], Ö, Ü.</p>`},

{id:'war', t:'Präteritum: war, hatte', ru:'Прошедшее время sein, haben и модальных', html:`
<p>В разговоре о прошлом почти всё — Perfekt, но <b>sein, haben и модальные глаголы</b> используют в простом прошедшем (Präteritum):</p>
<table><tr><th></th><th>sein</th><th>haben</th><th>müssen</th><th>können</th></tr>
<tr><td>ich</td><td>war</td><td>hatte</td><td>musste</td><td>konnte</td></tr>
<tr><td>du</td><td>warst</td><td>hattest</td><td>musstest</td><td>konntest</td></tr>
<tr><td>er/sie/es</td><td>war</td><td>hatte</td><td>musste</td><td>konnte</td></tr>
<tr><td>wir</td><td>waren</td><td>hatten</td><td>mussten</td><td>konnten</td></tr>
<tr><td>ihr</td><td>wart</td><td>hattet</td><td>musstet</td><td>konntet</td></tr>
<tr><td>sie/Sie</td><td>waren</td><td>hatten</td><td>mussten</td><td>konnten</td></tr></table>
<p>У модальных в прошедшем <b>нет умлаута</b>: müssen → musste, können → konnte, wollen → wollte, dürfen → durfte.</p>
<p><span class="de">Gestern war ich krank. Ich hatte Fieber und musste zu Hause bleiben.</span></p>`},

{id:'erzaehlen', t:'Erzählen', ru:'Рассказываем по порядку', html:`
<table><tr><td><span class="de">zuerst</span></td><td>сначала</td></tr><tr><td><span class="de">dann</span></td><td>потом</td></tr>
<tr><td><span class="de">danach</span></td><td>после этого</td></tr><tr><td><span class="de">am Ende</span></td><td>в конце</td></tr></table>
<p>После этих слов глагол — сразу, на втором месте: <span class="de">Zuerst <b>habe</b> ich gefrühstückt. Dann <b>bin</b> ich in die Stadt gefahren.</span></p>
<p><b>Когда:</b> <span class="de">gestern</span> — вчера, <span class="de">letzte Woche</span> — на прошлой неделе, <span class="de">letztes Wochenende</span> — в прошлые выходные, <span class="de">vor zwei Tagen</span> — два дня назад.</p>
<p><b>Пример:</b> <span class="de">Am Samstag war ich im Kino. Am Sonntag hatte ich Besuch. Zuerst haben wir gekocht, danach sind wir spazieren gegangen. Es war super!</span></p>`}
);

/* ---------- тренажёры ---------- */
Object.assign(C.drills, {
imperativ: {t:'Imperativ', items:[
 {q:'___ bitte langsam! (sprechen, Sie)', a:'Sprechen Sie', o:['Sprechen Sie','Sprich','Sprecht','Sie sprechen'], ru:'Говорите, пожалуйста, медленнее!'},
 {q:'___ doch vorbei! (kommen, du)', a:'Komm', o:['Komm','Kommst','Kommt','Kommen'], ru:'Заходи!'},
 {q:'___ mal! (warten, ihr)', a:'Wartet', o:['Wartet','Warte','Warten','Wartest'], ru:'Подождите (ребята)!'},
 {q:'___ bitte das Fenster! (öffnen, du)', a:'Öffne', o:['Öffne','Öffnest','Öffnet','Öffnen'], ru:'Открой, пожалуйста, окно!'},
 {q:'___ bitte das Formular aus! (füllen, Sie)', a:'Füllen Sie', o:['Füllen Sie','Füll','Sie füllen','Füllt'], ru:'Заполните, пожалуйста, бланк!'},
 {q:'___ mir bitte! (helfen, du)', a:'Hilf', o:['Hilf','Helf','Hilfst','Helft'], ru:'Помоги мне, пожалуйста!'},
 {q:'___ das Buch! (lesen, du)', a:'Lies', o:['Lies','Les','Liest','Lest'], ru:'Прочитай эту книгу!'},
 {q:'___ nicht so viel! (essen, du)', a:'Iss', o:['Iss','Ess','Isst','Esst'], ru:'Не ешь так много!'},
 {q:'___ bitte Platz! (nehmen, Sie)', a:'Nehmen Sie', o:['Nehmen Sie','Nimm','Nehmt','Sie nehmen'], ru:'Садитесь, пожалуйста!'},
 {q:'___ ruhig! (sein, du)', a:'Sei', o:['Sei','Bist','Seid','Sein'], ru:'Тише! / Успокойся!'},
 {q:'___ bitte pünktlich! (sein, Sie)', a:'Seien Sie', o:['Seien Sie','Sind Sie','Sei','Seid'], ru:'Приходите, пожалуйста, вовремя!'},
 {q:'___ mich morgen an! (anrufen, du)', a:'Ruf', o:['Ruf','Rufst','Ruft','Rufen'], ru:'Позвони мне завтра!'},
 {q:'___ vorsichtig! (fahren, du)', a:'Fahr', o:['Fahr','Fähr','Fährst','Fahrt'], ru:'Езжай осторожно!'},
 {b:'Bring bitte Brot mit!', ru:'Принеси, пожалуйста, хлеб!'},
 {b:'Gehen Sie hier links!', ru:'Идите здесь налево!'},
 {b:'Macht bitte die Tür zu!', ru:'Закройте (ребята), пожалуйста, дверь!'}
]},
war: {t:'war und hatte', items:[
 {q:'Gestern ___ ich krank.', a:'war', o:['war','warst','waren','hatte'], ru:'Вчера я болел.'},
 {q:'Wo ___ du am Wochenende?', a:'warst', o:['war','warst','wart','waren'], ru:'Где ты был на выходных?'},
 {q:'Das Wetter ___ schön.', a:'war', o:['war','waren','hatte','wart'], ru:'Погода была хорошая.'},
 {q:'Wir ___ im Urlaub in Italien.', a:'waren', o:['war','waren','wart','hatten'], ru:'Мы были в отпуске в Италии.'},
 {q:'___ ihr gestern zu Hause?', a:'Wart', o:['Wart','Waren','Warst','War'], ru:'Вы (ребята) вчера были дома?'},
 {q:'Ich ___ keine Zeit.', a:'hatte', o:['hatte','hattest','hatten','war'], ru:'У меня не было времени.'},
 {q:'___ du Hunger?', a:'Hattest', o:['Hatte','Hattest','Hattet','Warst'], ru:'Ты был голоден?'},
 {q:'Sie ___ Kopfschmerzen. (она)', a:'hatte', o:['hatte','hatten','hattest','war'], ru:'У неё болела голова.'},
 {q:'Wir ___ viel Spaß.', a:'hatten', o:['hatte','hatten','hattet','waren'], ru:'Нам было очень весело.'},
 {q:'Die Kinder ___ müde.', a:'waren', o:['war','waren','hatten','wart'], ru:'Дети устали.'},
 {q:'Ich ___ gestern arbeiten. (müssen)', a:'musste', o:['musste','muss','müsste','musstest'], ru:'Вчера мне пришлось работать.'},
 {q:'Er ___ nicht kommen. (können)', a:'konnte', o:['konnte','kann','könnte','konntest'], ru:'Он не смог прийти.'},
 {q:'Wir ___ ins Kino gehen. (wollen)', a:'wollten', o:['wollten','wollen','wollte','willst'], ru:'Мы хотели пойти в кино.'},
 {b:'Ich war gestern beim Arzt.', ru:'Вчера я был у врача.'},
 {b:'Hattest du ein schönes Wochenende?', ru:'У тебя были хорошие выходные?'},
 {b:'Letztes Jahr waren wir in Berlin.', ru:'В прошлом году мы были в Берлине.'}
]}
});

/* ---------- разговоры ---------- */
C.scenes.push(
{id:'kleidung', t:'Im Geschäft', ru:'В магазине одежды', who:'Verkäuferin', icon:'shirt', steps:[
 {npc:'Guten Tag! Kann ich Ihnen helfen?', ru:'Добрый день! Могу я вам помочь?', task:'Скажите, что ищете куртку.', say:['Ich suche eine Jacke.','Ja, ich suche eine Jacke.','Ja, bitte. Ich suche eine Jacke.','Guten Tag, ich suche eine Jacke.'], dis:['einen','Jacken']},
 {npc:'Welche Größe haben Sie?', ru:'Какой у вас размер?', task:'Скажите: размер M.', say:['Größe M, bitte.','Größe M.','Ich habe Größe M.','M, bitte.','M.'], dis:['Größer','groß']},
 {npc:'Wie gefällt Ihnen diese Jacke hier?', ru:'Как вам вот эта куртка?', task:'Скажите, что нравится, и спросите, можно ли её примерить.', say:['Sie gefällt mir. Kann ich sie anprobieren?','Gut. Kann ich sie anprobieren?','Sie gefällt mir gut. Kann ich sie anprobieren?','Kann ich sie anprobieren?','Kann ich die Jacke anprobieren?'], dis:['ihn','probiere'], err:[{re:/ich gefalle/, tip:'Нравится — <b>sie gefällt mir</b>: подлежащее — то, что нравится.'}]},
 {npc:'Natürlich, die Kabine ist dort hinten. … Und? Passt die Jacke?', ru:'Конечно, примерочная там. … Ну как? Подходит?', task:'Скажите, что куртка слишком маленькая.', say:['Nein, sie ist zu klein.','Die Jacke ist zu klein.','Sie ist zu klein.','Nein, die Jacke ist zu klein.','Leider ist sie zu klein.'], dis:['groß','sehr']},
 {npc:'Hier ist Größe L. Die gibt es aber nur in Grau.', ru:'Вот размер L. Но он есть только в сером.', task:'Спросите, есть ли эта куртка в чёрном.', say:['Haben Sie die Jacke auch in Schwarz?','Haben Sie sie auch in Schwarz?','Gibt es die Jacke auch in Schwarz?','Haben Sie die auch in Schwarz?'], dis:['schwarze','hast']},
 {npc:'Ja, in Schwarz haben wir sie noch. Bitte schön!', ru:'Да, в чёрном ещё есть. Пожалуйста!', task:'Скажите, что берёте её.', say:['Ich nehme sie.','Gut, ich nehme sie.','Super, ich nehme sie.','Ich nehme die Jacke.','Danke, ich nehme sie.'], dis:['ihn','es']}
]},
{id:'wetter', t:'Small Talk', ru:'Разговор о погоде с соседкой', who:'Nachbarin Frau Klein', icon:'sun', steps:[
 {npc:'Guten Morgen! Schönes Wetter heute, oder?', ru:'Доброе утро! Хорошая сегодня погода, правда?', task:'Согласитесь: «Да, светит солнце».', say:['Ja, die Sonne scheint.','Ja, die Sonne scheint!','Ja, das Wetter ist schön.','Ja, sehr schön!'], dis:['scheinen','Sonnen']},
 {npc:'Wie viel Grad sind es denn?', ru:'А сколько градусов?', task:'Скажите: двадцать градусов.', say:['Es sind zwanzig Grad.','Zwanzig Grad.','Ich glaube, zwanzig Grad.','Es sind 20 Grad.','20 Grad.'], dis:['ist','Grade'], err:[{re:/es ist (zwanzig|20) grad/, tip:'Больше одного градуса — множественное число: Es <b>sind</b> zwanzig Grad.'}]},
 {npc:'Morgen soll es leider regnen.', ru:'Завтра, к сожалению, обещают дождь.', task:'Скажите: «Жаль! Я не люблю дождь».', say:['Schade! Ich mag keinen Regen.','Schade, ich mag keinen Regen.','Schade! Ich mag Regen nicht.','Oh, schade!','Schade!'], dis:['nicht','kein']},
 {npc:'Welche Jahreszeit mögen Sie am liebsten?', ru:'Какое время года вы любите больше всего?', task:'Скажите, что больше всего любите лето.', say:['Ich mag den Sommer am liebsten.','Am liebsten mag ich den Sommer.','Ich mag den Sommer.','Den Sommer.','Den Sommer!','Der Sommer.','Sommer.','Im Sommer.'], dis:['die','das']},
 {npc:'Ich auch! Wann haben Sie eigentlich Geburtstag?', ru:'Я тоже! А когда у вас день рождения?', task:'Назовите дату: «двенадцатого июля» (или свою).', say:['Am zwölften Juli.','Ich habe am zwölften Juli Geburtstag.','Am * *.','Ich habe am * * Geburtstag.'], dis:['im','zwölf'], err:[{re:/^im /, tip:'Дата — <b>am</b> + порядковое число: am zwölften Juli.'}]},
 {npc:'Oh, im Sommer! Dann feiern wir zusammen im Garten!', ru:'О, летом! Тогда отпразднуем вместе в саду!', task:'Ответьте: «Отличная идея!»', say:['Gute Idee!','Super Idee!','Tolle Idee!','Das ist eine gute Idee!','Gern!','Sehr gern!'], dis:['gut','Ideen']}
]},
{id:'restaurant', t:'Im Restaurant', ru:'Ужин в ресторане', who:'Kellnerin', icon:'fork', steps:[
 {npc:'Guten Abend! Haben Sie reserviert?', ru:'Добрый вечер! Вы бронировали?', task:'Скажите: да, на имя Даниил.', say:['Ja, auf den Namen *.','Ja, ich habe reserviert. Auf den Namen *.','Ja, für zwei Personen auf den Namen *.'], dis:['für','dem']},
 {npc:'Bitte, hier ist Ihr Tisch. Möchten Sie schon etwas trinken?', ru:'Пожалуйста, вот ваш столик. Хотите уже что-нибудь выпить?', task:'Закажите бокал вина.', say:['Ein Glas Wein, bitte.','Ich möchte ein Glas Wein.','Ich nehme ein Glas Wein.','Ein Glas Rotwein, bitte.','Ich möchte ein Glas Wein, bitte.'], dis:['einen','Gläser']},
 {npc:'(Позже.) Haben Sie schon gewählt?', ru:'Вы уже выбрали?', task:'Спросите, что она посоветует.', say:['Was empfehlen Sie?','Was können Sie empfehlen?','Noch nicht. Was empfehlen Sie?'], dis:['empfiehlt','du']},
 {npc:'Das Schnitzel ist heute sehr gut.', ru:'Шницель сегодня очень хорош.', task:'Скажите, что вы не едите мясо.', say:['Ich esse kein Fleisch.','Leider esse ich kein Fleisch.','Ich esse leider kein Fleisch.','Ich bin Vegetarier.'], dis:['nicht','keinen'], err:[{re:/esse (nicht fleisch|fleisch nicht)/, tip:'Без артикля отрицаем через <b>kein</b>: Ich esse kein Fleisch.'}]},
 {npc:'Dann nehmen Sie doch die Gemüsesuppe!', ru:'Тогда возьмите овощной суп!', task:'Согласитесь: «Хорошо, я возьму суп».', say:['Gut, ich nehme die Suppe.','Gut, dann nehme ich die Suppe.','Okay, ich nehme die Suppe.','Ja, ich nehme die Suppe.','Die Suppe, bitte.'], dis:['der','Suppen']},
 {npc:'(После ужина.) Hat es Ihnen geschmeckt?', ru:'Вам понравилось?', task:'Ответьте: «Да, очень вкусно!» и попросите счёт.', say:['Ja, sehr lecker! Wir möchten bitte zahlen.','Ja, sehr lecker. Wir möchten zahlen.','Sehr lecker! Die Rechnung, bitte.','Ja, sehr gut! Wir möchten bitte zahlen.','Ja, sehr lecker! Die Rechnung, bitte.'], dis:['möchte','schmeckt']}
]},
{id:'einladung', t:'Die Party', ru:'Приглашение на день рождения', who:'Freundin Julia', icon:'gift', steps:[
 {npc:'Hi! Hast du am Samstag Zeit?', ru:'Привет! У тебя есть время в субботу?', task:'Ответьте: «Да, а что?»', say:['Ja, warum?','Ja. Warum?','Ja, ich habe Zeit. Warum?','Ja, was ist los?'], dis:['wann','habe']},
 {npc:'Ich habe Geburtstag und mache eine Party. Komm doch vorbei!', ru:'У меня день рождения, я устраиваю вечеринку. Приходи!', task:'Ответьте: «С удовольствием! Во сколько?»', say:['Gern! Um wie viel Uhr?','Gerne! Um wie viel Uhr?','Gern! Wann?','Super! Um wie viel Uhr?'], dis:['Wie','viele']},
 {npc:'Um acht. Bring bitte etwas zu trinken mit!', ru:'В восемь. Принеси, пожалуйста, что-нибудь попить!', task:'Скажите: «Хорошо, я принесу вино».', say:['Okay, ich bringe Wein mit.','Gut, ich bringe Wein mit.','Ich bringe Wein mit.','Klar, ich bringe Wein mit.'], dis:['mitbringe','bring'], err:[{re:/mitbringe/, tip:'mitbringen — отделяемый глагол: Ich <b>bringe</b> Wein <b>mit</b>.'}]},
 {npc:'Super! Kommt dein Bruder auch?', ru:'Супер! Твой брат тоже придёт?', task:'Скажите: «Нет, к сожалению, он не может. Ему надо работать».', say:['Nein, leider kann er nicht. Er muss arbeiten.','Leider nicht. Er muss arbeiten.','Nein, er muss arbeiten.','Nein, leider nicht.','Leider kann er nicht.'], dis:['kannst','musst']},
 {npc:'Schade! Na gut, dann bis Samstag!', ru:'Жаль! Ну ладно, тогда до субботы!', task:'Поблагодарите за приглашение и попрощайтесь.', say:['Danke für die Einladung! Bis Samstag!','Vielen Dank für die Einladung! Bis Samstag!','Danke! Bis Samstag!','Bis Samstag!','Danke für die Einladung!'], dis:['zum','am']},
 {npc:'(В субботу.) Hallo! Schön, dass du da bist!', ru:'Привет! Здорово, что ты пришёл!', task:'Поздравьте Юлию с днём рождения.', say:['Herzlichen Glückwunsch zum Geburtstag!','Alles Gute zum Geburtstag!','Alles Gute!','Herzlichen Glückwunsch!'], dis:['für','am']}
]},
{id:'arbeit', t:'Die neue Kollegin', ru:'Знакомство на работе', who:'Kollegin Eva', icon:'briefcase', steps:[
 {npc:'Hallo! Ich bin Eva, ich bin neu hier. Und du?', ru:'Привет! Я Ева, я тут новенькая. А ты?', task:'Представьтесь.', say:['Ich bin *.','Ich heiße *.','Hallo, ich bin *.','Hallo Eva, ich bin *.','Hallo! Ich heiße *.']},
 {npc:'Freut mich! Was machst du hier?', ru:'Приятно! А ты чем тут занимаешься?', fill:'Programmierer', task:'Скажите, что вы программист (или ваша профессия).', say:['Ich bin Programmierer.','Ich arbeite als Programmierer.','Ich bin *.','Ich arbeite als *.','Ich bin * von Beruf.'], dis:['ein','einen'], err:[{re:/ich bin (ein|eine) /, tip:'Профессия — без артикля: Ich bin Programmierer.'}]},
 {npc:'Und wie lange arbeitest du schon hier?', ru:'А сколько ты уже здесь работаешь?', task:'Скажите: уже два года.', say:['Seit zwei Jahren.','Ich arbeite seit zwei Jahren hier.','Schon zwei Jahre.','Seit * Jahren.'], dis:['vor','Jahre'], err:[{re:/seit zwei jahre$/, tip:'После seit — дательный падеж: seit zwei Jahre<b>n</b>.'}]},
 {npc:'Macht dir die Arbeit Spaß?', ru:'Тебе нравится работа?', task:'Ответьте: «Да, очень».', say:['Ja, sehr.','Ja, sehr!','Ja, die Arbeit macht mir viel Spaß.','Ja, sie macht mir Spaß.','Ja, viel Spaß.'], dis:['mich','gut']},
 {npc:'Wann haben wir heute das Meeting?', ru:'Во сколько у нас сегодня совещание?', task:'Скажите: в десять часов.', say:['Um zehn Uhr.','Um zehn.','Das Meeting ist um zehn Uhr.','Wir haben um zehn Uhr ein Meeting.','Um 10 Uhr.'], dis:['am','zehnten']},
 {npc:'(Вечером.) So, ich gehe jetzt nach Hause. Tschüss!', ru:'Ну всё, я пошла домой. Пока!', task:'Пожелайте ей хорошего вечера.', say:['Schönen Feierabend!','Tschüss, schönen Feierabend!','Dir auch einen schönen Feierabend!','Bis morgen! Schönen Feierabend!','Tschüss! Bis morgen!','Bis morgen!'], dis:['Abend','gute']}
]},
{id:'wohnen', t:'Am Telefon', ru:'Звонок арендодателю', who:'Vermieter Herr Braun', icon:'key', steps:[
 {npc:'Braun, guten Tag.', ru:'Браун, добрый день.', task:'Поздоровайтесь и скажите, что звоните по поводу квартиры.', say:['Guten Tag, ich rufe wegen der Wohnung an.','Guten Tag! Ich rufe wegen der Wohnung an.','Ich rufe wegen der Wohnung an.','Guten Tag, mein Name ist *. Ich rufe wegen der Wohnung an.'], dis:['anrufe','die'], err:[{re:/anrufe/, tip:'anrufen — отделяемый глагол: Ich <b>rufe</b> wegen der Wohnung <b>an</b>.'}]},
 {npc:'Ah, die Wohnung in der Lindenstraße.', ru:'А, квартира на Линденштрассе.', task:'Спросите, свободна ли она ещё.', say:['Ist die Wohnung noch frei?','Ist sie noch frei?'], dis:['schon','sind']},
 {npc:'Ja, sie ist noch frei.', ru:'Да, ещё свободна.', task:'Спросите, сколько стоит аренда.', say:['Wie hoch ist die Miete?','Was kostet die Wohnung?','Wie viel kostet die Miete?','Was kostet die Miete?','Wie viel kostet die Wohnung?'], dis:['kosten','wer']},
 {npc:'Siebenhundert Euro warm.', ru:'Семьсот евро с коммунальными.', task:'Спросите, есть ли балкон.', say:['Gibt es einen Balkon?','Hat die Wohnung einen Balkon?','Gibt es auch einen Balkon?','Hat sie einen Balkon?'], dis:['ein','ist'], err:[{re:/gibt es ein balkon/, tip:'После es gibt — винительный падеж: <b>einen</b> Balkon.'}]},
 {npc:'Ja, einen kleinen Balkon. Möchten Sie die Wohnung besichtigen?', ru:'Да, небольшой балкон. Хотите посмотреть квартиру?', task:'Ответьте: «Да, с удовольствием. Когда можно?»', say:['Ja, gern. Wann kann ich kommen?','Ja, gern! Wann?','Ja, gerne. Wann kann ich die Wohnung besichtigen?','Ja, gern. Wann geht es?','Ja, gern. Wann?'], dis:['wo','kannst']},
 {npc:'Passt Ihnen Donnerstag um sechs?', ru:'Вам подходит четверг в шесть?', task:'Ответьте, что четверг подходит, и попрощайтесь по телефону.', say:['Ja, Donnerstag passt. Auf Wiederhören!','Ja, Donnerstag passt gut. Auf Wiederhören!','Ja, das passt. Auf Wiederhören!','Ja, das passt gut. Auf Wiederhören!','Ja, Donnerstag passt gut. Auf Wiedersehen!','Ja, das passt. Auf Wiedersehen!'], dis:['am','passen']}
]},
{id:'amt', t:'Die Anmeldung', ru:'Регистрация в ведомстве', who:'Sachbearbeiterin', icon:'doc', steps:[
 {npc:'Guten Tag. Was kann ich für Sie tun?', ru:'Добрый день. Чем могу помочь?', task:'Скажите, что хотите зарегистрироваться.', say:['Ich möchte mich anmelden.','Guten Tag, ich möchte mich anmelden.','Ich möchte mich bitte anmelden.'], dis:['mir','anmelde']},
 {npc:'Haben Sie einen Termin?', ru:'Вы записаны?', task:'Скажите: да, на десять часов.', say:['Ja, um zehn Uhr.','Ja, ich habe um zehn Uhr einen Termin.','Ja, um zehn.','Ja, ich habe einen Termin um zehn Uhr.'], dis:['am','ein']},
 {npc:'Gut. Ihren Ausweis, bitte.', ru:'Хорошо. Ваше удостоверение, пожалуйста.', task:'Скажите: «Вот мой паспорт».', say:['Hier ist mein Pass.','Bitte, hier ist mein Pass.','Hier ist mein Ausweis.','Hier, bitte.'], dis:['meine','sind']},
 {npc:'Danke. Wie ist Ihr Familienname?', ru:'Спасибо. Ваша фамилия?', fill:'Petrow', task:'Назовите фамилию (любую).', say:['Mein Familienname ist *.','Mein Nachname ist *.','Ich heiße *.','*.'], dis:['Name','heißt']},
 {npc:'Und wo wohnen Sie jetzt?', ru:'А где вы сейчас живёте?', task:'Назовите адрес: улица Гёте, дом 12.', say:['In der Goethestraße zwölf.','Ich wohne in der Goethestraße zwölf.','In der Goethestraße 12.','Ich wohne in der Goethestraße 12.','Goethestraße zwölf.','Goethestraße 12.','Ich wohne in der * *.','In der * *.'], dis:['im','die']},
 {npc:'Gut. Unterschreiben Sie bitte hier.', ru:'Хорошо. Распишитесь здесь, пожалуйста.', task:'Уточните, где именно нужно расписаться.', say:['Wo muss ich unterschreiben?','Wo genau?','Wo muss ich genau unterschreiben?','Hier?'], dis:['unterschreibe','wer']},
 {npc:'Hier unten. So, fertig! Hier ist Ihre Bescheinigung.', ru:'Здесь внизу. Всё готово! Вот ваша справка.', task:'Поблагодарите и попрощайтесь.', say:['Vielen Dank! Auf Wiedersehen!','Danke schön! Auf Wiedersehen!','Danke! Auf Wiedersehen!','Vielen Dank!','Danke schön!'], dis:['Tschüss','bitte']}
]},
{id:'wochenende', t:'Montagmorgen', ru:'Понедельник: как прошли выходные', who:'Kollege Tom', icon:'calendar', steps:[
 {npc:'Morgen! Wie war dein Wochenende?', ru:'Доброе утро! Как прошли выходные?', task:'Ответьте: «Было супер!»', say:['Es war super!','Super!','Es war toll!','Sehr schön!','Es war sehr schön!'], dis:['ist','hatte'], err:[{re:/^es ist (super|toll)/, tip:'О прошлом — <b>war</b>: Es war super!'}]},
 {npc:'Was hast du gemacht?', ru:'Что ты делал?', task:'Скажите, что в субботу были в кино.', say:['Am Samstag war ich im Kino.','Ich war am Samstag im Kino.','Ich war im Kino.'], dis:['bin','ins'], err:[{re:/ich bin (am samstag )?im kino/, tip:'«Был» — <b>war</b>: Ich war am Samstag im Kino.'}]},
 {npc:'Cool! Und am Sonntag?', ru:'Круто! А в воскресенье?', task:'Скажите: «В воскресенье у меня были гости».', say:['Am Sonntag hatte ich Besuch.','Ich hatte Besuch.','Ich hatte am Sonntag Besuch.'], dis:['habe','war']},
 {npc:'Schön! Was habt ihr gemacht?', ru:'Здорово! Что вы делали?', task:'Скажите: «Мы вместе готовили».', say:['Wir haben zusammen gekocht.','Wir haben gekocht.','Zuerst haben wir zusammen gekocht.'], dis:['sind','kocht']},
 {npc:'Klingt toll! Ich hatte leider keine Zeit. Ich musste arbeiten.', ru:'Звучит здорово! А у меня не было времени. Пришлось работать.', task:'Посочувствуйте: «Ох, жаль!»', say:['Oh, schade!','Schade!','Oh, das ist schade!','Das ist schade!'], dis:['schön','gut']},
 {npc:'Ja… Aber nächstes Wochenende fahre ich nach Hamburg!', ru:'Да… Зато на следующих выходных я еду в Гамбург!', task:'Скажите: «Звучит здорово! Хорошей поездки!»', say:['Das klingt toll! Gute Reise!','Klingt toll! Gute Reise!','Toll! Gute Reise!','Gute Reise!','Das klingt toll!'], dis:['Reisen','gut']}
]}
);

/* ---------- словарь ---------- */
const T = id => C.topics.find(t => t.id === id);
const add = (id, list) => T(id).words.push(...list);

add('menschen', [['der Junge','мальчик'],['das Mädchen','девочка'],['die Leute','люди (мн.)'],['der Ehemann','муж'],['die Ehefrau','жена'],['die Großeltern','бабушка и дедушка (мн.)'],['der Onkel','дядя'],['die Tante','тётя'],['der Cousin','двоюродный брат'],['die Cousine','двоюродная сестра'],['die Geschwister','братья и сёстры (мн.)'],['der Partner','партнёр'],['die Partnerin','партнёрша'],['der Gast','гость'],['der Herr','господин'],['geschieden','разведён(а)']]);
add('essen', [['das Mittagessen','обед'],['die Suppe','суп'],['der Salat','салат'],['das Gemüse','овощи'],['das Obst','фрукты'],['die Banane','банан'],['die Orange','апельсин'],['die Zwiebel','лук'],['der Reis','рис'],['die Nudeln','макароны (мн.)'],['die Wurst','колбаса'],['das Hähnchen','курица (блюдо)'],['der Joghurt','йогурт'],['die Sahne','сливки'],['das Salz','соль'],['der Pfeffer','перец'],['das Öl','масло (растительное)'],['der Wein','вино'],['die Flasche','бутылка'],['das Glas','стакан; бокал'],['die Tasse','чашка'],['der Teller','тарелка'],['das Messer','нож'],['die Gabel','вилка'],['der Löffel','ложка'],['der Durst','жажда'],['süß','сладкий'],['sauer','кислый'],['scharf','острый'],['frisch','свежий']]);
add('zeit', [['die Uhr','часы; час (о времени)'],['die Uhrzeit','время (на часах)'],['die Sekunde','секунда'],['der Vormittag','первая половина дня'],['der Mittag','полдень'],['der Nachmittag','вторая половина дня'],['die Zeit','время'],['der Moment','момент'],['früher','раньше'],['später','позже'],['bald','скоро'],['nie','никогда'],['selten','редко'],['schon','уже'],['noch','ещё'],['vorgestern','позавчера'],['übermorgen','послезавтра'],['täglich','ежедневно'],['die Pause','перерыв'],['der Feiertag','праздничный день']]);
add('wohnung', [['das Wohnzimmer','гостиная'],['der Flur','коридор'],['die Toilette','туалет'],['die Dusche','душ'],['der Keller','подвал'],['der Garten','сад'],['das Sofa','диван'],['der Sessel','кресло'],['der Teppich','ковёр'],['das Regal','полка, стеллаж'],['der Kühlschrank','холодильник'],['der Herd','плита'],['die Waschmaschine','стиральная машина'],['der Spiegel','зеркало'],['die Heizung','отопление'],['der Stock','этаж'],['der Aufzug','лифт'],['der Vermieter','арендодатель'],['dunkel','тёмный'],['laut','громкий, шумный'],['gemütlich','уютный'],['sauber','чистый'],['schmutzig','грязный']]);
add('stadt', [['das Taxi','такси'],['die Straßenbahn','трамвай'],['das Flugzeug','самолёт'],['das Schiff','корабль'],['der Platz','площадь; место'],['die Kreuzung','перекрёсток'],['die Ampel','светофор'],['die Brücke','мост'],['die Kirche','церковь'],['das Museum','музей'],['das Rathaus','ратуша, мэрия'],['die Bibliothek','библиотека'],['das Café','кафе'],['die Bäckerei','булочная'],['der Markt','рынок'],['das Theater','театр'],['das Zentrum','центр'],['die Polizei','полиция'],['die Ecke','угол'],['nah','близко'],['gegenüber','напротив']]);
add('koerper', [['das Gesicht','лицо'],['die Haare','волосы (мн.)'],['der Finger','палец'],['das Knie','колено'],['der Magen','желудок'],['das Herz','сердце'],['die Erkältung','простуда'],['der Husten','кашель'],['der Schnupfen','насморк'],['die Schmerzen','боли (мн.)'],['das Medikament','лекарство'],['das Rezept','рецепт'],['die Krankenkasse','больничная касса, медстраховка'],['der Notfall','экстренный случай'],['die Praxis','врачебный кабинет, практика'],['der Zahnarzt','зубной врач'],['die Grippe','грипп'],['erkältet','простужен']]);
add('arbeit', [['die Firma','фирма'],['der Kunde','клиент'],['die Besprechung','совещание'],['das Gehalt','зарплата'],['die Stelle','должность, вакансия'],['die Bewerbung','заявление о приёме на работу'],['der Arbeitsplatz','рабочее место'],['der Feierabend','конец рабочего дня'],['der Drucker','принтер'],['das Papier','бумага'],['der Kugelschreiber','ручка'],['die Nachricht','сообщение'],['das Internet','интернет'],['das Passwort','пароль'],['die Kollegin','коллега (ж.)'],['arbeitslos','безработный']]);
add('verben', [['bleiben','оставаться'],['bringen','приносить'],['mitbringen','приносить с собой'],['denken','думать'],['wissen','знать (факт)'],['kennen','знать (быть знакомым)'],['fragen','спрашивать'],['antworten','отвечать'],['sagen','говорить, сказать'],['erzählen','рассказывать'],['hören','слышать, слушать'],['zeigen','показывать'],['öffnen','открывать'],['schließen','закрывать'],['beginnen','начинать(ся)'],['anfangen','начинать'],['warten','ждать'],['bezahlen','оплачивать'],['kosten','стоить'],['leben','жить'],['liegen','лежать'],['stehen','стоять'],['sitzen','сидеть'],['laufen','бегать; идти'],['schwimmen','плавать'],['tanzen','танцевать'],['singen','петь'],['reisen','путешествовать'],['besuchen','посещать, навещать'],['treffen','встречать'],['mögen','любить, нравиться'],['können','мочь, уметь'],['müssen','быть должным'],['wollen','хотеть'],['dürfen','иметь разрешение'],['mitkommen','идти вместе'],['einladen','приглашать'],['vergessen','забывать'],['bestellen','заказывать'],['waschen','мыть, стирать'],['putzen','убирать, чистить'],['fernsehen','смотреть телевизор'],['abholen','забирать (кого-то)'],['gefallen','нравиться'],['schmecken','быть вкусным'],['glauben','верить, полагать'],['lieben','любить'],['heißen','называться, зваться'],['fliegen','лететь'],['telefonieren','разговаривать по телефону'],['studieren','учиться в вузе'],['mieten','снимать (жильё)'],['ausfüllen','заполнять'],['unterschreiben','подписывать'],['anmelden','регистрировать'],['wehtun','болеть (о части тела)']]);
add('adjektive', [['lang','длинный, долгий'],['kurz','короткий'],['voll','полный'],['leer','пустой'],['offen','открытый'],['geschlossen','закрытый'],['nett','милый, приятный'],['freundlich','дружелюбный'],['lustig','весёлый, смешной'],['langweilig','скучный'],['interessant','интересный'],['toll','классный'],['schrecklich','ужасный'],['glücklich','счастливый'],['traurig','грустный'],['fertig','готовый'],['kaputt','сломанный'],['einfach','простой'],['schwierig','трудный'],['ganz','целый; совсем'],['genug','достаточно'],['sicher','уверенный; надёжный'],['zufrieden','довольный'],['allein','один, одиноко'],['zusammen','вместе'],['wieder','снова'],['sehr','очень'],['ein bisschen','немного'],['auch','тоже'],['nur','только'],['ziemlich','довольно'],['natürlich','конечно'],['vielleicht','может быть'],['leider','к сожалению'],['dick','толстый'],['dünn','тонкий, худой']]);

C.topics.push(
{id:'klein', t:'Kleine Wörter', ru:'Вопросы, предлоги, союзы', words:[
 ['wer','кто'],['was','что'],['wo','где'],['woher','откуда'],['wohin','куда'],['wann','когда'],['wie','как'],['warum','почему'],['wie viel','сколько'],['welcher','который, какой'],['und','и'],['oder','или'],['aber','но'],['denn','ведь, потому что'],['in','в'],['an','у, на (вертикальном)'],['auf','на (сверху)'],['unter','под'],['über','над; о'],['neben','рядом с'],['vor','перед'],['hinter','за, позади'],['zwischen','между'],['mit','с'],['ohne','без'],['für','для'],['von','от; из'],['zu','к'],['bei','у, при'],['nach','после; в (город)'],['aus','из'],['seit','с (какого-то времени)'],['um','в (о времени); вокруг'],['ja','да'],['nein','нет'],['doch','да (в ответ на отрицание)'],['nicht','не'],['bitte','пожалуйста'],['danke','спасибо']
]},
{id:'zahlen', t:'Zahlen', ru:'Числа', words:[
 ['null','ноль'],['eins','один'],['zwei','два'],['drei','три'],['vier','четыре'],['fünf','пять'],['sechs','шесть'],['sieben','семь'],['acht','восемь'],['neun','девять'],['zehn','десять'],['elf','одиннадцать'],['zwölf','двенадцать'],['sechzehn','шестнадцать'],['siebzehn','семнадцать'],['zwanzig','двадцать'],['dreißig','тридцать'],['hundert','сто'],['tausend','тысяча'],['die Zahl','число'],['die Hälfte','половина'],['das Viertel','четверть'],['erste','первый'],['zweite','второй'],['dritte','третий']
]},
{id:'kleidung', t:'Kleidung und Farben', ru:'Одежда и цвета', words:[
 ['die Kleidung','одежда'],['die Hose','брюки'],['die Jeans','джинсы'],['das Hemd','рубашка'],['die Bluse','блузка'],['das T-Shirt','футболка'],['der Pullover','свитер'],['die Jacke','куртка'],['der Mantel','пальто'],['das Kleid','платье'],['der Rock','юбка'],['der Anzug','костюм'],['die Schuhe','обувь, туфли (мн.)'],['der Stiefel','сапог'],['die Socke','носок'],['die Mütze','шапка'],['der Hut','шляпа'],['der Schal','шарф'],['die Handschuhe','перчатки (мн.)'],['die Tasche','сумка'],['die Brille','очки'],['die Größe','размер'],['die Umkleidekabine','примерочная'],['rot','красный'],['blau','синий'],['grün','зелёный'],['gelb','жёлтый'],['schwarz','чёрный'],['weiß','белый'],['grau','серый'],['braun','коричневый'],['bunt','разноцветный'],['rosa','розовый']
]},
{id:'wetter', t:'Wetter und Jahreszeiten', ru:'Погода, времена года, месяцы', words:[
 ['der Frühling','весна'],['der Sommer','лето'],['der Herbst','осень'],['der Winter','зима'],['die Jahreszeit','время года'],['der Januar','январь'],['der Februar','февраль'],['der März','март'],['der April','апрель'],['der Mai','май'],['der Juni','июнь'],['der Juli','июль'],['der August','август'],['der September','сентябрь'],['der Oktober','октябрь'],['der November','ноябрь'],['der Dezember','декабрь'],['der Schnee','снег'],['der Wind','ветер'],['die Wolke','облако'],['das Gewitter','гроза'],['der Himmel','небо'],['die Temperatur','температура'],['sonnig','солнечный'],['bewölkt','облачный'],['windig','ветреный'],['regnen','идти (о дожде)'],['schneien','идти (о снеге)'],['nass','мокрый'],['trocken','сухой']
]},
{id:'berufe', t:'Berufe', ru:'Профессии', words:[
 ['der Lehrer','учитель'],['die Lehrerin','учительница'],['der Ingenieur','инженер'],['der Programmierer','программист'],['der Verkäufer','продавец'],['die Verkäuferin','продавщица'],['der Kellner','официант'],['die Kellnerin','официантка'],['der Koch','повар'],['der Fahrer','водитель'],['der Mechaniker','механик'],['der Krankenpfleger','медбрат'],['die Krankenpflegerin','медсестра'],['der Polizist','полицейский'],['der Student','студент'],['die Studentin','студентка'],['der Schüler','школьник'],['der Rentner','пенсионер'],['der Friseur','парикмахер'],['der Bäcker','пекарь'],['die Hausfrau','домохозяйка'],['der Elektriker','электрик'],['der Architekt','архитектор'],['der Handwerker','мастер, ремесленник']
]},
{id:'laender', t:'Länder und Sprachen', ru:'Страны и языки', words:[
 ['das Land','страна'],['die Sprache','язык'],['die Heimat','родина'],['das Ausland','заграница'],['Deutschland','Германия'],['Österreich','Австрия'],['die Schweiz','Швейцария'],['Russland','Россия'],['die Ukraine','Украина'],['Litauen','Литва'],['Polen','Польша'],['Frankreich','Франция'],['Italien','Италия'],['Spanien','Испания'],['die USA','США (мн.)'],['Deutsch','немецкий язык'],['Englisch','английский язык'],['Russisch','русский язык'],['Litauisch','литовский язык'],['der Ausländer','иностранец'],['die Staatsangehörigkeit','гражданство'],['international','международный']
]},
{id:'freizeit', t:'Freizeit', ru:'Свободное время и природа', words:[
 ['die Freizeit','свободное время'],['das Spiel','игра'],['der Fußball','футбол'],['das Schwimmbad','бассейн'],['das Fitnessstudio','фитнес-клуб'],['das Konzert','концерт'],['die Party','вечеринка'],['das Fest','праздник'],['der Ausflug','поездка, экскурсия'],['der Spaziergang','прогулка'],['das Bild','картина; картинка'],['die Zeitung','газета'],['die Zeitschrift','журнал'],['das Lied','песня'],['die Gitarre','гитара'],['der Fernseher','телевизор'],['der Strand','пляж'],['das Meer','море'],['der See','озеро'],['der Berg','гора'],['der Wald','лес'],['das Tier','животное'],['der Hund','собака'],['die Katze','кошка'],['die Einladung','приглашение'],['das Geschenk','подарок'],['der Geburtstag','день рождения']
]},
{id:'geschaeft', t:'Einkaufen und Geld', ru:'Покупки и деньги', words:[
 ['das Geld','деньги'],['der Euro','евро'],['der Cent','цент'],['das Geschäft','магазин'],['der Laden','лавка, магазин'],['das Kaufhaus','универмаг'],['die Kasse','касса'],['der Preis','цена'],['das Angebot','предложение, скидка'],['die Karte','карта, карточка'],['das Bargeld','наличные'],['die Quittung','квитанция, чек'],['das Kilo','килограмм'],['der Liter','литр'],['das Gramm','грамм'],['das Stück','штука; кусок'],['die Packung','упаковка'],['die Dose','банка'],['die Tüte','пакет'],['der Automat','автомат'],['geöffnet','открыто'],['günstig','выгодный, недорогой'],['kostenlos','бесплатный']
]},
{id:'reise', t:'Reise und Hotel', ru:'Путешествие и гостиница', words:[
 ['das Hotel','гостиница'],['der Koffer','чемодан'],['das Gepäck','багаж'],['der Rucksack','рюкзак'],['das Ticket','билет'],['der Abflug','вылет'],['die Ankunft','прибытие'],['die Abfahrt','отправление'],['das Gleis','путь (на вокзале)'],['der Bahnsteig','перрон'],['die Verspätung','опоздание'],['der Fahrplan','расписание'],['die Rezeption','ресепшн'],['das Einzelzimmer','одноместный номер'],['das Doppelzimmer','двухместный номер'],['die Übernachtung','ночёвка'],['die Grenze','граница'],['der Tourist','турист'],['die Sehenswürdigkeit','достопримечательность'],['der Stadtplan','карта города'],['die Ferien','каникулы (мн.)'],['pünktlich','пунктуальный, вовремя'],['direkt','прямо, напрямую']
]},
{id:'amt', t:'Ämter und Formulare', ru:'Учреждения и документы', words:[
 ['das Amt','ведомство'],['die Behörde','учреждение, орган власти'],['die Anmeldung','регистрация'],['das Formular','бланк, анкета'],['der Ausweis','удостоверение личности'],['der Pass','паспорт'],['das Visum','виза'],['die Adresse','адрес'],['die Postleitzahl','почтовый индекс'],['die Hausnummer','номер дома'],['der Vorname','имя'],['der Familienname','фамилия'],['das Geburtsdatum','дата рождения'],['der Geburtsort','место рождения'],['das Alter','возраст'],['der Familienstand','семейное положение'],['die Unterschrift','подпись'],['die Nummer','номер'],['die Telefonnummer','номер телефона'],['das Konto','банковский счёт'],['die Gebühr','пошлина, сбор'],['das Dokument','документ'],['die Kopie','копия'],['das Foto','фотография'],['männlich','мужской'],['weiblich','женский']
]}
);

/* порядок тем: сначала самое нужное (на id слов это не влияет) */
const ORDER = ['menschen','klein','zahlen','essen','zeit','verben','wohnung','stadt','adjektive','kleidung','wetter','koerper','arbeit','berufe','laender','freizeit','geschaeft','reise','amt'];
C.topics.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

})(window.CONTENT);
