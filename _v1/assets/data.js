/* StartUppers 2027 — site content (UZ + RU).
   Dates and prices are preliminary: change them here, in CONFIG. */
window.SU = {};
{
const T = (uz, ru) => ({ uz, ru });

SU.CONFIG = {
  kickoff: '2027-01-16',      // Kickoff (offline), Saturday
  start: '2027-01-18',        // first Monday of the stream
  demoDay: '2027-03-13',
  leadEndpoint: '',           // POST URL for applications (e.g. a serverless function that forwards to Telegram). Empty = demo mode.
  prices: { online: 2990000, club: 6990000, founder: 14990000 },
  deposit: 300000
};

SU.PILLARS = [
  { id: 'law', icon: 'law', t: T('Yuridika', 'Юридика'),
    pts: [T('Shakl tanlash: oʻzini oʻzi band qilgan, YaTT, MChJ yoki IT Park', 'Выбор формы: самозанятый, ЯТТ, МЧЖ или IT Park'),
          T('Onlayn roʻyxatdan oʻtish, ERI, hisob raqam va majburiy QR-kod', 'Онлайн-регистрация, ЭЦП, счёт и обязательный QR-код'),
          T('Ommaviy oferta, mijoz va pudratchi bilan shartnomalar', 'Публичная оферта, договоры с клиентом и подрядчиком'),
          T('Tovar belgisi va 2026-yil soliqlari', 'Товарный знак и налоги 2026 года')] },
  { id: 'mkt', icon: 'mkt', t: T('Marketing', 'Маркетинг'),
    pts: [T('Target: Meta Ads, Telegram Ads, test byudjeti va metrikalar', 'Таргет: Meta Ads, Telegram Ads, тестовый бюджет и метрики'),
          T('Kontent: rubrikalar, xuklar, ssenariylar', 'Контент: рубрики, хуки, сценарии'),
          T('Telefonda suratga olish va CapCutʼda montaj', 'Съёмка на телефон и монтаж в CapCut'),
          T('AI-prodakshn, brend, nom va byudjetsiz targʻibot', 'AI-продакшн, бренд, нейминг и продвижение без бюджета')] },
  { id: 'sales', icon: 'sales', t: T('Sotuv', 'Продажи'),
    pts: [T('Talabni tekshirish: 15 ta intervyu', 'Проверка спроса: 15 интервью'),
          T('Ishga tushirish: oldindan buyurtmalar va birinchi toʻlovlar', 'Запуски: предзаказы и первые оплаты'),
          T('Sovuq va iliq sotuv, skriptlar va eʼtirozlar', 'Холодные и тёплые продажи, скрипты и возражения'),
          T('Voronka va CRM: 5 daqiqada javob', 'Воронка и CRM: ответ за 5 минут')] },
  { id: 'fin', icon: 'fin', t: T('Moliya va hisob', 'Финансы и учёт'),
    pts: [T('Unit-iqtisodiyot: chek, marja, mijoz narxi', 'Юнит-экономика: чек, маржа, цена клиента'),
          T('3 ssenariyli 12 oylik moliyaviy model', 'Финмодель на 12 месяцев в 3 сценариях'),
          T('Birinchi kundan daromad va xarajatlar hisobi', 'Учёт доходов и расходов с первого дня'),
          T('Soliq kalendari va hisobotlar', 'Налоговый календарь и отчётность')] },
  { id: 'corp', icon: 'corp', t: T('Korporativ tizim', 'Корпоративная система'),
    pts: [T('Ofis, jihozlar va mebel: nimaga pul sarflash kerak, nimaga — yoʻq', 'Офис, оборудование и мебель: на что тратить, а на что нет'),
          T('Korporativ xarajatlar siyosati: limitlar va kim tasdiqlaydi', 'Политика корпоративных расходов: лимиты и кто утверждает'),
          T('Shaxsiy va biznes pullarini ajratish, oʻzingizga maosh', 'Личные и бизнес-деньги раздельно, зарплата себе'),
          T('Birinchi xodim: lavozim yoʻriqnomasi va shartnoma', 'Первый сотрудник: должностная инструкция и договор')] },
  { id: 'sys', icon: 'sys', t: T('Tizimlashtirish · Claude', 'Систематизация · Claude'),
    pts: [T('Claude — har bir talabaning AI-hammuassisi', 'Claude — AI-сооснователь каждого студента'),
          T('12 boʻlimli «Biznes pasporti» = tayyor biznes-reja', '«Паспорт бизнеса» из 12 разделов = готовый бизнес-план'),
          T('Har modul uchun tayyor prompt va oʻz-oʻzini tekshirish', 'Готовый промпт и самопроверка в каждом модуле'),
          T('Avtojavoblar, yozishmalar tahlili va hisobotlar', 'Автоответы, разбор переписок и отчёты')] }
];

SU.MODULES = [
 { n:0, w:0, p:['sys'], t:T('Start: Claude — sizning AI hammuassisingiz','Старт: Claude — ваш AI-сооснователь'),
   who:T('Baraka jamoasi','Команда Baraka'),
   res:T('Claudeʼda «Mening biznesim» loyihasi sozlangan, pasportning 1-boʻlimi toʻldirilgan, trek va 8 haftalik maqsad tanlangan','Проект «Мой бизнес» в Claude настроен, раздел 1 паспорта заполнен, трек и цель на 8 недель выбраны'),
   ls:[T('Klub qanday ishlaydi: yoʻl, dedlaynlar, ballar, kuratorlar','Как устроен клуб: путь, дедлайны, баллы, кураторы'),
       T('Claude va «Mening biznesim» loyihasi','Claude и проект «Мой бизнес»'),
       T('AIga vazifa qoʻyish: rol, kontekst, format, mezonlar','Как ставить задачу AI: роль, контекст, формат, критерии'),
       T('Kirish diagnostikasi: trek, vaqt, byudjet, maqsad raqamlarda','Входная диагностика: трек, время, бюджет, цель в цифрах'),
       T('Topshiriqlarni topshirish va tahlillarda chiqish','Как сдавать задания и выступать на разборах')],
   ok:T('Maqsad oʻlchanadigan, resurslar halol koʻrsatilgan, xatarlar nomlangan','Цель измерима, ресурсы указаны честно, риски названы') },
 { n:1, w:1, p:['sales'], t:T('Gʻoya, nisha va talabni tekshirish','Идея, ниша и проверка спроса'),
   who:T('Baraka asoschisi va nisha mentorlari','Основатель Baraka и нишевые менторы'),
   res:T('15 ta mijoz bilan intervyu, 5 raqobatchi xaritasi va «davom etamiz / oʻzgartiramiz / yopamiz» qarori','15 интервью с клиентами, карта 5 конкурентов и решение «идём / меняем / закрываем»'),
   ls:[T('Nega bizneslar yopiladi: talabsiz mahsulot','Почему бизнесы закрываются: продукт без спроса'),
       T('Nisha: «hamma uchun»dan «aynan kim uchun»ga','Ниша: от «для всех» к «для кого конкретно»'),
       T('Sotmasdan intervyu — «The Mom Test» kitobi asosida','Интервью без продажи — по книге «Спроси маму»'),
       T('Raqobatchilar: Instagram, Telegram, xaritalar, OLX, Uzum Market','Конкуренты: Instagram, Telegram, карты, OLX, Uzum Market'),
       T('Talabni tez sinash: oldindan buyurtmali storis, soʻrovnoma, sinov sahifasi','Быстрый тест спроса: сторис с предзаказом, опрос, страница-заглушка')],
   ok:T('15+ intervyu, ulardan tanishlar 3 tadan koʻp emas; har bir ogʻriqning iqtibosi bor; qaror maʼlumotlarga tayanadi','15+ интервью, знакомых не больше 3; у каждой боли есть цитата; решение опирается на данные') },
 { n:2, w:2, p:['sales','fin'], t:T('Mahsulot, taklif va narx','Продукт, оффер и цена'),
   who:T('Baraka asoschisi va taklif etilgan asoschi','Основатель Baraka и приглашённый основатель'),
   res:T('MVP tavsifi, bir gapli taklif, marja hisobi bilan narx, 3 ta oldindan buyurtma','Описание MVP, оффер в одном предложении, цена с расчётом маржи, 3 предзаказа'),
   ls:[T('MVP: allaqachon pul toʻlanadigan eng oddiy narsa','MVP: самое простое, за что уже платят'),
       T('Taklif: kim uchun, qanday natija, qancha muddatda, nega sizga ishonish kerak','Оффер: для кого, какой результат, за какой срок, почему вам верить'),
       T('Narx: tannarx, raqobatchilar, mijoz uchun qiymat; uchta paket','Цена: себестоимость, конкуренты, ценность для клиента; три пакета'),
       T('Salfetkadagi unit-iqtisodiyot','Юнит-экономика на салфетке'),
       T('Oldindan buyurtma: mijoz xaridni yozma tasdiqlaydi','Предзаказ: клиент подтверждает покупку письменно')],
   ok:T('Marja taxmin emas, hisoblangan; begona odam taklifni 5 soniyada tushunadi; 3 ta tasdiqlangan oldindan buyurtma bor','Маржа посчитана, а не угадана; человек со стороны понимает оффер за 5 секунд; есть 3 подтверждённых предзаказа') },
 { n:3, w:2, p:['mkt','law'], t:T('Neyming: nom, domen, tovar belgisi','Нейминг: название, домен, товарный знак'),
   who:T('Taklif etilgan asoschi-marketolog','Приглашённый основатель-маркетолог'),
   res:T('Tanlangan nom, band qilingan domen va @-nomlar, tovar belgilari bazasi boʻyicha tekshiruv','Выбранное название, занятые домен и @-имена, проверка по базе товарных знаков'),
   ls:[T('Yaxshi nom: qisqa, oʻzbek, rus va ingliz tilida oson aytiladi','Хорошее название: короткое, звучит на узбекском, русском и английском'),
       T('Claude bilan 50 variant va mezonlar boʻyicha saralash','50 вариантов с Claude и фильтр по критериям'),
       T('Tekshiruv: .uz va .com domenlari, @-nomlar, tovar belgilari bazasi','Проверка: домены .uz и .com, @-имена, база товарных знаков'),
       T('Odamlarda sinov: 3 finalist → 20 kishilik soʻrovnoma','Тест на людях: 3 финалиста → опрос 20 человек'),
       T('Tovar belgisiga qachon ariza berish kerak','Когда подавать заявку на товарный знак')],
   ok:T('Nom 3 tilda tekshirilgan, domen va @-nomlar band qilingan, bazada moslik yoʻq','Название проверено на 3 языках, домен и @-имена закреплены, совпадений в базе нет') },
 { n:4, w:2, p:['mkt'], t:T('Logotip va firma uslubi','Логотип и фирменный стиль'),
   who:T('Dizayn-studiya asoschisi','Основатель дизайн-студии'),
   res:T('SVG va PNG logotip, palitra, 2 ta shrift, bir sahifalik brendbuk va 3 ta shablon','Логотип в SVG и PNG, палитра, 2 шрифта, мини-брендбук и 3 шаблона для соцсетей'),
   ls:[T('Brend — bu xarakter, ovoz, ranglar va shriftlar','Бренд — это характер, голос, цвета и шрифты'),
       T('Claude bilan logotip: gʻoya → SVG → tuzatishlar','Логотип с Claude: идея → SVG → правки'),
       T('Obrazlar uchun neyrotarmoqlar, yakuniy variant — vektorda','Нейросети для образов, финал — в векторе'),
       T('Canva: post, storis va muqova shablonlari','Canva: шаблоны постов, сторис и обложек'),
       T('Bir sahifalik mini-brendbuk','Мини-брендбук на одну страницу')],
   ok:T('Logotip 110 px avatarda oʻqiladi; yorugʻ va qorongʻi fon uchun versiyalar bor; shriftlar oʻ, gʻ va kirillni toʻgʻri yozadi','Логотип читается на аватарке 110 px; есть версии для светлого и тёмного фона; шрифты правильно пишут оʻ, гʻ и кириллицу') },
 { n:5, w:3, p:['law','fin'], t:T('Yuridik rasmiylashtirish','Юридическое оформление'),
   who:T('Baraka Fin Consult va hamkor yurist','Baraka Fin Consult и юрист-партнёр'),
   res:T('Shakl va soliq rejimi tanlangan, ariza berilgan, ERI, hisob raqam, QR-kod va oferta qoralamasi','Форма и налоговый режим, поданная регистрация, ЭЦП, счёт, QR-код и черновик оферты'),
   ls:[T('Oʻzini oʻzi band qilgan, YaTT, MChJ yoki IT Park — tushum va jamoaga qarab','Самозанятый, ЯТТ, МЧЖ или IT Park — по выручке и команде'),
       T('Onlayn roʻyxatdan oʻtish: my.gov.uz, birdarcha','Онлайн-регистрация: my.gov.uz, birdarcha'),
       T('2026-yil soliqlari: aylanmadan 1% va 4%, 12 000 BHM chegarasi','Налоги 2026: 1% и 4% с оборота, порог 12 000 БРВ'),
       T('Mijoz pullari: hisob raqam, kassa va majburiy QR-kod','Деньги клиентов: счёт, касса и обязательный QR-код'),
       T('Hujjatlar: oferta, shartnomalar, maxfiylik siyosati','Документы: оферта, договоры, политика конфиденциальности')],
   ok:T('Shakl tushum raqamlari bilan asoslangan; ariza berilgan; ofertani yurist-kurator tekshirgan','Выбор формы обоснован цифрами выручки; регистрация подана; оферту проверил юрист-куратор') },
 { n:6, w:3, p:['fin'], t:T('Moliyaviy model va unit-iqtisodiyot','Финмодель и юнит-экономика'),
   who:T('Dildora Alixonova — buxgalteriyada 18 yillik tajriba','Dildora Alixonova — 18 лет практики в бухгалтерии'),
   res:T('3 ssenariyli 12 oylik moliyaviy model, ishga tushirish byudjeti, zararsizlik nuqtasi','Финмодель на 12 месяцев в 3 сценариях, бюджет запуска, точка безубыточности'),
   ls:[T('Uchta hisobot oddiy tilda','Три отчёта простыми словами'),
       T('Unit-iqtisodiyot: chek, marja, mijozni jalb qilish narxi, takroriy xaridlar','Юнит-экономика: чек, маржа, цена привлечения, повторные покупки'),
       T('Ishga tushirish byudjeti: doimiy va oʻzgaruvchan xarajatlar','Бюджет запуска: постоянные и переменные расходы'),
       T('Claude bilan Google Sheetsʼda moliyaviy model','Финмодель в Google Таблицах с Claude'),
       T('Zararsizlik nuqtasi va xavfsizlik zaxirasi','Точка безубыточности и запас прочности')],
   ok:T('Soliqlar tanlangan rejim boʻyicha hisobga olingan; 3 ssenariy bor; pul minusga ketmaydi','Налоги учтены по режиму; есть 3 сценария; деньги не уходят в минус') },
 { n:7, w:3, p:['sales'], t:T('Birinchi sotuvlar va muzokaralar','Первые продажи и переговоры'),
   who:T('Taklif etilgan asoschi-sotuvchi','Приглашённый основатель-продажник'),
   res:T('Sotuv skripti, 10 ta eʼtirozga javob, 20 ta taklif va birinchi toʻlovlar','Скрипт продаж, ответы на 10 возражений, 20 предложений и первые оплаты'),
   ls:[T('Reklama emas, suhbat sotadi','Продаёт разговор, а не реклама'),
       T('Skript: aloqa, savollar, foyda, narx, yopish','Скрипт: контакт, вопросы, выгода, цена, закрытие'),
       T('Eʼtirozlar: «qimmat», «oʻylab koʻraman», «oilam bilan maslahatlashaman»','Возражения: «дорого», «подумаю», «посоветуюсь с семьёй»'),
       T('Trenajyor: Claude qiyin mijoz rolini oʻynaydi','Тренажёр: Claude играет сложного клиента'),
       T('Telegram va Instagram Directʼda sotuv','Продажи в Telegram и Instagram Direct')],
   ok:T('20 ta taklif qilingan va rad javoblari halol tahlil qilingan','Сделано 20 предложений и есть честный разбор отказов') },
 { n:8, w:4, p:['mkt'], t:T('Ijtimoiy tarmoqlar: akkauntlarni qadoqlash','Соцсети: упаковка аккаунтов'),
   who:T('SMM-agentlik asoschisi','Основатель SMM-агентства'),
   res:T('Qadoqlangan Instagram va Telegram-kanal, 9 ta birinchi post, xaritadagi kartochka','Упакованные Instagram и Telegram-канал, 9 первых публикаций, карточка на картах'),
   ls:[T('Mijozingiz qayerda: 2 ta asosiy kanal','Где ваш клиент: 2 главных канала'),
       T('Profil shapkasi: ism, tavsif, havola, aktual storislar','Шапка профиля: имя, описание, ссылка, хайлайтсы'),
       T('Telegram-kanal va arizalar uchun bot','Telegram-канал и бот для заявок'),
       T('Birinchi 9 ta post','Первые 9 публикаций'),
       T('Xaritalar: Yandex, Google Maps, 2GIS','Карты: Яндекс, Google Maps, 2GIS')],
   ok:T('5 soniyada nima, kimga va qanday sotilishi tushunarli; ariza tugmasi bor; 9 post firma uslubida','За 5 секунд понятно, что продаётся, кому и как купить; есть кнопка заявки; 9 публикаций в стиле бренда') },
 { n:9, w:4, p:['sys','mkt'], t:T('Sayt, Telegram-bot va toʻlov qabul qilish','Сайт, Telegram-бот и приём оплат'),
   who:T('IT-hamkor va Baraka jamoasi','IT-партнёр и команда Baraka'),
   res:T('Oʻz domeningizda ariza formasi va toʻlovli lending','Лендинг на своём домене с формой заявки и оплатой'),
   ls:[T('Nishangizga nima kerak: lending, vizitka, bot yoki marketpleys','Что нужно нише: лендинг, визитка, бот или маркетплейс'),
       T('Claude bilan lending: tuzilma, matnlar, kod','Лендинг с Claude: структура, тексты, код'),
       T('Joylash: .uz domeni va bepul hosting','Публикация: домен .uz и бесплатный хостинг'),
       T('Toʻlov: Click, Payme, Uzum, QR — dasturchisiz','Оплата: Click, Payme, Uzum, QR — без программиста'),
       T('Arizalar Telegramga va analitika','Заявки в Telegram и аналитика')],
   ok:T('Sayt telefonda tez ochiladi; ariza Telegramga keladi; oferta va ishlaydigan toʻlov bor','Сайт быстро открывается с телефона; заявка доходит в Telegram; есть оферта и рабочая оплата') },
 { n:10, w:5, p:['mkt'], t:T('Kontent-strategiya va ssenariylar','Контент-стратегия и сценарии'),
   who:T('Prodakshn-studiya asoschisi','Основатель продакшн-студии'),
   res:T('30 kunlik kontent-reja, 5 ta rubrika, 10 ta qisqa video ssenariysi','Контент-план на 30 дней, 5 рубрик, 10 сценариев коротких видео'),
   ls:[T('Kontent: eʼtibor → ishonch → ariza','Контент: внимание → доверие → заявка'),
       T('Rubrikalar: ekspertlik, sahna ortida, keyslar, mahsulot, asoschi shaxsi','Рубрики: экспертность, закулисье, кейсы, продукт, личность основателя'),
       T('3 soniyalik xuk: 20 ta formula','Хук за 3 секунды: 20 формул'),
       T('Ssenariy: xuk → muammo → yechim → isbot → chaqiriq','Сценарий: хук → проблема → решение → доказательство → призыв'),
       T('Trendlar: koʻchirmasdan moslashtirish','Тренды: адаптировать, а не копировать')],
   ok:T('Har ssenariyda xuk va chaqiriq bor; rubrikalar intervyudagi ogʻriqlar bilan bogʻlangan','У каждого сценария есть хук и призыв; рубрики связаны с болями из интервью') },
 { n:11, w:5, p:['mkt'], t:T('Telefonda suratga olish','Съёмка на телефон'),
   who:T('Prodakshn-studiya operatori','Оператор продакшн-студии'),
   res:T('M10 ssenariylari boʻyicha suratga olingan material','Отснятый материал по сценариям М10'),
   ls:[T('Telefon — kamera: 9:16, kadr chastotasi, toza linza','Телефон как камера: 9:16, частота кадров, чистая линза'),
       T('Yorugʻlik: deraza, halqali lampa, uch manba sxemasi','Свет: окно, кольцевая лампа, схема из трёх источников'),
       T('Ovoz: petlichka, jim xona, dubldan oldin tekshiruv','Звук: петличка, тихая комната, проверка перед дублем'),
       T('Kadr: yirik, oʻrta va detallar','Кадр: крупный, средний и детали'),
       T('Kameraga gapirish: suflyor, qisqa jumlalar, uchta dubl','Как говорить в камеру: суфлёр, короткие фразы, три дубля')],
   ok:T('Ovoz toza, yuz yoritilgan, kadr vertikal, qoʻshimcha kadrlar bor','Звук чистый, лицо освещено, кадр вертикальный, есть доп. кадры') },
 { n:12, w:5, p:['mkt'], t:T('Montaj','Монтаж'),
   who:T('Prodakshn-studiya montajchisi','Монтажёр продакшн-студии'),
   res:T('Subtitrli, montaj qilingan va joylangan roliklar','Смонтированные и опубликованные ролики с субтитрами'),
   ls:[T('CapCut: kesish, temp, oʻtishlar','CapCut: нарезка, темп, переходы'),
       T('Brend ranglaridagi subtitrlar','Субтитры в цветах бренда'),
       T('Musiqa: litsenziyalar va ovoz balansi','Музыка: лицензии и баланс голоса'),
       T('Lentani toʻxtatadigan muqova va birinchi kadrlar','Обложки и первые кадры, которые останавливают ленту'),
       T('Joylash va 48 soatdan keyin statistika tahlili','Публикация и разбор статистики через 48 часов')],
   ok:T('Subtitrlar xatosiz; xuk birinchi 3 soniyada; har rolikda chaqiriq bor','Субтитры без ошибок; хук в первые 3 секунды; призыв в каждом ролике') },
 { n:13, w:5, p:['mkt','sys'], t:T('AI-prodakshn: vizual, video va ovoz','AI-продакшн: визуал, видео и озвучка'),
   who:T('Baraka jamoasi — oʻz AI-prodakshn tajribasi','Команда Baraka — на опыте своего AI-продакшна'),
   res:T('Kamerasiz 3 ta rolik yoki karusel va brend tasvirlari toʻplami','3 ролика или карусели без камеры и набор фирменных изображений'),
   ls:[T('AI qachon suratga olish oʻrnini bosadi','Когда AI вместо съёмки'),
       T('Tasvirlar: Gemini va boshqa generatorlar','Изображения: Gemini и другие генераторы'),
       T('Video: Google Flow (Veo)da kadrlarni jonlantirish','Видео: оживление кадров в Google Flow (Veo)'),
       T('Mualliflik huquqini buzmasdan ovoz va musiqa','Голос и музыка без нарушения авторских прав'),
       T('Halollik: AI-kontentni haqiqiy sharh sifatida bermaymiz','Честность: AI-контент не выдаём за настоящие отзывы')],
   ok:T('Brend uslubi saqlangan; buzilgan yuz va qoʻllar yoʻq; soxta sharhlar yoʻq','Стиль бренда сохранён; нет искажённых лиц и рук; нет поддельных отзывов') },
 { n:14, w:6, p:['mkt'], t:T('Byudjetsiz targʻibot','Продвижение без бюджета'),
   who:T('Marketing agentligi asoschisi','Основатель маркетингового агентства'),
   res:T('30 kunlik reja, 10 ta hamkorlik taklifi, bepul kanallardan birinchi arizalar','План на 30 дней, 10 предложений о коллаборации, первые заявки из бесплатных каналов'),
   ls:[T('Ogʻzaki reklama, sharhlar va referal dastur','Сарафан, отзывы и реферальная программа'),
       T('Blogerlar va qoʻshni bizneslar bilan kollaboratsiya va barter','Коллаборации и бартер с блогерами и соседними бизнесами'),
       T('Telegram: spamsiz oʻzaro PR','Telegram: взаимный пиар без спама'),
       T('Xaritalar, marketpleyslar va eʼlonlar','Карты, маркетплейсы и доски объявлений'),
       T('PR: OAV va podkastlar uchun asoschi hikoyasi','PR: история основателя для СМИ и подкастов')],
   ok:T('10 ta taklif yuborilgan; har kanalda metrika bor; kamida 1 ta kollaboratsiya kelishilgan','10 предложений отправлено; у каждого канала есть метрика; хотя бы 1 коллаборация договорена') },
 { n:15, w:6, p:['mkt'], t:T('Targetli reklama','Таргетированная реклама'),
   who:T('Taklif etilgan targetolog — agentlik asoschisi','Приглашённый таргетолог — основатель агентства'),
   res:T('Test byudjetli kampaniya va hisobot: koʻrishlar, kliklar, ariza narxi','Запущенная кампания с тестовым бюджетом и отчёт: показы, клики, цена заявки'),
   ls:[T('Trafikni qayerdan olish: Meta Ads, Telegram Ads, Google, Yandex','Где покупать трафик: Meta Ads, Telegram Ads, Google, Яндекс'),
       T('Meta reklama kabineti: biznes-akkaunt, maqsad, toʻlov','Рекламный кабинет Meta: бизнес-аккаунт, цель, оплата'),
       T('3 auditoriya × 3 kreativ','3 аудитории × 3 креатива'),
       T('Test byudjeti va toʻxtatish qoidalari','Тестовый бюджет и правила остановки'),
       T('Metrikalar: CPM, CTR, CPC, ariza narxi, oʻzini oqlash','Метрики: CPM, CTR, CPC, цена заявки, окупаемость')],
   ok:T('Ariza narxi ishga tushirishdan oldin hisoblangan; test 3 kundan kam emas; har kreativ boʻyicha qaror bor','Цена заявки посчитана до запуска; тест идёт 3+ дня; по каждому креативу есть решение') },
 { n:16, w:7, p:['sales','sys'], t:T('Sotuv voronkasi, CRM va avtomatlashtirish','Воронка продаж, CRM и автоматизация'),
   who:T('Asoschi-sotuvchi va IT-hamkor','Основатель-продажник и IT-партнёр'),
   res:T('CRMdagi voronka, avtojavoblar, oylik sotuv rejasi va haftalik hisobot','Воронка в CRM, автоответы, план продаж на месяц и отчёт недели'),
   ls:[T('Voronka: ariza → aloqa → konsultatsiya → toʻlov → takroriy xarid','Воронка: заявка → контакт → консультация → оплата → повтор'),
       T('CRM: Google Sheetsʼdan amoCRM yoki Bitrix24 gacha','CRM: от Google Таблицы до amoCRM или Bitrix24'),
       T('Javob tezligi: 5 daqiqa standarti','Скорость ответа: стандарт 5 минут'),
       T('Takroriy sotuvlar va sodiqlik dasturi','Повторные продажи и программа лояльности'),
       T('Claude bilan avtomatlashtirish: javoblar, yozishmalar tahlili, hisobotlar','Автоматизация с Claude: ответы, разбор переписок, отчёты')],
   ok:T('Haftaning barcha arizalari CRMda; har birining statusi va keyingi qadami bor; konversiyalar hisoblangan','Все заявки недели в CRM; у каждой есть статус и следующий шаг; конверсии посчитаны') },
 { n:17, w:7, p:['fin','corp','law'], t:T('Hisob, soliqlar va korporativ xarajatlar','Учёт, налоги и корпоративные расходы'),
   who:T('Dildora Alixonova va Baraka Fin Consult','Dildora Alixonova и Baraka Fin Consult'),
   res:T('Oylik daromad-xarajat hisobi, toʻlanadigan soliq, xarajatlar siyosati; shaxsiy va biznes pullari ajratilgan','Учёт за месяц, налог к уплате, политика расходов; личные и бизнес-деньги разделены'),
   ls:[T('Shaxsiy va biznes pullari: alohida hisob va oʻzingizga maosh','Личные и бизнес-деньги: отдельный счёт и зарплата себе'),
       T('Birinchi kundan hisob; Didox va Faktura.uzʼda hisob-fakturalar','Учёт с первого дня; счета-фактуры в Didox и Faktura.uz'),
       T('Korporativ xarajatlar: toifalar, limitlar, kim tasdiqlaydi','Корпоративные расходы: категории, лимиты, кто утверждает'),
       T('Soliq kalendari va my.soliq.uzʼda hisobot','Налоговый календарь и отчётность в my.soliq.uz'),
       T('Buxgalter yoki autsorsing qachon kerak','Когда нужен бухгалтер или аутсорсинг')],
   ok:T('Oyning barcha operatsiyalari hisobga olingan; soliqni buxgalter-kurator tekshirgan; shaxsiy pullar ajratilgan','Все операции месяца учтены; налог проверил бухгалтер-куратор; личные деньги отделены') },
 { n:18, w:8, p:['corp','sales'], t:T('Pitch, jamoa va oʻsish rejasi — Demo Day','Питч, команда и план роста — Demo Day'),
   who:T('Baraka asoschilari, taklif etilgan asoschilar va investorlar','Основатели Baraka, приглашённые основатели и инвесторы'),
   res:T('3 daqiqalik pitch, 10 slaydli taqdimot, 90 kunlik reja va Demo Dayʼda chiqish','Питч на 3 минуты, презентация на 10 слайдов, план на 90 дней и выступление на Demo Day'),
   ls:[T('Pitch tuzilmasi: muammo, yechim, bozor, raqamlar, jamoa, soʻrov','Структура питча: проблема, решение, рынок, цифры, команда, запрос'),
       T('Claude bilan 10 slaydli taqdimot','Презентация на 10 слайдов с Claude'),
       T('Jamoa va delegatsiya: birinchi xodim yoki pudratchi','Команда и делегирование: первый наём или подрядчик'),
       T('90 kunlik reja: maqsadlar, metrikalar, byudjet, xatarlar','План на 90 дней: цели, метрики, бюджет, риски'),
       T('Investitsiya va grantlar: IT Park dasturlari va akseleratorlar','Инвестиции и гранты: программы IT Park и акселераторы')],
   ok:T('Pitch 3 daqiqaga sigʻadi; raqamlar CRM va hisob bilan mos; zalga aniq soʻrov bor','Питч укладывается в 3 минуты; цифры совпадают с CRM и учётом; есть конкретный запрос к залу') }
];

SU.WEEKS = [
 { t:T('Start','Старт'), res:T('Claudeʼda loyiha va biznes pasportining 1-boʻlimi','Проект в Claude и раздел 1 паспорта бизнеса'), ev:T('Shanba · Kickoff: tanishuv, 60 soniyalik pitch, nisha guruhlari','Суббота · Kickoff: знакомство, питч идеи за 60 секунд, нишевые группы') },
 { t:T('Talab','Спрос'), res:T('15 ta intervyu, raqobatchilar xaritasi va qaror','15 интервью, карта конкурентов и решение') },
 { t:T('Mahsulot va brend','Продукт и бренд'), res:T('Taklif, narx, nom, domen va logotip','Оффер, цена, название, домен и логотип') },
 { t:T('Qonun, pul, sotuv','Закон, деньги, продажи'), res:T('Roʻyxatdan oʻtish, moliyaviy model va birinchi toʻlovlar','Регистрация, финмодель и первые оплаты'), ev:T('Biznes-nonushta «Yuridika va pul» — Baraka Fin Consult bilan','Бизнес-завтрак «Юридика и деньги» с Baraka Fin Consult') },
 { t:T('Onlayn','Онлайн'), res:T('Qadoqlangan ijtimoiy tarmoqlar va toʻlovli sayt','Упакованные соцсети и сайт с оплатой') },
 { t:T('Kontent','Контент'), res:T('10 ta joylangan rolik va 30 kunlik reja','10 опубликованных роликов и план на 30 дней'), ev:T('Shanba · Kontent-kun: yorugʻlik va ovoz bilan suratga olish','Суббота · Контент-день: съёмка со светом и звуком') },
 { t:T('Trafik','Трафик'), res:T('Bepul kanallar va reklamadan birinchi arizalar','Первые заявки из бесплатных каналов и рекламы'), ev:T('StartUppers Night: asoschilar bilan kecha va talabalar mahsulotlari yarmarkasi (6 yoki 7-hafta)','StartUppers Night: вечер с основателями и ярмарка продуктов студентов (неделя 6 или 7)') },
 { t:T('Tizim','Система'), res:T('CRMdagi voronka, hisob va soliq kalendari','Воронка в CRM, учёт и налоговый календарь') },
 { t:T('Demo Day','Demo Day'), res:T('3 daqiqalik pitch va 8 hafta natijalari bilan chiqish','Питч на 3 минуты с цифрами за 8 недель'), ev:T('Shanba · Demo Day va bitiruv: asoschilar, investorlar va hamkorlar oldida pitch','Суббота · Demo Day и выпускной: питчи перед основателями, инвесторами и партнёрами') }
];

SU.TRACKS = {
  A: { who:T('Gʻoya yoki xohish bor, koʻnikma va tajriba hali yoʻq','Есть идея или желание, нет навыков и опыта'),
       risk:T('Hech kimga kerak boʻlmagan mahsulot yaratish. Shuning uchun avval 15 ta intervyu, keyin pul.','Сделать продукт, который никому не нужен. Поэтому сначала 15 интервью, потом деньги.'),
       focus:[1,2,7] },
  B: { who:T('Usta yoki mutaxassis: qoʻlingizdan ish keladi, lekin tizim yoʻq','Мастер или специалист: руки есть, системы нет'),
       risk:T('Oʻzini arzon sotish va tizimsiz qoʻlda ishlash. Narx, brend va CRM — sizning asosiy modullaringiz.','Продавать себя дёшево и работать руками без системы. Цена, бренд и CRM — твои главные модули.'),
       focus:[2,4,16,18] }
};

SU.RESULTS = [
 [T('Tasdiqlangan gʻoya: 15 intervyu va raqobatchilar xaritasi','Проверенная идея: 15 интервью и карта конкурентов'),1],
 [T('Taklif, narx va unit-iqtisodiyot','Оффер, цена и юнит-экономика'),2],
 [T('Brend: nom, domen, logotip, mini-brendbuk','Бренд: название, домен, логотип, мини-брендбук'),4],
 [T('Roʻyxatdan oʻtgan biznes: shakl, rejim, hisob, oferta','Зарегистрированный бизнес: форма, режим, счёт, оферта'),5],
 [T('12 oylik moliyaviy model va ishga tushirish byudjeti','Финмодель на 12 месяцев и бюджет запуска'),6],
 [T('Qadoqlangan Instagram, Telegram va xaritadagi nuqta','Упакованные Instagram, Telegram и точка на картах'),8],
 [T('Arizalar va toʻlov qabul qiladigan sayt','Сайт с заявками и оплатой'),9],
 [T('10+ joylangan rolik va 30 kunlik kontent-reja','10+ роликов и контент-план на 30 дней'),12],
 [T('Metrikalar hisoboti bilan reklama kampaniyasi','Рекламная кампания с отчётом по метрикам'),15],
 [T('Voronka, CRM, skriptlar va toʻlovchi mijozlar','Воронка, CRM, скрипты и платящие клиенты'),16],
 [T('Daromad-xarajat hisobi va soliq kalendari','Учёт доходов и расходов, налоговый календарь'),17],
 [T('Pitch va 90 kunlik reja','Питч и план на 90 дней'),18]
];

SU.DAYS = [
 { d:T('Du','Пн'), time:'09:00', t:T('Hafta modullari ochiladi','Открываются модули недели'), f:'Exode', hot:0 },
 { d:T('Se','Вт'), time:'20:00', t:T('Haftaning master-klassi','Мастер-класс недели'), p:T('Spiker ishni jonli koʻrsatadi va savollarga javob beradi — 90 daqiqa. Yozuv Exodeʼda qoladi.','Спикер показывает работу вживую и отвечает на вопросы — 90 минут. Запись остаётся в Exode.'), f:T('Zoom, butun oqim','Zoom, весь поток'), hot:1 },
 { d:T('Ch','Ср'), time:'', t:T('Dalada ish','Полевая работа'), p:T('Intervyu, roʻyxatdan oʻtish, suratga olish, qoʻngʻiroqlar. Guruh chatida check-in: «qildim / qilyapman / xalaqit beryapti».','Интервью, регистрация, съёмка, звонки. Чек-ин в чате группы: «сделал / делаю / мешает».'), f:T('Telegram-chat','Telegram-чат'), hot:0 },
 { d:T('Pa','Чт'), time:'', t:T('Dalada ish','Полевая работа'), p:T('Claude qoralamalarni tayyorlaydi — siz odamlar bilan ishlaysiz.','Claude готовит черновики — ты работаешь с людьми.'), f:T('Telegram-chat','Telegram-чат'), hot:0 },
 { d:T('Ju','Пт'), time:'23:59', t:T('Dedlayn','Дедлайн сдачи'), p:T('Fayl yoki havola + 3 qator: nima qilindi, nima chiqmadi, qayerda yordam kerak.','Файл или ссылка + 3 строки: что сделано, что не вышло, где нужна помощь.'), f:'Exode', hot:1 },
 { d:T('Sh','Сб'), time:'10:00', t:T('Nisha guruhida tahlil','Разбор в нишевой группе'), p:T('Har bir talaba natijasini koʻrsatadi: 5 daqiqa talabaga, guruhga 60–75 daqiqa. Faqat eng yaxshilari emas — har bir ish.','Каждый показывает результат: 5 минут на студента, 60–75 минут на группу. Разбирается каждая работа, а не только лучшие.'), f:T('Zoom, har nishaga alohida xona','Zoom, отдельная комната на нишу'), hot:1 },
 { d:T('Ya','Вс'), time:'20:00', t:T('Statuslar','Статусы'), p:T('«Qabul qilindi» yoki aniq tuzatishlar bilan «qayta ishlashga».','«Принято» или «на доработку» с конкретными правками.'), f:T('Exode, kurator bilan chat','Exode, чат с куратором'), hot:0 }
];
SU.DAYS[0].p = T('Video, Claude uchun prompt va topshiriq — hammasi bir joyda.','Видео, промпт для Claude и задание — всё в одном месте.');

SU.POINTS = [
 [T('Birinchi urinishda, oʻz vaqtida qabul','Принято с первого раза в срок'),10,0],
 [T('Qayta ishlashdan keyin','После доработки'),7,0],
 [T('48 soatgacha kechikish','Опоздание до 48 часов'),4,0],
 [T('Mijozdan birinchi toʻlov','Первая оплата клиента'),10,1],
 [T('Boshqa talabalarga yordam','Помощь другим студентам'),3,1],
 [T('Oflayn uchrashuv','Офлайн-встреча'),3,1]
];

SU.EVENTS = [
 [T('0-hafta','Нед. 0'),T('Kickoff','Kickoff'),T('Tanishuv, 60 soniyalik gʻoya pitchi, nisha guruhlari. Oxirigacha yetish haqida ochiq vaʼda.','Знакомство, питч идеи за 60 секунд, нишевые группы. Публичное обещание дойти до конца.')],
 [T('3-hafta','Нед. 3'),T('Biznes-nonushta «Yuridika va pul»','Бизнес-завтрак «Юридика и деньги»'),T('Baraka Fin Consult roʻyxatdan oʻtish va soliqlar haqida savollarga javob beradi.','Baraka Fin Consult отвечает про регистрацию и налоги — снимаем страх.')],
 [T('5-hafta','Нед. 5'),T('Kontent-kun','Контент-день'),T('Joyida yorugʻlik va ovoz bilan roliklar va reklama kreativlarini suratga olish.','Съёмка роликов и рекламных креативов со светом и звуком на месте.')],
 [T('6–7-hafta','Нед. 6–7'),T('StartUppers Night','StartUppers Night'),T('Hamkor-asoschilar bilan biznes-kecha va talabalar mahsulotlari yarmarkasi.','Бизнес-вечер с основателями-партнёрами и ярмарка продуктов студентов.')],
 [T('8-hafta','Нед. 8'),T('Demo Day va bitiruv','Demo Day и выпускной'),T('Asoschilar, investorlar va hamkorlar oldida pitch, mukofotlar.','Питчи перед основателями, инвесторами и партнёрами, награды.')]
];

SU.FOREVER = [
 [T('Yopiq Telegram-chat','Закрытый Telegram-чат'),T('Nishalar boʻyicha mavzular va «yetkazib beruvchi kerak», «mijoz bor» kanali','Темы по нишам и канал «ищу поставщика», «есть клиент»')],
 [T('«Biznes klinikasi»','«Клиника бизнеса»'),T('Har oy Zoomʼda asoschilar 3 ta bitiruvchi biznesini tahlil qiladi','Каждый месяц в Zoom основатели разбирают 3 бизнеса выпускников')],
 [T('Mitaplar va kechalar','Митапы и вечеринки'),T('Har oy oflayn mitap, har chorakda biznes-kecha','Ежемесячный офлайн-митап, бизнес-вечеринка раз в квартал')],
 [T('Muddatsiz yangilanishlar','Обновления без срока'),T('Exodeʼdagi yangi modullar va promptlarga kirish','Доступ к обновлениям модулей и новым промптам в Exode')],
 [T('Hamkorlar imtiyozlari','Привилегии партнёров'),T('Baraka Fin Consult, kovorkinglar, agentliklar','Baraka Fin Consult, коворкинги, агентства')],
 [T('Klub bizneslari katalogi','Каталог бизнесов клуба'),T('Bitiruvchilar bir-biridan xarid qiladi va tavsiya beradi','Выпускники покупают друг у друга и рекомендуют')],
 [T('Talabadan kuratorga','Из студента в куратора'),T('Eng yaxshi bitiruvchilar keyingi oqimlarda guruh olib boradi','Лучшие выпускники ведут группы следующих потоков')],
 [T('Yillik Demo Day','Ежегодный Demo Day'),T('Kengayishga tayyorlar uchun investorlar bilan','С инвесторами — для тех, кто готов масштабироваться')]
];

SU.PLANS = [
 { id:'online', t:T('Onlayn','Онлайн'), inc:[T('Barcha 19 modul va promptlar','Все 19 модулей и промпты'),T('Zoomʼda master-klasslar','Мастер-классы в Zoom'),T('Umumiy chat','Общий чат'),T('Bitiruvdan keyin klub','Клуб после выпуска')] },
 { id:'club', t:T('Klub','Клуб'), mid:1, inc:[T('«Onlayn»dagi hammasi','Всё из «Онлайн»'),T('Har bir topshiriqni kurator tekshiradi','Проверка всех заданий куратором'),T('Nisha guruhi va shanbalik tahlillar','Нишевая группа и субботние разборы'),T('5 ta oflayn uchrashuv','5 офлайн-встреч'),T('Demo Day','Demo Day')] },
 { id:'founder', t:T('Asoschi','Основатель'), lim:T('Atigi 15 oʻrin','Всего 15 мест'), inc:[T('«Klub»dagi hammasi','Всё из «Клуба»'),T('Baraka asoschilari bilan 4 ta shaxsiy sessiya','4 личные сессии с основателями Baraka'),T('«Kalit topshirish» roʻyxatdan oʻtish va Baraka Fin Consultʼdan 3 oy buxgalteriya','Регистрация «под ключ» и 3 месяца бухгалтерии от Baraka Fin Consult'),T('Reklama auditi','Аудит рекламы'),T('Demo Dayʼda birinchi slot','Первый слот на Demo Day')] }
];

SU.FAQ = [
 [T('Tajribam yoʻq. Menga mosmi?','У меня нет опыта. Мне подойдёт?'),T('Ha — buning uchun «Noldan» treki bor. Modullar umumiy, lekin topshiriq va misollar sizning darajangizga moslashadi. Asosiy xavf — hech kimga kerak boʻlmagan narsa qilish, shuning uchun 1-hafta toʻliq talabni tekshirishga ajratilgan.','Да — для этого есть трек «С нуля». Модули общие, но задания и примеры под твой уровень. Главный риск — сделать то, что никому не нужно, поэтому вся первая неделя — проверка спроса.')],
 [T('Haftasiga qancha vaqt kerak?','Сколько времени нужно в неделю?'),T('8–10 soat. Shundan 2–3 soati — video va Claude, qolgani — dalada ish: intervyu, roʻyxatdan oʻtish, suratga olish, sotuv.','8–10 часов. Из них 2–3 часа — видео и Claude, остальное — полевая работа: интервью, регистрация, съёмка, продажи.')],
 [T('Claude pullikmi? Qanday ishlataman?','Claude платный? Как им пользоваться?'),T('M0da hammasini sozlaymiz. Bepul tarifda loyihalar limiti yetmasa, biznes pasportini har yangi chat boshiga qoʻyasiz — ish toʻxtamaydi.','Всё настроим в М0. Если в бесплатном плане не хватает лимитов на проекты, паспорт бизнеса вставляется в начало каждого нового чата — работа не останавливается.')],
 [T('Darslar qaysi tilda?','На каком языке уроки?'),T('Materiallar oʻzbek tilida. Claude esa siz yozgan tilda javob beradi — oʻzbekcha yoki ruscha.','Материалы — на узбекском. А Claude отвечает на том языке, на котором пишешь ты — узбекском или русском.')],
 [T('Biznesni roʻyxatdan oʻtkazish shartmi?','Регистрировать бизнес обязательно?'),T('3-haftada shakl tanlaysiz va ariza berasiz. Agar gʻoyani oʻzgartirsangiz — sanasi bilan reja tuzasiz. Mijozlardan pulni roʻyxatdan oʻtgandan keyin olamiz.','На неделе 3 выбираешь форму и подаёшь регистрацию. Если меняешь идею — делаешь план с датой. Деньги с клиентов берём после регистрации.')],
 [T('Sertifikat beriladimi?','Будет сертификат?'),T('Ha — 8 haftadan 6 tasi qabul qilinsa va Demo Dayʼda chiqsangiz.','Да — за 6 из 8 принятых недель и выступление на Demo Day.')],
 [T('Kurs tugagach nima boʻladi?','Что после курса?'),T('Klubda abadiy qolasiz: yopiq chat, har oylik «Biznes klinikasi», mitaplar, yangi modullar va hamkorlar imtiyozlari.','Остаёшься в клубе навсегда: закрытый чат, ежемесячная «Клиника бизнеса», митапы, новые модули и привилегии партнёров.')]
];

SU.LEGAL_Q = [
 { id:'it', q:T('Mahsulotingiz — IT (dastur, ilova, IT-xizmat)?','Твой продукт — IT (софт, приложение, IT-услуги)?'), o:[['no',T('Yoʻq','Нет')],['yes',T('Ha','Да')]] },
 { id:'team', q:T('Yollanma xodimlar boʻladimi?','Будут наёмные сотрудники?'), o:[['0',T('Yoʻq, yolgʻiz ishlayman','Нет, работаю один')],['5',T('5 tagacha','До 5')],['many',T('5 dan koʻp','Больше 5')]] },
 { id:'partners', q:T('Sheriklar, investorlar yoki korporativ mijozlar bormi?','Есть партнёры, инвесторы или корпоративные клиенты?'), o:[['no',T('Yoʻq','Нет')],['yes',T('Ha','Да')]] }
];

SU.FORMS = [
 { id:'self', t:T('Oʻzini oʻzi band qilgan','Самозанятый'), tax:T('Aylanmadan 1%','1% с оборота'), d:T('Bir kishining xizmatlari va hunari. Yollanma xodimlarsiz; Soliq ilovasida roʻyxatdan oʻtish.','Услуги и ремесло одного человека. Без наёмных работников; регистрация в приложении Soliq.') },
 { id:'ytt', t:T('YaTT','ЯТТ (ИП)'), tax:T('Aylanmadan 1%','1% с оборота'), d:T('Asoschining kichik biznesi. 5 tagacha xodim; roʻyxatdan oʻtish 30 daqiqagacha.','Малый бизнес основателя. До 5 работников; регистрация до 30 минут.') },
 { id:'mchj', t:T('MChJ','МЧЖ (ООО)'), tax:T('Aylanmadan 4%','4% с оборота'), d:T('Sheriklar, investorlar, korporativ mijozlar. Hisob murakkabroq; chegaradan yuqori — QQS 12% va foyda soligʻi 15%.','Партнёры, инвесторы, корпоративные клиенты. Учёт сложнее; выше порога — НДС 12% и налог на прибыль 15%.') },
 { id:'it', t:T('IT Park rezidenti','Резидент IT Park'), tax:T('0% korporativ soliq','0% корпоративного налога'), d:T('IT-mahsulot va IT-xizmatlar. 2026-yil 1-apreldan ajratmalar tushum va eksportga bogʻliq.','IT-продукты и IT-услуги. С 1 апреля 2026 отчисления зависят от выручки и экспорта.') }
];

SU.CHATS = [
 { id:'cake', t:T('Qandolatchi','Кондитер'), s:T('Uyda tort pishiradi · B trek','Печёт торты дома · трек B'),
   a:[T('Uyda tort pishiraman, 3 yildan beri tanishlarimdan buyurtma olaman.','Пеку торты дома, 3 года беру заказы у знакомых.'),
      T('Bolalar bayramlari uchun tortlarni Instagram orqali sotmoqchiman.','Хочу продавать торты на детские праздники через Instagram.'),
      T('Haftasiga 10 soat, ishga tushirishga 3 mln soʻm.','10 часов в неделю, на запуск — 3 млн сум.'),
      T('8 haftadan keyin oyiga 20 ta buyurtma va 6 mln soʻm tushum.','Через 8 недель — 20 заказов в месяц и 6 млн сум выручки.')],
   track:T('B · «Kasbdan»','B · «Из профессии»'),
   why:T('Hunar va birinchi mijozlar bor — endi narx, brend va tizim kerak.','Ремесло и первые клиенты есть — теперь нужны цена, бренд и система.'),
   goal:T('20 buyurtma / oy, 6 mln soʻm','20 заказов / мес, 6 млн сум'),
   risks:[T('Oʻzini arzon sotish — narxni tannarxdan hisoblaymiz (M2)','Продавать себя дёшево — считаем цену от себестоимости (М2)'),
          T('Uy oshxonasi — rasmiylashtirish talablarini kurator bilan tekshiramiz (M5)','Домашняя кухня — требования к оформлению сверяем с куратором (М5)'),
          T('Buyurtmalar yozishmalarda yoʻqoladi — CRM kerak (M16)','Заказы теряются в переписке — нужна CRM (М16)')],
   next:T('M1: 15 ta ota-ona bilan intervyu','М1: 15 интервью с родителями') },
 { id:'tutor', t:T('Repetitor','Репетитор'), s:T('Ingliz tili oʻqituvchisi · B trek','Учитель английского · трек B'),
   a:[T('Ingliz tili oʻqituvchisiman, 5 yil tajriba, hozir 8 ta shaxsiy oʻquvchim bor.','Учитель английского, 5 лет опыта, сейчас 8 частных учеников.'),
      T('IELTS boʻyicha onlayn mini-guruhlar ochmoqchiman.','Хочу открыть онлайн мини-группы по IELTS.'),
      T('Haftasiga 8 soat, byudjet 2 mln soʻm.','8 часов в неделю, бюджет 2 млн сум.'),
      T('8 haftada 3 ta guruh va 30 ta oʻquvchi.','Через 8 недель — 3 группы и 30 учеников.')],
   track:T('B · «Kasbdan»','B · «Из профессии»'),
   why:T('Ekspertiza bor — vazifa uni masshtablanadigan mahsulotga aylantirish.','Экспертиза есть — задача превратить её в масштабируемый продукт.'),
   goal:T('3 guruh, 30 oʻquvchi','3 группы, 30 учеников'),
   risks:[T('IELTS — raqobat kuchli, torroq nisha topamiz (M1)','В IELTS сильная конкуренция — ищем нишу уже (М1)'),
          T('Guruhda sifat pasayishi — taklif va natijani aniq yozamiz (M2)','Падение качества в группе — чётко формулируем оффер и результат (М2)'),
          T('Hamma narsani oʻzi qilish — jadval va toʻlovlarni avtomatlashtiramiz (M9, M16)','Всё делать самому — автоматизируем расписание и оплаты (М9, М16)')],
   next:T('M1: raqobatchilar xaritasi va 15 ta intervyu','М1: карта конкурентов и 15 интервью') },
 { id:'idea', t:T('Gʻoyam bor','Есть идея'), s:T('Tajriba yoʻq · A trek','Без опыта · трек A'),
   a:[T('Talabaman, tajribam yoʻq, lekin oʻz biznesimni qilmoqchiman.','Я студент, опыта нет, но хочу свой бизнес.'),
      T('Ofislarga sogʻlom tushlik yetkazib berish.','Доставка здоровых обедов в офисы.'),
      T('Haftasiga 10 soat, 5 mln soʻm.','10 часов в неделю, 5 млн сум.'),
      T('8 haftada 5 ta ofis bilan doimiy kelishuv.','Через 8 недель — постоянные договорённости с 5 офисами.')],
   track:T('A · «Noldan»','A · «С нуля»'),
   why:T('Gʻoya bor, lekin talab hali tasdiqlanmagan — birinchi navbatda tekshiruv.','Идея есть, но спрос не проверен — сначала проверка.'),
   goal:T('5 ofis doimiy mijoz','5 офисов на постоянке'),
   risks:[T('Hech kimga kerak boʻlmasligi — 15 ta ofis menejeri bilan intervyu (M1)','Может оказаться никому не нужно — 15 интервью с офис-менеджерами (М1)'),
          T('Yetkazib berish tannarxi — unit-iqtisodiyotni hisoblaymiz (M2, M6)','Себестоимость доставки — считаем юнит-экономику (М2, М6)'),
          T('Sotuv tajribasi yoʻq — Claude bilan trenajyor (M7)','Нет опыта продаж — тренажёр с Claude (М7)')],
   next:T('M1: 15 ta intervyu va 3 ta gipoteza','М1: 15 интервью и 3 гипотезы') }
];

SU.CHAT_Q = [
 T('Salom! Men sizning AI-hammuassisingizman. Modul 0 diagnostikasini boshlaymiz — bitta qadam, bitta savol. Kim siz va nima bilan shugʻullanasiz?','Привет! Я твой AI-сооснователь. Начинаем диагностику Модуля 0 — один шаг, один вопрос. Кто ты и чем занимаешься?'),
 T('Tushunarli. Qaysi gʻoya yoki kasbni biznesga aylantirmoqchisiz?','Понял. Какую идею или профессию хочешь превратить в бизнес?'),
 T('Haftasiga necha soat va ishga tushirishga qancha byudjet ajrata olasiz? Halol yozing — reja shunga qarab tuziladi.','Сколько часов в неделю и какой бюджет готов вложить в запуск? Честно — от этого зависит план.'),
 T('Oxirgisi: 8 haftadan keyin nimani xohlaysiz — raqamlarda: mijozlar, tushum?','Последний: чего хочешь через 8 недель — в цифрах: клиенты, выручка?')
];

SU.QUESTS = [
 { id:'week', t:T('Xaritada haftani oching','Открой неделю на карте'), href:'#route' },
 { id:'track', t:T('Trekingizni tanlang','Выбери свой трек'), href:'#trek' },
 { id:'pillar', t:T('Yoʻnalishni oching','Открой направление'), href:'#tajriba' },
 { id:'module', t:T('Modul kartochkasini oching','Открой карточку модуля'), href:'#dastur' },
 { id:'chat', t:T('Claude bilan suhbatni oxirigacha koʻring','Досмотри диалог с Claude'), href:'#claude' },
 { id:'calc', t:T('Kalkulyatorda slayderni suring','Подвигай ползунок в калькуляторе'), href:'#hisob' },
 { id:'legal', t:T('Biznes shaklini tanlang','Подбери форму бизнеса'), href:'#yuridika' },
 { id:'result', t:T('Natijalardan birini belgilang','Отметь один из результатов'), href:'#natija' },
 { id:'day', t:T('Hafta kunini bosing','Нажми на день недели'), href:'#hafta' },
 { id:'lang', t:T('Tilni almashtiring','Переключи язык'), href:'#top' },
 { id:'faq', t:T('Savolni oching','Открой вопрос в FAQ'), href:'#faq' },
 { id:'plan', t:T('Tarifni tanlang','Выбери тариф'), href:'#narx' }
];

SU.LEVELS = [ [0,T('Gʻoya','Идея')], [40,T('Startaper','Стартапер')], [80,T('Asoschi','Основатель')], [120,T('Demo Day','Demo Day')] ];
}
