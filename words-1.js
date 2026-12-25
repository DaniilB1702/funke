/* Funke — словарь A2, часть 1. Строка: слово|формы (мн. число / er-форма, Perfekt)|перевод|пример|перевод примера.
   Новые слова только дописываются в конец темы: id слова = id темы + номер строки. */
window.TOPICS2 = [];
window.WT = (id, t, ru, src) => window.TOPICS2.push({id, t, ru, src});

WT('kueche', 'In der Küche', 'Кухня и посуда', `
der Topf|Töpfe|кастрюля
die Pfanne|Pfannen|сковорода
der Backofen|Backöfen|духовка
die Mikrowelle|Mikrowellen|микроволновка
die Spülmaschine|Spülmaschinen|посудомоечная машина
der Wasserkocher|Wasserkocher|электрочайник
die Kaffeemaschine|Kaffeemaschinen|кофеварка
das Geschirr||посуда
das Besteck||столовые приборы
die Schüssel|Schüsseln|миска
der Becher|Becher|кружка, стакан
die Kanne|Kannen|чайник (заварочный), кофейник
der Deckel|Deckel|крышка
das Brett|Bretter|доска
das Tablett|Tabletts|поднос
die Serviette|Servietten|салфетка
der Müll||мусор
der Mülleimer|Mülleimer|мусорное ведро
das Spülbecken|Spülbecken|кухонная раковина
der Gefrierschrank|Gefrierschränke|морозильник
der Dosenöffner|Dosenöffner|консервный нож
die Schublade|Schubladen|выдвижной ящик
das Geschirrtuch|Geschirrtücher|кухонное полотенце
der Toaster|Toaster|тостер
die Tischdecke|Tischdecken|скатерть`);

WT('obstgem', 'Obst und Gemüse', 'Фрукты и овощи', `
die Birne|Birnen|груша
die Kirsche|Kirschen|вишня, черешня
die Erdbeere|Erdbeeren|клубника
die Himbeere|Himbeeren|малина
die Heidelbeere|Heidelbeeren|черника
die Zitrone|Zitronen|лимон
die Traube|Trauben|виноград
der Pfirsich|Pfirsiche|персик
die Aprikose|Aprikosen|абрикос
die Pflaume|Pflaumen|слива
die Melone|Melonen|дыня
die Wassermelone|Wassermelonen|арбуз
die Ananas|Ananas|ананас
die Nuss|Nüsse|орех
die Gurke|Gurken|огурец
die Paprika|Paprikas|болгарский перец
die Karotte|Karotten|морковь
der Kohl||капуста
der Blumenkohl||цветная капуста
der Brokkoli||брокколи
der Knoblauch||чеснок
die Bohne|Bohnen|фасоль
die Erbse|Erbsen|горох, горошина
der Mais||кукуруза
der Pilz|Pilze|гриб
der Spinat||шпинат
der Kürbis|Kürbisse|тыква
die Aubergine|Auberginen|баклажан
die Zucchini|Zucchini|кабачок
der Spargel||спаржа
das Radieschen|Radieschen|редис
die Olive|Oliven|оливка
die Petersilie||петрушка
die Rosine|Rosinen|изюм
reif||спелый`);

WT('lebensmittel', 'Lebensmittel', 'Продукты и блюда', `
das Lebensmittel|Lebensmittel|продукт питания
das Mehl||мука
der Honig||мёд
die Marmelade|Marmeladen|джем, варенье
die Schokolade|Schokoladen|шоколад
der Keks|Kekse|печенье
das Eis||мороженое; лёд
die Torte|Torten|торт
das Bonbon|Bonbons|конфета
der Quark||творог
der Schinken|Schinken|ветчина
das Würstchen|Würstchen|сосиска
das Rindfleisch||говядина
das Schweinefleisch||свинина
das Hackfleisch||фарш
das Schnitzel|Schnitzel|шницель
der Braten|Braten|жаркое
der Lachs||лосось
der Thunfisch||тунец
die Soße|Soßen|соус
der Senf||горчица
der Essig||уксус
das Müsli|Müslis|мюсли
der Pfannkuchen|Pfannkuchen|блин
die Pizza|Pizzas|пицца
die Pommes||картофель фри (мн.)
die Vorspeise|Vorspeisen|закуска
das Hauptgericht|Hauptgerichte|основное блюдо
der Nachtisch|Nachtische|десерт
das Getränk|Getränke|напиток
das Mineralwasser||минеральная вода
die Limonade|Limonaden|лимонад
der Sekt||игристое вино
der Alkohol||алкоголь
das Vollkornbrot|Vollkornbrote|цельнозерновой хлеб
die Scheibe|Scheiben|ломтик
der Snack|Snacks|перекус
der Imbiss|Imbisse|закусочная
die Mahlzeit|Mahlzeiten|приём пищи
das Gericht|Gerichte|блюдо; суд`);

WT('kochen', 'Kochen', 'Готовим и пробуем', `
backen|backt, hat gebacken|печь|Meine Oma backt jeden Sonntag einen Kuchen.|Моя бабушка каждое воскресенье печёт пирог.
braten|brät, hat gebraten|жарить|Ich brate das Fleisch in der Pfanne.|Я жарю мясо на сковороде.
schneiden|schneidet, hat geschnitten|резать|Schneiden Sie die Zwiebel klein.|Нарежьте лук мелко.
schälen|schält, hat geschält|чистить (овощи)|Er schält die Kartoffeln.|Он чистит картошку.
rühren|rührt, hat gerührt|мешать, размешивать|Rühr bitte die Suppe!|Помешай, пожалуйста, суп!
mischen|mischt, hat gemischt|смешивать|Mischen Sie Mehl und Eier.|Смешайте муку и яйца.
probieren|probiert, hat probiert|пробовать|Möchten Sie den Käse probieren?|Хотите попробовать сыр?
grillen|grillt, hat gegrillt|жарить на гриле|Im Sommer grillen wir im Garten.|Летом мы жарим на гриле в саду.
gießen|gießt, hat gegossen|лить; поливать|Ich gieße die Blumen.|Я поливаю цветы.
füllen|füllt, hat gefüllt|наполнять|Füll die Flasche mit Wasser!|Наполни бутылку водой!
das Kochrezept|Kochrezepte|кулинарный рецепт
die Zutat|Zutaten|ингредиент
der Geschmack|Geschmäcker|вкус
der Appetit||аппетит
bitter||горький
salzig||солёный
fett||жирный
roh||сырой
gekocht||варёный
gebraten||жареный
satt||сытый
hungrig||голодный
durstig||испытывающий жажду
vegetarisch||вегетарианский
vegan||веганский`);

WT('haushalt', 'Haushalt', 'Домашние дела', `
der Haushalt|Haushalte|домашнее хозяйство
der Staubsauger|Staubsauger|пылесос
staubsaugen|staubsaugt, hat gestaubsaugt|пылесосить|Am Samstag staubsauge ich die Wohnung.|В субботу я пылесошу квартиру.
bügeln|bügelt, hat gebügelt|гладить (бельё)|Er bügelt seine Hemden selbst.|Он сам гладит свои рубашки.
das Bügeleisen|Bügeleisen|утюг
die Wäsche||бельё, стирка
aufräumen|räumt auf, hat aufgeräumt|убирать, наводить порядок|Räum bitte dein Zimmer auf!|Убери, пожалуйста, свою комнату!
spülen|spült, hat gespült|мыть посуду|Ich spüle, und du trocknest ab.|Я мою посуду, а ты вытираешь.
abtrocknen|trocknet ab, hat abgetrocknet|вытирать насухо|Trocknest du bitte die Teller ab?|Вытрешь, пожалуйста, тарелки?
wischen|wischt, hat gewischt|протирать, мыть (пол)|Ich muss noch den Boden wischen.|Мне ещё нужно вымыть пол.
der Eimer|Eimer|ведро
der Besen|Besen|метла, веник
der Lappen|Lappen|тряпка
der Schwamm|Schwämme|губка
der Staub||пыль
das Waschmittel|Waschmittel|стиральный порошок
der Trockner|Trockner|сушилка
aufhängen|hängt auf, hat aufgehängt|вешать|Kannst du die Wäsche aufhängen?|Можешь повесить бельё?
reparieren|repariert, hat repariert|ремонтировать|Mein Vater repariert das Fahrrad.|Мой отец чинит велосипед.
die Ordnung||порядок
die Unordnung||беспорядок
ordentlich||аккуратный
der Fleck|Flecken|пятно
die Mülltonne|Mülltonnen|мусорный бак
trennen|trennt, hat getrennt|разделять, сортировать|In Deutschland trennt man den Müll.|В Германии мусор сортируют.
die Hausarbeit|Hausarbeiten|работа по дому
der Putzmann|Putzmänner|уборщик
die Putzfrau|Putzfrauen|уборщица
der Hausmeister|Hausmeister|комендант, завхоз
der Föhn|Föhne|фен`);

WT('moebel', 'Haus und Möbel', 'Дом и мебель', `
die Möbel||мебель (мн.)
der Kleiderschrank|Kleiderschränke|платяной шкаф
der Schreibtisch|Schreibtische|письменный стол
die Couch|Couchs|диван
das Kissen|Kissen|подушка
die Decke|Decken|одеяло; потолок
die Matratze|Matratzen|матрас
der Vorhang|Vorhänge|штора
die Wand|Wände|стена
der Boden|Böden|пол
das Dach|Dächer|крыша
die Treppe|Treppen|лестница
der Eingang|Eingänge|вход
der Ausgang|Ausgänge|выход
die Garage|Garagen|гараж
die Terrasse|Terrassen|терраса
der Hof|Höfe|двор
das Arbeitszimmer|Arbeitszimmer|кабинет
das Kinderzimmer|Kinderzimmer|детская
das Esszimmer|Esszimmer|столовая
der Dachboden|Dachböden|чердак
das Erdgeschoss|Erdgeschosse|первый этаж
die Etage|Etagen|этаж
die Klingel|Klingeln|звонок
klingeln|klingelt, hat geklingelt|звонить (в дверь, о телефоне)|Es hat an der Tür geklingelt.|В дверь позвонили.
die Steckdose|Steckdosen|розетка
der Schalter|Schalter|выключатель; окошко кассы
das Licht|Lichter|свет
die Kerze|Kerzen|свеча
die Vase|Vasen|ваза
der Wecker|Wecker|будильник
die Badewanne|Badewannen|ванна
das Waschbecken|Waschbecken|раковина
der Wasserhahn|Wasserhähne|водопроводный кран
bequem||удобный
modern||современный
altmodisch||старомодный`);

WT('umzug', 'Wohnen und Umzug', 'Аренда и переезд', `
der Umzug|Umzüge|переезд
umziehen|zieht um, ist umgezogen|переезжать|Wir ziehen im Mai nach Hamburg um.|В мае мы переезжаем в Гамбург.
einziehen|zieht ein, ist eingezogen|въезжать|Wann können wir einziehen?|Когда мы можем въехать?
ausziehen|zieht aus, ist ausgezogen|съезжать; снимать (одежду)|Meine Tochter ist ausgezogen.|Моя дочь съехала.
vermieten|vermietet, hat vermietet|сдавать|Er vermietet zwei Zimmer.|Он сдаёт две комнаты.
der Mieter|Mieter|квартиросъёмщик
die Mieterin|Mieterinnen|квартиросъёмщица
der Mietvertrag|Mietverträge|договор аренды
die Kaution|Kautionen|залог
die Nebenkosten||коммунальные платежи (мн.)
der Strom||электричество; ток
das Gas||газ
der Quadratmeter|Quadratmeter|квадратный метр
die Wohngemeinschaft|Wohngemeinschaften|совместно снимаемая квартира
der Mitbewohner|Mitbewohner|сосед по квартире
die Nachbarin|Nachbarinnen|соседка
der Makler|Makler|риелтор
die Anzeige|Anzeigen|объявление
die Besichtigung|Besichtigungen|осмотр, просмотр
besichtigen|besichtigt, hat besichtigt|осматривать|Wir möchten die Wohnung besichtigen.|Мы хотели бы осмотреть квартиру.
möbliert||меблированный
kündigen|kündigt, hat gekündigt|расторгать договор; увольняться|Sie hat ihre Wohnung gekündigt.|Она расторгла договор аренды.
die Kündigung|Kündigungen|расторжение; увольнение
renovieren|renoviert, hat renoviert|делать ремонт|Wir renovieren gerade die Küche.|Мы как раз ремонтируем кухню.
der Karton|Kartons|картонная коробка
die Lage|Lagen|расположение; положение
die Gegend|Gegenden|местность, район
das Dorf|Dörfer|деревня
zentral||центральный`);

WT('gebaeude', 'In der Stadt', 'Здания и места в городе', `
das Gebäude|Gebäude|здание
das Hochhaus|Hochhäuser|высотный дом
der Turm|Türme|башня
das Schloss|Schlösser|замок, дворец
die Burg|Burgen|крепость
der Dom|Dome|собор
das Stadion|Stadien|стадион
der Zoo|Zoos|зоопарк
der Kindergarten|Kindergärten|детский сад
die Universität|Universitäten|университет
die Buchhandlung|Buchhandlungen|книжный магазин
die Metzgerei|Metzgereien|мясная лавка
die Drogerie|Drogerien|магазин бытовой химии
der Kiosk|Kioske|киоск
die Reinigung|Reinigungen|химчистка
die Tankstelle|Tankstellen|заправка
die Werkstatt|Werkstätten|мастерская, автосервис
der Parkplatz|Parkplätze|парковочное место
das Parkhaus|Parkhäuser|многоэтажная парковка
der Spielplatz|Spielplätze|детская площадка
der Friedhof|Friedhöfe|кладбище
die Fabrik|Fabriken|завод, фабрика
das Einkaufszentrum|Einkaufszentren|торговый центр
die Fußgängerzone|Fußgängerzonen|пешеходная зона
der Bürgersteig|Bürgersteige|тротуар
der Brunnen|Brunnen|фонтан; колодец
das Denkmal|Denkmäler|памятник
der Stadtteil|Stadtteile|район города
die Altstadt|Altstädte|старый город
der Vorort|Vororte|пригород
die Hauptstadt|Hauptstädte|столица
der Einwohner|Einwohner|житель
die Kneipe|Kneipen|пивная, паб
die Botschaft|Botschaften|посольство
der Hafen|Häfen|порт
die Baustelle|Baustellen|стройка`);

WT('verkehr', 'Verkehr und Auto', 'Движение и машина', `
der Verkehr||движение, транспорт
der Stau|Staus|пробка
die Autobahn|Autobahnen|автобан
die Landstraße|Landstraßen|шоссе
der Führerschein|Führerscheine|водительские права
das Motorrad|Motorräder|мотоцикл
der Lastwagen|Lastwagen|грузовик
der Wagen|Wagen|машина; вагон
das Boot|Boote|лодка
die Fähre|Fähren|паром
der Hubschrauber|Hubschrauber|вертолёт
der Reifen|Reifen|шина
das Rad|Räder|колесо; велосипед
der Motor|Motoren|двигатель
die Bremse|Bremsen|тормоз
bremsen|bremst, hat gebremst|тормозить|Der Bus hat plötzlich gebremst.|Автобус внезапно затормозил.
das Benzin||бензин
tanken|tankt, hat getankt|заправляться|Ich muss noch tanken.|Мне ещё нужно заправиться.
parken|parkt, hat geparkt|парковать(ся)|Hier darf man nicht parken.|Здесь нельзя парковаться.
überholen|überholt, hat überholt|обгонять|Er überholt den Lastwagen.|Он обгоняет грузовик.
abbiegen|biegt ab, ist abgebogen|поворачивать|Biegen Sie an der Ampel links ab.|У светофора поверните налево.
überqueren|überquert, hat überquert|переходить (улицу)|Wir überqueren die Straße.|Мы переходим улицу.
das Schild|Schilder|табличка, знак
die Kurve|Kurven|поворот
der Fußgänger|Fußgänger|пешеход
der Radfahrer|Radfahrer|велосипедист
der Radweg|Radwege|велодорожка
der Autofahrer|Autofahrer|водитель
der Beifahrer|Beifahrer|пассажир рядом с водителем
der Passagier|Passagiere|пассажир
die Geschwindigkeit|Geschwindigkeiten|скорость
der Kilometer|Kilometer|километр
der Meter|Meter|метр
die Richtung|Richtungen|направление
die Umleitung|Umleitungen|объезд
der Sitzplatz|Sitzplätze|сидячее место
die Monatskarte|Monatskarten|проездной на месяц
der Fahrgast|Fahrgäste|пассажир (автобуса, поезда)
die Linie|Linien|линия, маршрут
der Anschluss|Anschlüsse|пересадка (рейс); подключение
verpassen|verpasst, hat verpasst|опоздать на, пропустить|Ich habe den Zug verpasst.|Я опоздал на поезд.
einsteigen|steigt ein, ist eingestiegen|садиться (в транспорт)|Bitte einsteigen!|Прошу садиться!
aussteigen|steigt aus, ist ausgestiegen|выходить (из транспорта)|Wo muss ich aussteigen?|Где мне выходить?
umsteigen|steigt um, ist umgestiegen|пересаживаться|In Köln müssen Sie umsteigen.|В Кёльне вам нужно пересесть.
abfahren|fährt ab, ist abgefahren|отправляться|Der Zug fährt um neun ab.|Поезд отправляется в девять.`);

WT('natur', 'Natur', 'Природа', `
die Natur||природа
der Baum|Bäume|дерево
die Blume|Blumen|цветок
die Rose|Rosen|роза
das Gras|Gräser|трава
das Blatt|Blätter|лист
die Pflanze|Pflanzen|растение
der Ast|Äste|ветка
die Wiese|Wiesen|луг
das Feld|Felder|поле
der Fluss|Flüsse|река
der Bach|Bäche|ручей
der Teich|Teiche|пруд
die Insel|Inseln|остров
die Küste|Küsten|побережье
der Sand||песок
der Stein|Steine|камень
der Hügel|Hügel|холм
das Tal|Täler|долина
das Gebirge|Gebirge|горы, горный массив
der Gipfel|Gipfel|вершина
die Höhle|Höhlen|пещера
die Wüste|Wüsten|пустыня
der Weg|Wege|дорога, путь
die Landschaft|Landschaften|ландшафт, пейзаж
die Erde||земля
die Welt|Welten|мир
der Mond|Monde|луна
der Stern|Sterne|звезда
die Luft||воздух
das Feuer|Feuer|огонь
die Welle|Wellen|волна
der Schatten|Schatten|тень
das Ufer|Ufer|берег
das Holz|Hölzer|древесина, дерево
wachsen|wächst, ist gewachsen|расти|Im Garten wachsen Tomaten.|В саду растут помидоры.
blühen|blüht, hat geblüht|цвести|Im Mai blühen die Bäume.|В мае цветут деревья.
pflücken|pflückt, hat gepflückt|рвать, собирать|Wir pflücken Äpfel.|Мы собираем яблоки.`);

WT('tiere', 'Tiere', 'Животные', `
der Vogel|Vögel|птица
das Pferd|Pferde|лошадь
die Kuh|Kühe|корова
das Schwein|Schweine|свинья
das Schaf|Schafe|овца
die Ziege|Ziegen|коза
das Huhn|Hühner|курица
der Hahn|Hähne|петух
die Ente|Enten|утка
die Gans|Gänse|гусь
die Maus|Mäuse|мышь
das Kaninchen|Kaninchen|кролик
der Hase|Hasen|заяц
der Fuchs|Füchse|лиса
der Wolf|Wölfe|волк
der Bär|Bären|медведь
der Hirsch|Hirsche|олень
das Eichhörnchen|Eichhörnchen|белка
der Igel|Igel|ёж
der Löwe|Löwen|лев
der Tiger|Tiger|тигр
der Elefant|Elefanten|слон
der Affe|Affen|обезьяна
die Giraffe|Giraffen|жираф
das Krokodil|Krokodile|крокодил
die Schlange|Schlangen|змея; очередь
die Schildkröte|Schildkröten|черепаха
der Frosch|Frösche|лягушка
die Biene|Bienen|пчела
die Fliege|Fliegen|муха
die Mücke|Mücken|комар
die Spinne|Spinnen|паук
die Ameise|Ameisen|муравей
der Schmetterling|Schmetterlinge|бабочка
das Haustier|Haustiere|домашнее животное
das Futter||корм
füttern|füttert, hat gefüttert|кормить|Hast du die Katze gefüttert?|Ты покормил кошку?
bellen|bellt, hat gebellt|лаять|Der Hund bellt die ganze Nacht.|Собака лает всю ночь.
beißen|beißt, hat gebissen|кусать|Keine Angst, er beißt nicht.|Не бойтесь, он не кусается.`);

WT('umwelt', 'Wetter und Umwelt', 'Погода и экология', `
der Nebel||туман
der Sturm|Stürme|буря
der Donner||гром
der Blitz|Blitze|молния
das Glatteis||гололёд
der Frost||мороз
die Hitze||жара
die Kälte||холод
der Grad|Grade|градус
der Wetterbericht|Wetterberichte|прогноз погоды
das Klima||климат
der Regenschirm|Regenschirme|зонт
der Regenbogen|Regenbögen|радуга
neblig||туманный
kühl||прохладный
frieren|friert, hat gefroren|мёрзнуть|Mach das Fenster zu, ich friere!|Закрой окно, я мёрзну!
schwitzen|schwitzt, hat geschwitzt|потеть|Im Bus haben alle geschwitzt.|В автобусе все вспотели.
scheinen|scheint, hat geschienen|светить; казаться|Heute scheint die Sonne.|Сегодня светит солнце.
die Umwelt||окружающая среда
der Umweltschutz||охрана природы
schützen|schützt, hat geschützt|защищать|Wir müssen die Natur schützen.|Мы должны защищать природу.
das Plastik||пластик
der Abfall|Abfälle|отходы
die Energie|Energien|энергия
sparen|spart, hat gespart|экономить, копить|Wir sparen Strom.|Мы экономим электричество.
verschwenden|verschwendet, hat verschwendet|тратить впустую|Verschwende kein Wasser!|Не трать воду впустую!
das Pfand||залог (за бутылку)
bio||органический, био
der Norden||север
der Süden||юг
der Westen||запад
der Osten||восток`);

WT('koerperb', 'Körper 2', 'Тело: подробнее', `
der Körper|Körper|тело
die Haut|Häute|кожа
das Haar|Haare|волос
die Stirn|Stirnen|лоб
die Wange|Wangen|щека
das Kinn|Kinne|подбородок
die Lippe|Lippen|губа
die Zunge|Zungen|язык (во рту)
die Schulter|Schultern|плечо
die Brust|Brüste|грудь
der Ellbogen|Ellbogen|локоть
das Handgelenk|Handgelenke|запястье
der Daumen|Daumen|большой палец
der Nagel|Nägel|ноготь; гвоздь
die Hüfte|Hüften|бедро (сустав)
der Oberschenkel|Oberschenkel|бедро
der Zeh|Zehen|палец ноги
die Ferse|Fersen|пятка
der Knochen|Knochen|кость
der Muskel|Muskeln|мышца
das Blut||кровь
das Gehirn|Gehirne|мозг
die Lunge|Lungen|лёгкие
die Leber|Lebern|печень
der Bart|Bärte|борода
die Stimme|Stimmen|голос
der Atem||дыхание
atmen|atmet, hat geatmet|дышать|Atmen Sie tief ein!|Вдохните глубоко!
der Schritt|Schritte|шаг`);

WT('gesundheit', 'Gesundheit', 'Здоровье и лечение', `
die Gesundheit||здоровье
die Krankheit|Krankheiten|болезнь
der Patient|Patienten|пациент
die Patientin|Patientinnen|пациентка
die Sprechstunde|Sprechstunden|часы приёма
das Wartezimmer|Wartezimmer|приёмная, комната ожидания
die Versicherung|Versicherungen|страховка
die Überweisung|Überweisungen|направление к врачу; перевод (денег)
die Untersuchung|Untersuchungen|обследование
untersuchen|untersucht, hat untersucht|обследовать|Der Arzt untersucht den Patienten.|Врач осматривает пациента.
die Operation|Operationen|операция
die Spritze|Spritzen|укол, шприц
die Impfung|Impfungen|прививка
das Pflaster|Pflaster|пластырь
die Salbe|Salben|мазь
der Hustensaft|Hustensäfte|сироп от кашля
die Tropfen||капли (мн.)
die Allergie|Allergien|аллергия
allergisch||аллергический; с аллергией
die Entzündung|Entzündungen|воспаление
die Verletzung|Verletzungen|травма
verletzt||раненый, травмированный
die Wunde|Wunden|рана
bluten|blutet, hat geblutet|кровоточить|Dein Finger blutet!|У тебя палец кровоточит!
gebrochen||сломанный
schwanger||беременная
schwindlig||(mir ist schwindlig) кружится голова
die Kopfschmerzen||головная боль (мн.)
die Halsschmerzen||боль в горле (мн.)
die Bauchschmerzen||боль в животе (мн.)
der Durchfall||понос
husten|hustet, hat gehustet|кашлять|Er hustet seit einer Woche.|Он кашляет уже неделю.
niesen|niest, hat geniest|чихать|Wenn jemand niest, sagt man: Gesundheit!|Когда кто-то чихает, говорят: «Будь здоров!»
die Besserung||улучшение (Gute Besserung! — Выздоравливай!)
der Stress||стресс
rauchen|raucht, hat geraucht|курить|Hier darf man nicht rauchen.|Здесь нельзя курить.
die Zigarette|Zigaretten|сигарета
zunehmen|nimmt zu, hat zugenommen|поправиться; увеличиваться|Ich habe zwei Kilo zugenommen.|Я поправился на два кило.
abnehmen|nimmt ab, hat abgenommen|худеть; уменьшаться|Sie möchte abnehmen.|Она хочет похудеть.
der Krankenwagen|Krankenwagen|скорая помощь
die Krankmeldung|Krankmeldungen|больничный лист`);

WT('pflege', 'Körperpflege', 'Уход за собой', `
die Seife|Seifen|мыло
das Shampoo|Shampoos|шампунь
die Zahnbürste|Zahnbürsten|зубная щётка
die Zahnpasta|Zahnpasten|зубная паста
das Handtuch|Handtücher|полотенце
das Duschgel|Duschgels|гель для душа
die Creme|Cremes|крем
das Parfüm|Parfüms|духи
der Kamm|Kämme|расчёска
die Bürste|Bürsten|щётка
die Schere|Scheren|ножницы
das Toilettenpapier||туалетная бумага
das Taschentuch|Taschentücher|носовой платок
der Lippenstift|Lippenstifte|помада
die Windel|Windeln|подгузник
duschen|duscht, hat geduscht|принимать душ|Ich dusche jeden Morgen.|Я принимаю душ каждое утро.
baden|badet, hat gebadet|купаться|Im See darf man baden.|В озере можно купаться.
sich rasieren|rasiert sich, hat sich rasiert|бриться|Er rasiert sich jeden Tag.|Он бреется каждый день.
sich kämmen|kämmt sich, hat sich gekämmt|причёсываться|Kämm dich bitte!|Причешись, пожалуйста!
sich schminken|schminkt sich, hat sich geschminkt|краситься|Sie schminkt sich im Bad.|Она красится в ванной.
der Haarschnitt|Haarschnitte|стрижка
die Frisur|Frisuren|причёска
der Friseursalon|Friseursalons|парикмахерская`);

WT('charakter', 'Charakter', 'Характер', `
der Charakter|Charaktere|характер
sympathisch||симпатичный, приятный
unsympathisch||неприятный
höflich||вежливый
unhöflich||невежливый
ehrlich||честный
fleißig||трудолюбивый
faul||ленивый
klug||умный
dumm||глупый
intelligent||интеллигентный, умный
mutig||смелый
ängstlich||боязливый
schüchtern||застенчивый
neugierig||любопытный
geduldig||терпеливый
ungeduldig||нетерпеливый
nervös||нервный
streng||строгий
großzügig||щедрый
geizig||жадный
hilfsbereit||готовый помочь
zuverlässig||надёжный
unzuverlässig||ненадёжный
kreativ||креативный
humorvoll||с чувством юмора
ernst||серьёзный
aktiv||активный
sportlich||спортивный
vernünftig||разумный
tolerant||терпимый
selbstbewusst||уверенный в себе
bescheiden||скромный
frech||дерзкий, наглый
böse||злой
lieb||милый, дорогой
stolz||гордый
optimistisch||оптимистичный
pessimistisch||пессимистичный
vorsichtig||осторожный
verrückt||сумасшедший
normal||нормальный
seltsam||странный`);

WT('gefuehle', 'Gefühle', 'Чувства', `
das Gefühl|Gefühle|чувство
die Liebe||любовь
die Freude|Freuden|радость
die Angst|Ängste|страх
die Wut||ярость
die Trauer||печаль, скорбь
das Glück||счастье; удача
das Pech||невезение
die Hoffnung|Hoffnungen|надежда
die Überraschung|Überraschungen|сюрприз
der Spaß||веселье, удовольствие
die Lust||желание (Ich habe Lust — мне хочется)
die Langeweile||скука
die Sorge|Sorgen|забота, беспокойство
das Heimweh||тоска по дому
der Ärger||неприятности, досада
wütend||разъярённый
froh||радостный
fröhlich||весёлый
enttäuscht||разочарованный
überrascht||удивлённый
begeistert||в восторге
aufgeregt||взволнованный
eifersüchtig||ревнивый
neidisch||завистливый
einsam||одинокий
verliebt||влюблённый
dankbar||благодарный
unglücklich||несчастный
gestresst||в стрессе
entspannt||расслабленный
peinlich||неловкий, стыдный
weinen|weint, hat geweint|плакать|Das Baby weint.|Малыш плачет.
lachen|lacht, hat gelacht|смеяться|Wir haben viel gelacht.|Мы много смеялись.
lächeln|lächelt, hat gelächelt|улыбаться|Bitte lächeln!|Улыбнитесь, пожалуйста!
hassen|hasst, hat gehasst|ненавидеть|Ich hasse Montage.|Я ненавижу понедельники.
hoffen|hofft, hat gehofft|надеяться|Ich hoffe, du kommst.|Надеюсь, ты придёшь.
wünschen|wünscht, hat gewünscht|желать|Ich wünsche dir viel Glück!|Желаю тебе удачи!
überraschen|überrascht, hat überrascht|удивлять, делать сюрприз|Wir wollen Oma überraschen.|Мы хотим сделать бабушке сюрприз.
vermissen|vermisst, hat vermisst|скучать по|Ich vermisse meine Familie.|Я скучаю по семье.`);

WT('aussehen', 'Aussehen und Mode', 'Внешность и мода', `
aussehen|sieht aus, hat ausgesehen|выглядеть|Du siehst heute gut aus!|Ты сегодня хорошо выглядишь!
hübsch||симпатичный (внешне)
hässlich||некрасивый
schlank||стройный
kräftig||крепкий, сильный
blond||светловолосый
dunkelhaarig||темноволосый
lockig||кудрявый
glatt||гладкий, прямой
die Glatze|Glatzen|лысина
der Schmuck||украшения
die Kette|Ketten|цепочка
der Ring|Ringe|кольцо
der Ohrring|Ohrringe|серёжка
die Armbanduhr|Armbanduhren|наручные часы
der Gürtel|Gürtel|ремень
die Krawatte|Krawatten|галстук
die Unterwäsche||нижнее бельё
der Schlafanzug|Schlafanzüge|пижама
der Badeanzug|Badeanzüge|купальник
die Strumpfhose|Strumpfhosen|колготки
das Kostüm|Kostüme|костюм (женский; карнавальный)
die Sandale|Sandalen|сандалия
der Turnschuh|Turnschuhe|кроссовок
der Knopf|Knöpfe|пуговица; кнопка
der Reißverschluss|Reißverschlüsse|молния (застёжка)
die Mode|Moden|мода
eng||узкий, тесный
schick||стильный, нарядный
elegant||элегантный
lila||фиолетовый
orange||оранжевый
dunkelblau||тёмно-синий
hellgrün||светло-зелёный
anziehen|zieht an, hat angezogen|надевать|Zieh deine Jacke an!|Надень куртку!
anprobieren|probiert an, hat anprobiert|примерять|Kann ich das anprobieren?|Можно это примерить?
tragen|trägt, hat getragen|носить; нести|Er trägt immer einen Hut.|Он всегда носит шляпу.
passen|passt, hat gepasst|подходить (по размеру)|Die Hose passt mir nicht.|Брюки мне не подходят.`);

WT('beziehung', 'Beziehungen', 'Отношения и семья', `
der Mensch|Menschen|человек
die Person|Personen|человек, лицо
der Erwachsene|Erwachsene|взрослый
der Jugendliche|Jugendliche|подросток
die Freundschaft|Freundschaften|дружба
die Beziehung|Beziehungen|отношения
das Paar|Paare|пара
die Hochzeit|Hochzeiten|свадьба
die Ehe|Ehen|брак
die Scheidung|Scheidungen|развод
heiraten|heiratet, hat geheiratet|жениться, выходить замуж|Sie heiraten im Juni.|Они женятся в июне.
der Bekannte|Bekannte|знакомый
der Fremde|Fremde|незнакомец
der Enkel|Enkel|внук
die Enkelin|Enkelinnen|внучка
der Neffe|Neffen|племянник
die Nichte|Nichten|племянница
der Schwiegervater|Schwiegerväter|свёкор, тесть
die Schwiegermutter|Schwiegermütter|свекровь, тёща
der Schwager|Schwager|шурин, деверь, зять
die Schwägerin|Schwägerinnen|золовка, невестка
der Verwandte|Verwandte|родственник
der Zwilling|Zwillinge|близнец
das Einzelkind|Einzelkinder|единственный ребёнок
der Kuss|Küsse|поцелуй
küssen|küsst, hat geküsst|целовать|Er küsst seine Frau.|Он целует жену.
umarmen|umarmt, hat umarmt|обнимать|Die Mutter umarmt ihr Kind.|Мать обнимает ребёнка.
streiten|streitet, hat gestritten|ссориться|Warum streitet ihr immer?|Почему вы всё время ссоритесь?
der Streit||ссора
die Geburt|Geburten|рождение
geboren||рождённый (Ich bin 1990 geboren)
sterben|stirbt, ist gestorben|умирать|Mein Opa ist letztes Jahr gestorben.|Мой дедушка умер в прошлом году.
der Tod|Tode|смерть
tot||мёртвый
kennenlernen|lernt kennen, hat kennengelernt|знакомиться|Wo habt ihr euch kennengelernt?|Где вы познакомились?
die Erziehung||воспитание`);

WT('feste', 'Feste und Feiern', 'Праздники', `
Weihnachten||Рождество (Frohe Weihnachten!)
der Weihnachtsbaum|Weihnachtsbäume|рождественская ёлка
der Weihnachtsmarkt|Weihnachtsmärkte|рождественский рынок
der Heiligabend||сочельник
Silvester||канун Нового года
Neujahr||Новый год (1 января)
Ostern||Пасха (Frohe Ostern!)
der Osterhase|Osterhasen|пасхальный заяц
der Karneval||карнавал
das Feuerwerk|Feuerwerke|фейерверк
die Feier|Feiern|праздник, торжество
feiern|feiert, hat gefeiert|праздновать|Wir feiern heute meinen Geburtstag.|Сегодня мы празднуем мой день рождения.
gratulieren|gratuliert, hat gratuliert|поздравлять|Ich gratuliere dir zum Geburtstag!|Поздравляю тебя с днём рождения!
der Glückwunsch|Glückwünsche|поздравление
schenken|schenkt, hat geschenkt|дарить|Was schenkst du ihm?|Что ты ему подаришь?
die Geburtstagstorte|Geburtstagstorten|именинный торт
der Luftballon|Luftballons|воздушный шарик
die Tradition|Traditionen|традиция
der Brauch|Bräuche|обычай
anstoßen|stößt an, hat angestoßen|чокаться|Stoßen wir an! Prost!|Давайте чокнемся! Будем!
der Gastgeber|Gastgeber|хозяин (принимающий гостей)
die Dekoration|Dekorationen|украшение, декор
der Adventskalender|Adventskalender|адвент-календарь
der Glühwein|Glühweine|глинтвейн
der Lebkuchen|Lebkuchen|пряник
der Schneemann|Schneemänner|снеговик
verstecken|versteckt, hat versteckt|прятать|Die Eltern verstecken die Ostereier.|Родители прячут пасхальные яйца.
auspacken|packt aus, hat ausgepackt|распаковывать|Die Kinder packen die Geschenke aus.|Дети распаковывают подарки.
der Muttertag|Muttertage|День матери`);
