import { Tour } from "./types";

export const TOURS_DATA: Tour[] = [
  {
    id: "samarkand-family-heritage",
    name: "Samarqand va Buxoro: Qadimiy Ertaklar",
    name_ru: "Самарканд и Бухара: Древние Сказки",
    destination: "O'zbekiston (Samarqand, Buxoro)",
    destination_ru: "Узбекистан (Самарканд, Бухара)",
    duration: "5 kun / 4 kecha",
    duration_ru: "5 дней / 4 ночи",
    price: 190,
    rating: 4.97,
    reviewsCount: 156,
    category: "tarixiy",
    tourType: "oilaviy",
    description: "Siz va oilangiz uchun Markaziy Osiyoning eng muhtasham va qadimiy obidalari bo'ylab maxsus oilaviy sayohat. Bolalar uchun qiziqarli sharqona kulolchilik va milliy o'yinlar master-klasslari kiritilgan.",
    description_ru: "Специальное семейное путешествие для вас и вашей семьи по самым величественным и древним памятникам Центральной Азии. Включены интересные мастер-классы по восточной керамике и национальным играм для детей.",
    image: "https://images.unsplash.com/photo-1581404176435-068b5773ff46?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Oila uchun maxsus transport va gid hamrohligi",
      "Kichik qadimiy hovli-mehmonxonalarida oilaviy xonalar",
      "G'ijduvon kulolchilik maktabida loydan idish yasash darsi",
      "Labi Hovuz bo'yida oilaviy milliy kechki taom va musiqiy shou"
    ],
    features_ru: [
      "Специальный транспорт и сопровождение гида для всей семьи",
      "Уютные семейные номера в традиционных бутик-отелях",
      "Урок лепки из глины в знаменитой Гиждуванской школе керамики",
      "Семейный национальный ужин и музыкальное шоу у Ляби-Хауз"
    ],
    itinerary: [
      {
        day: 1,
        title: "Samarqandga kelish va Registon mo'jizalari",
        title_ru: "Прибытие в Самарканд и чудеса Регистана",
        description: "Oila a'zolarini kutib olish va moviy gumbazlar ostida joylashish. Gur-Amir va Registon maydonini sayr qilish. Bolalar uchun sharqona shirinliklar degustatsiyasi.",
        description_ru: "Встреча членов семьи и размещение под лазурными куполами. Прогулка по мавзолею Гур-Эмир и площади Регистан. Дегустация восточных сладостей для детей."
      },
      {
        day: 2,
        title: "Tarix bag'rida interaktiv darslar",
        title_ru: "Интерактивные уроки в самом сердце истории",
        description: "Ulug'bek rasadxonasida yulduzlar xaritasi bilan tanishuv. Konigil qog'oz ishlab chiqarish markazida qadimiy usulda shoyi qog'oz tayyorlashda qatnashish.",
        description_ru: "Знакомство с картой звездного неба в обсерватории Улугбека. Участие в изготовлении шелковой бумаги древним способом в туристической деревне Конигиль."
      },
      {
        day: 3,
        title: "Samarqanddan Buxoroga yo'l olish",
        title_ru: "Переезд из Самарканда в Бухару",
        description: "Qulay poyezdda transport. Buxoroga kelib, Labi Hovuz yonidagi milliy mehmondo'stlik maskanida joylashish, sersoya chinorlar ostida choyxo'rlik.",
        description_ru: "Поездка на комфортабельном поезде. Прибытие в Бухару, размещение у Ляби-Хауз, чаепитие под тенистыми многовековыми чинарами."
      },
      {
        day: 4,
        title: "Buxoro minoralarining afsonalari",
        title_ru: "Легенды бухарских минаретов",
        description: "Minorai Kalon va Ark qal'asi bo'ylab sayohat. Qadimgi savdo gumbazlarida oilaviy esdalik sovg'alari xarid qilish.",
        description_ru: "Экскурсия к минарету Калян и крепости Арк. Покупка семейных сувениров под древними торговыми куполами."
      },
      {
        day: 5,
        title: "G'ijduvon hunarmandligi va Toshkentga qaytish",
        title_ru: "Ремесло Гиждувана и возвращение в Ташкент",
        description: "G'ijduvon kulolchilik ustaxonasida hunar o'rganish. Milliy somsa va palovxo'rlikdan so'ng xursand holda kuzatish.",
        description_ru: "Обучение мастерству в Гиждуванской гончарной мастерской. Угощение национальной самсой и пловом, после чего счастливые проводы в Ташкент."
      }
    ],
    included: [
      "Afrosiyob poyezd chiptalari (Toshkent - Samarqand - Buxoro)",
      "An'anaviy oilaviy mehmonxonalarda yashash (Nonushta kiritilgan)",
      "Hunarmandchilik dasturlari va master-klasslar",
      "Shaxsiy gid va qulay oilaviy transport xizmati",
      "Obidalarga kirish chiptalari"
    ],
    included_ru: [
      "Билеты на скоростной поезд Афросиаб (Ташкент - Самарканд - Бухара)",
      "Проживание в традиционных семейных отелях (завтрак включен)",
      "Ремесленные программы и мастер-классы для детей и взрослых",
      "Персональный гид и комфортабельный семейный минивэн",
      "Входные билеты на все исторические памятники"
    ],
    excluded: [
      "Kechki qo'shimcha taomlar va shaxsiy xaridlar",
      "Sug'urta"
    ],
    excluded_ru: [
      "Дополнительные ужины и личные карманные расходы",
      "Медицинская страховка"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1581404176435-068b5773ff46?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1627931327174-a8c2424b911d?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: "chybulak-corporate-summit",
    name: "Shimbuloq va Olmaota tog' tim-bildingi",
    name_ru: "Чимбулак и горный тимбилдинг в Алматы",
    destination: "Qozog'iston (Olmaota, Tyan-Shan)",
    destination_ru: "Казахстан (Алматы, Тянь-Шань)",
    duration: "4 kun / 3 kecha",
    duration_ru: "4 дня / 3 ночи",
    price: 320,
    rating: 4.95,
    reviewsCount: 74,
    category: "tabiat",
    tourType: "korporativ",
    description: "Kompaniyangiz jamoasi uchun Shimbuloq tog'li kurorti bag'rida premium darajadagi strategik sessiya va faol tim-bilding sayohati. Jamoaviy ruxiyatni oshirish va tabiat bag'rida miya dam olishi.",
    description_ru: "Премиальная стратегическая сессия и активный тимбилдинг на горном курорте Чимбулак для вашей команды. Повышение командного духа и полный перезапуск ума на лоне величественной природы.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Tog' kottejlarida qulay yashash va konferents-zal xizmati",
      "Medeu muz maydonidan Shimbuloqqacha osma dor yo'li",
      "Katta Almati ko'li bo'ylab jamoaviy kvest va o'yinlar",
      "Korporativ gala-kechki ovqati tog' ustidagi restoranda"
    ],
    features_ru: [
      "Комфортное размещение в шале и полностью оборудованный конференц-зал",
      "Билеты на канатную дорогу от катка Медео до вершин Чимбулака",
      "Увлекательный командный квест и игры вокруг Большого Алматинского озера",
      "Корпоративный праздничный ужин в панорамном высокогорном ресторане"
    ],
    itinerary: [
      {
        day: 1,
        title: "Olmaotaga kelish va tog' kottejlariga joylashish",
        title_ru: "Прибытие в Алматы и заселение в горные шале",
        description: "Jamoani kutib olish, Shimbuloq tog' bag'ridagi VIP kottejlarga joylashtirish. Strategik uchrashuv yoki tanishuv kechasi.",
        description_ru: "Встреча всей команды, трансфер и размещение в VIP-шале на склонах Чимбулака. Стартовая стратегическая встреча или вечер знакомств."
      },
      {
        day: 2,
        title: "Medeo va Shimbuloq dor yo'li sarguzashtlari",
        title_ru: "Приключения на канатке Медео и Чимбулака",
        description: "Osma dor yo'lida 3200 metr balandlikkacha ko'tarilish. Tog' cho'qqisida kvest 'Tyan-Shan sirlari'. Jamoaviy strategiya va birgalikda to'siqlarni yengish.",
        description_ru: "Подъем по канатной дороге на высоту 3200 метров. Командный квест на вершине горы «Тайны Тянь-Шаня». Отработка совместной стратегии совместного преодоления препятствий."
      },
      {
        day: 3,
        title: "Katta Almati ko'li va Kanyonlar bo'ylab trek",
        title_ru: "Большое Алматинское озеро и трекинг по каньонам",
        description: "Ekologik soyliklar bo'ylab oson piyoda yo'nalish. Tog' havosi va mo'jizakor tog' ko'li manzarasi ostida piknik.",
        description_ru: "Легкий пеший маршрут по экологическим тропам вокруг озера. Пикник под шум горных ручьев и потрясающие виды на бирюзовое горное озеро."
      },
      {
        day: 4,
        title: "Korporativ natijalar va qaytish",
        title_ru: "Итоги тимбилдинга и возвращение домой",
        description: "Natijalar tahlili, esdalik sovg'alari topshirish marosimi. Toshkentga samolyot yoki transfer orqali qaytish.",
        description_ru: "Подведение итогов поездки, награждение сувенирами. Возвращение в Ташкент на самолете или комфортном микроавтобусе."
      }
    ],
    included: [
      "Olmaotadagi premium tog' otellarida yashash",
      "Dor yo'li, muz maydonlariga to'liq chiptalar pastlar",
      "Kvest o'yinlari uchun professional fasilitator / moderator",
      "To'liq kunlik dabdabali transport va gid xizmati",
      "Barcha nonushta va gala-kechki ovqat"
    ],
    included_ru: [
      "Проживание в премиум эко-отелях в горах Алматы",
      "Безлимитные пропуска на канатные дороги до высших точек",
      "Проведение квестов и тренингов сертифицированным фасилитатором",
      "Аренда комфортабельного транспорта представительского класса на все дни",
      "Трехразовое питание, включая праздничный ужин-барбекю"
    ],
    excluded: [
      "Samolyot yoki poyezd chiptalari (so'rovga ko'ra guruh uchun bron qilinadi)",
      "Shaxsiy tog' velosipedlari yoki chang'i ijaralari"
    ],
    excluded_ru: [
      "Авиа- или ж/д билеты в Алматы (бронируются отдельно под запрос группы)",
      "Аренда горнолыжного снаряжения или спортивных велосипедов"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1548777123-e216912df7d8?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: "issykkul-family-retreat",
    name: "Issiqko'l sadosi va Sokin Grigoriyevka",
    name_ru: "Эхо Иссык-Куля и Спокойная Григорьевка",
    destination: "Qirg'iziston (Issiqko'l, Grigoriyevka)",
    destination_ru: "Кыргызстан (Иссык-Куль, Григорьевка)",
    duration: "6 kun / 5 kecha",
    duration_ru: "6 дней / 5 ночей",
    price: 240,
    rating: 4.91,
    reviewsCount: 112,
    category: "plyaj",
    tourType: "oilaviy",
    description: "Issiqko'lning shifobaxsh tiniq suvlari va moviy Tyan-Shan archazorlari qurshovida oilaviy osoyishta hordiq. Issiq qum, milliy qirg'iz o'tovlari bilan tanishuv va bolalar uchun shifobaxsh iqlim g'amxo'rligi.",
    description_ru: "Безмятежный семейный отдых в окружении целебных чистейших вод Иссык-Куля и лазурных тянь-шаньских арчовых лесов. Теплый золотистый песок, знакомство с настоящими кыргызскими юртами.",
    image: "https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Issiqko'l sohilidagi eng shinam oilaviy pansionat",
      "Grigoriyevka va Semenovka go'zal daralariga sayohat",
      "Milliy o'tovlar qishlog'ida qumiz tatib ko'rish vafosi",
      "Bolalar uchun qirg'oq bo'yida maxsus o'yin hududlari va basseynlar"
    ],
    features_ru: [
      "Самый уютный и зеленый семейный пансионат на берегу озера",
      "Экскурсия в неописуемо красивые ущелья Григорьевка и Семеновка",
      "Экскурсия в юртовый этно-лагерь с дегустацией кумыса",
      "Специальные игровые зоны, детские бассейны и аниматоры"
    ],
    itinerary: [
      {
        day: 1,
        title: "Issiqko'lga etib kelish va mehmonxonaga joylashish",
        title_ru: "Прибытие на Иссык-Куль и заселение",
        description: "Aeroport yoki qulay ulovdan so'ng pansionatga kelib o'rnashish. Iliq suv sohilida quyosh botishidan zavqlanish.",
        description_ru: "Прибытие в выбранный пансионат, размещение в семейных номерах. Прогулка к теплому берегу озера и созерцание красивейшего заката."
      },
      {
        day: 2,
        title: "Sohildagi sokin qumli quvonchlar",
        title_ru: "Спокойствие песчаного пляжа",
        description: "Katerlarda va yaxtalarda ko'l markaziga sayohat qilish. Shifobaxsh suv va loylar orqali tanani chiniqtirish bo'yicha maslahatlar.",
        description_ru: "Морская прогулка на катере или парусной яхте к центру озера. Расслабление на золотом песке, солнечные ванны и купание."
      },
      {
        day: 3,
        title: "Semeynovka va Grigoriyevka jannat daralari",
        title_ru: "Райские ущелья Семеновка и Григорьевка",
        description: "Baland muz tog'laridan oqib tushayotgan muzdek soylar, yam-yashil vodiylar bo'ylab sayr. Tog' otlarida sayr qilish (ixtiyoriy).",
        description_ru: "Поездка к кристально чистым рекам, бегущим с ледяных шапок Тянь-Шаня. Прогулка по зеленым холмам, катание на лошадях по желанию."
      },
      {
        day: 4,
        title: "Chulpon-Ota qoyatosh rasmlari",
        title_ru: "Наскальные рисунки в Чолпон-Ате",
        description: "Qadimgi odamlardan qolgan petrogliflar osmon ostidagi muzeyiga sayohat. Ko'chmanchi xalqlar madaniyat markazini ziyorat qilish.",
        description_ru: "Экскурсия в музей петроглифов под открытым небом. Посещение уникального культурного центра кочевой цивилизации."
      },
      {
        day: 5,
        title: "O'tovlar siri va milliy qo'shiqlar oqshomi",
        title_ru: "Тайны юрты и вечер национальных песен",
        description: "Chiroyli bezatilgan o'tovlarda milliy taom bishbarmak tayyorlash darsi va dostonlar tinglash marosimi.",
        description_ru: "Кулинарный мастер-класс по приготовлению бешбармака в богато убранных юртах. Традиционные акустические песни кыргызских бардов."
      },
      {
        day: 6,
        title: "Sog'lom va tetik holda qaytish",
        title_ru: "Возвращение окрепшими и бодрыми",
        description: "Issiqko'l toza tog' havosidan olingan quvvat bilan poyezd yoki yo'nalishli transport orqali uylarimizga qaytish.",
        description_ru: "Напитавшись чистейшим воздухом и лечебным климатом озера Иссык-Куль, отбытие обратно домой."
      }
    ],
    included: [
      "Ko'l sohilidagi zamonaviy pansionatda oilaviy yashash",
      "Daralarga guruhli qulay mikroavtobusdagi ekskursiyalar",
      "Kundalik 3 mahal sog'lom milliy va yevropacha taomlar",
      "Mahalliy gid koordinator xizmati",
      "Bolalar uchun maxsus shirin kvestlar"
    ],
    included_ru: [
      "Проживание в современном комфортном коттедже на побережье озера",
      "Групповые экскурсии на надежном внедорожном минивэне в горные ущелья",
      "Полноценное трехразовое домашнее диетическое и национальное питание",
      "Услуги опытного местного гида-координатора",
      "Развлекательные квесты и памятные подарки для детей"
    ],
    excluded: [
      "Ko'lda motorli suv sporti o'yinlari haqi",
      "Katta yoshdagilar uchun Spa massajlari"
    ],
    excluded_ru: [
      "Аренда гидроциклов, катание на банане и другие водные развлечения",
      "Профессиональный восстановительный спа-массаж для взрослых"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: "fann-mountains-corporate",
    name: "Pomir Marg'uzor ko'llari va Tojikiston kashfiyoti",
    name_ru: "Маргузорские озера и Открытие Таджикистана",
    destination: "Tojikiston (Marg'uzor yetti ko'li, Fann tog'lari)",
    destination_ru: "Таджикистан (семь озер Маргузор, Фанские горы)",
    duration: "5 kun / 4 kecha",
    duration_ru: "5 дней / 4 ночи",
    price: 360,
    rating: 4.96,
    reviewsCount: 48,
    category: "ekstremal",
    tourType: "korporativ",
    description: "Sizning biznes jamoangiz kutilmagan cho'qqilarni zabt etishga tayyormi? Marg'uzorning yetti xil rangda tovlanuvchi mo'jizakor ko'llari va Fann tog'lari jamoaviy uchrashuv hamda ekstrim sarguzashtlar strategiyasidir.",
    description_ru: "Готова ли ваша бизнес-команда к покорению новых высот? Семь волшебных разноцветных Маргузорских озер и величественные Фанские горы станут удивительной площадкой для корпоративных инсайтов.",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Yetti rangli ko'llar zanjirlari bo'ylab jip-safari",
      "Qadimiy Panjakent arxeologik yodgorliklari ziyorati",
      "Marg'uzor ko'li qirg'og'ida korporativ gulxan atrofidagi psixologik treninglar",
      "Tojik milliy lazzati va afsonaviy daryo baliqlari degustatsiyasi"
    ],
    features_ru: [
      "Джип-сафари 4х4 вдоль каскада семи разноцветных высокогорных озер",
      "Увлекательное посещение археологического заповедника Древний Пенджикент",
      "Психологические тренинги и стратегические обсуждения у большого вечернего костра",
      "Дегустация национального таджикского плова и свежевыловленной нежной речной рыбы"
    ],
    itinerary: [
      {
        day: 1,
        title: "Samarqand chegarasidan o'tish va Panjakent",
        title_ru: "Пересечение границы из Самарканда и Пенджикент",
        description: "Jamoani yig'ib Panjakent qadimiy shahriga yetib kelish. Tarixiy Sarazm ziyorati va Tojikistonda an'anaviy mehmonxonaga joylashish.",
        description_ru: "Сбор команды и пересечение границы. Прибытие в Пенджикент, экскурсия к древнейшему городищу Саразм (ЮНЕСКО). Размещение в аутентичном отеле."
      },
      {
        day: 2,
        title: "Yetti mo'jiza: Birinchi to'rtta oltin ko'l",
        title_ru: "Семь чудес: первые четыре золотых озера",
        description: "Yo'ldan boshlab ko'tariladigan Nezhigon, Soya va Gushor ko'llarini o'rganish. Tog' soylari va sharshara yonidagi jamoaviy tushlik.",
        description_ru: "Объезд первых удивительных озер Нежигон, Соя и Гушор. Командный обед и сессия медитации под успокаивающий шум мощного водопада."
      },
      {
        day: 3,
        title: "Eng Dynamic ko'llarni zabt etish: Padrut va Hazorchashma",
        title_ru: "Покорение высших точек: озера Падрут и Хазорчашма",
        description: "Yettinchi ko'lgacha yo'lsiz toshli yo'ldan jipda ko'tarilish. Tog' cho'qqisida bayroq o'rnatish - jamoaviy muvaffaqiyat ramzi.",
        description_ru: "Экстремальный подъем на джипах до седьмого озера Хазорчашма по каменистым ущельям. Торжественное водружение корпоративного флага на вершине."
      },
      {
        day: 4,
        title: "Panjakent hunarmandlar bozori va madaniyat kechasi",
        title_ru: "Ремесленный рынок Пенджикента и культурный вечер",
        description: "Mashhur non va zira bozori. Mahalliy Tojik choyxonasida dabdabali palov tarqatish va musiqiy jamoaviy raqslar.",
        description_ru: "Посещение колоритного рынка специй Пенджикента. Настоящий таджикский плов в старинной национальной чайхане с живой музыкой."
      },
      {
        day: 5,
        title: "Natijalar bilan qaytish",
        title_ru: "Возвращение с большими планами",
        description: "Tanishuv xulosalari va kelgusi chorak rejalari. Samarqand orqali Toshkentga eson-omon yetib kelish.",
        description_ru: "Итоговые сессии обратной связи, планирование целей на квартал. Возвращение в Ташкент через Самарканд."
      }
    ],
    included: [
      "Barcha jip ulovlar ijarasi va haydovchilar to'lovlari",
      "Konfortli an'anaviy tojik otellarida va kishloq uylarida oilaviy/korporativ sharoit",
      "Gid hamda chegara kesh-kotirovkalari qo'llab-quvvatlash",
      "Ekskursiya va transport rasmiylashtirilishi",
      "Gulxan va jamoaviy trening jihozlari"
    ],
    included_ru: [
      "Аренда рамных подготовленных внедорожников 4х4 высокой проходимости с водителями",
      "Проживание в лучших местных гостиницах и гостевых домах со всеми удобствами",
      "Услуги проводников и полное визово-пограничное сопровождение на КПП",
      "Планирование тимбилдинга, оборудование для костра и командных тренингов",
      "Полный пансион таджикской кухни на весь период путешествия"
    ],
    excluded: [
      "Muzeylarda shaxsiy kameralar bilan rasmga tushish",
      "Spirtli ichimliklar va xususiy istaklar"
    ],
    excluded_ru: [
      "Оплачиваемое отдельно разрешение на съемку профессиональными камерами в заповедниках",
      "Алкогольные напитки и личные заказы вне программы"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1506154181057-023a1a5b4f8a?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: "aral-sea-expedition",
    name: "Orol Dengizi va Ustyurt korporativ kashfiyoti",
    name_ru: "Аральское море и экспедиция на плато Устюрт",
    destination: "O'zbekiston (Qoraqalpog'iston, Mo'ynoq, Orol dengizi)",
    destination_ru: "Узбекистан (Каракалпакстан, Муйнак, Аральское море)",
    duration: "4 kun / 3 kecha",
    duration_ru: "4 дня / 3 ночи",
    price: 395,
    rating: 4.99,
    reviewsCount: 39,
    category: "ekstremal",
    tourType: "korporativ",
    description: "Ekstremal sarguzasht, jamoaviylikka sinov va sirlilikni sevuvchi korporatsiya jamoalari uchun maxsus yo'nalish. Keng kengliklar, sirlar, kemalar qabristoni va cho'l o'rtasidagi tungi yulduzlar fasli.",
    description_ru: "Настоящее полярное приключение, испытание на прочность и идеальный выбор для сплочения ярких лидеров бизнеса. Бескрайние каньоны Устюрта, Кладбище кораблей в Муйнаке и потрясающее звездное небо.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Orol dengizining qurigan tubi va Ustyurt platosi bo'yilab 4x4 jiplar marshruti",
      "Mo'ynoqdagi mashhur 'Kemalar qabristoni' va muzey darslari",
      "Orol sohilidagi zamonaviy badaviy-o'tov lagerida tunash",
      "Ustyurt kanyonlari fonida kvestlar"
    ],
    features_ru: [
      "Экстремальный марш-бросок на надежных внедорожниках 4x4 по дну высохшего Арала",
      "Исторический визит на Кладбище кораблей в Муйнаке и местный краеведческий музей",
      "Уникальная ночевка в комфортабельном юртовом этно-лагере на берегу угасающего моря",
      "Фотосессии и стратегические командные квесты на фоне марсианского ущелья Устюрта"
    ],
    itinerary: [
      {
        day: 1,
        title: "Nukusga parvoz va Savitskiy muzeyi",
        title_ru: "Перелет в Нукус и музей Савицкого",
        description: "Savitskiy nomidagi dunyoga mashhur san'at muzeyini o'rganish. Jamoaviy tushlik Nukusda. Kechki Mo'ynoqga yo'l olish va mehmonxonada tunash.",
        description_ru: "Посещение всемирно известной сокровищницы авангарда — Государственного музея Савицкого. Обед в Нукусе, вечерний трансфер в легендарный Муйнак и размещение."
      },
      {
        day: 2,
        title: "Mo'ynoq fojiasi va Ustyurt osha sirli dengizga safar",
        title_ru: "Трагедия Муйнака и путь к морю через Устюрт",
        description: "Kemalar qabristonini ko'rish. Yo'ltanlamas jiplarda o'yiqlangan tuproqli Ustyurt tekisliklariga chiqish. Yo'lda qadimiy qabristonlarni ziyorat qilib, kechki payt Orol sohilidagi shinam o'tovlar lageriga yetib kelish va joylashish.",
        description_ru: "Осмотр Кладбища кораблей. Захватывающий подъем на мощных внедорожниках на крутые обрывы чинков плато Устюрт. Визит к развалинам старинных поселений и прибытие в юртовый лагерь."
      },
      {
        day: 3,
        title: "Yulduzlar ostidagi o'tovlar va loyli muolaja",
        title_ru: "Юрты под куполом звезд и целебная вода",
        description: "Erta tongda Orol dengizida quyosh chiqishini tomosha qilish va shifobaxsh dengiz suvida suzish. Kunlik 'Mo''jizaviy yo'l' kvesti. Kechki olov atrofida jonli gitara ohanglari va qoraqalpoqcha sho'rva pishirish darsi.",
        description_ru: "Встреча невероятного рассвета над Аральским морем, купание в лечебной плотной воде. Командный квест. Песни под гитару у огромного костра и мастер-класс по каракалпакской кухне."
      },
      {
        day: 4,
        title: "Nukusga qaytish va kuzatish",
        title_ru: "Возвращение в Нукус и вылет домой",
        description: "Kungrad tumanidan Nukus aeroportiga qaytib kelish va Toshkentga chipta bo'yicha parvoz.",
        description_ru: "Обратный путь через Кунградский район до аэропорта Нукуса. Перелет в Ташкент с морем новых эмоций."
      }
    ],
    included: [
      "Nukus - Orol dengizi - Nukus yo'nalishida professional jiplar (Toyota Land Cruiser / Nissan Patrol)",
      "Mo'ynoqda 1 kecha va Orol o'tov lagerida 2 kecha dabdabali sharqona sharoit",
      "Barcha mahalliy ekologik to'lovlar va ruxsatnomalar",
      "Kunlik 3 mahal ovqat va cho'l dushmanlarini yengish suvi tayyorlash gidrogid",
      "Savitskiy muzeyiga kirish"
    ],
    included_ru: [
      "Аренда надежных японских рамных внедорожников высокой проходимости на весь маршрут Нукус - Муйнак - Арал - Нукус",
      "1 комфортная ночь в гостевом доме в Муйнаке и 2 ночи в юртах на самом берегу Арала",
      "Все экологические сборы, спецразрешения и пропуска для въезда в погранзону",
      "Полноценное костровое питание на протяжении трех дней, включая питьевую воду в неограниченном количестве",
      "Билеты в нукусский музей искусств Савицкого"
    ],
    excluded: [
      "Toshkent - Nukus - Toshkent aviachiptalari (so'rov bo'yicha qo'shib beriladi)",
      "Lagerdan tashqaridagi shaxsiy alkogol buyurtmalari"
    ],
    excluded_ru: [
      "Авиабилеты Ташкент - Нукус - Ташкент (бронируются по запросу)",
      "Специфические алкогольные напитки и личные сувениры"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1526495124232-a04e1849168a?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1489516408517-0c011e9993ca?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: "chorvoq-corporate-chill",
    name: "Chorbog' va Amirsoy VIP jamoaviy uchrashuvi",
    name_ru: "Чорвак и Амирсой: VIP Корпоративная встреча",
    destination: "O'zbekiston (Toshkent viloyati, Bo'stonliq)",
    destination_ru: "Узбекистан (Ташкентская область, Бостанлык)",
    duration: "3 kun / 2 kecha",
    duration_ru: "3 дня / 2 ночи",
    price: 150,
    rating: 4.94,
    reviewsCount: 189,
    category: "premium",
    tourType: "korporativ",
    description: "Sizning jamoangiz uchun yaqin hududda joylashgan, yuqori sifatli va vaqtni tejaydigan eng mashhur korporativ dam olish dasturi. Amirsoy osma yo'llari, Layner kottejlari va VIP Chorbog' yaxtalari uyg'unligi.",
    description_ru: "Самый удобный, экономящий время и популярный вариант загородного корпоратива премиум-класса рядом с Ташкентом. Канатные дороги Амирсой, проживание в «Layner» и круиз на роскошной яхте.",
    image: "https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Amirsoy osma yo'lida cheksiz chiptalar jamoa uchun",
      "Layner yoki Archazor otelida maxsus 'Team building' maydoni",
      "Chorbog' ko'lida 2 soatlik maxsus yaxta kruizi kokteyllar bilan",
      "Gala-shoshlik shousi va karaoke kechasi"
    ],
    features_ru: [
      "Включенные билеты на подъемник курорта мирового уровня Амирсой",
      "Специальные поляны и инвентарь для активного тимбилдинга в Archazor / Layner",
      "Двухчасовой незабываемый круиз на VIP-яхте по Чорвакскому водохранилищу с коктейлями",
      "Праздничное грандиозное шашлык-шоу от шеф-повара и караоке вечер"
    ],
    itinerary: [
      {
        day: 1,
        title: "Toshkentdan jo'nash va Archazorga kelish",
        title_ru: "Выезд из Ташкента и заселение в Арчазор",
        description: "Archazor qarag'ayzorlari orasidagi hashamatli kottejga joylashish. Kompaniyangiz yutuqlari taqdimoti. Kechki barbekyu shousi.",
        description_ru: "Комфортный трансфер из Ташкента. Размещение в люкс-коттеджах посреди горного соснового бора в «Арчазор». Проведение вашей презентации. Ужин-барбекю."
      },
      {
        day: 2,
        title: "Amirsoy kashfiyoti va Chorbog' yaxtasi",
        title_ru: "Открытия Амирсоя и прогулка на яхте по Чорваку",
        description: "Baland dor yo'lida 2290 metr tepalikka chiqish. Tushlikdan keyin Chorbog' suv omborida VIP yaxtada sayr, suv o'yinlari va jamoaviy tushlik.",
        description_ru: "Живописный подъем в кабинках канатной дороги на высоту 2290 метров. После обеда — эксклюзивная прогулка на парусной яхте, музыка, общение и водные виды спорта."
      },
      {
        day: 3,
        title: "Tog'lar bo'ylab sayr va xulosa qaytish",
        title_ru: "Легкий хайкинг по перевалам и возвращение обратно",
        description: "Tog' soylari bo'ylab qisqa sayr, unumli g'oyalarni muhokama qilish sessiyasi. Toshkentga qaytish.",
        description_ru: "Короткий приятный пеший переход вдоль речных каменистых троп, ретроспективная сессия по тимбилдингу. Трансфер в душный Ташкент."
      }
    ],
    included: [
      "VIP mikroavtobusda Toshkentdan borish va qaytish",
      "Archazor / Layner otellarida 2 kecha dabdabali sharoit",
      "Yirik yaxta ijarasi va professional suzuvchilar xavfsizligi",
      "3 mahal to'liq ovqatlanish - milliy va daryo baliq taomlari",
      "Strategik sessiya uchun proyektor va jihozlar"
    ],
    included_ru: [
      "Трансфер на комфортном VIP минивэне Mercedes-Benz Sprinter в обе стороны",
      "2 уютные ночи в коттеджах курортов Archazor / Layner в сосновой зоне",
      "Полная эксклюзивная аренда большой парусной/моторной яхты с экипажем спасателей",
      "Трехразовое ресторанное питание с акцентом на запеченную форель и шашлык-ассорти",
      "Предоставление конференц-зала с проектором, флипчартами и кондиционером"
    ],
    excluded: [
      "Paraplan yoki tezyurar motorli kuter ijarasi",
      "Qo'shimcha shaxsiy oziq-ovqat bar"
    ],
    excluded_ru: [
      "Полеты на двухместном параплане с пилотом или аренда гидроциклов",
      "Личные заказы по меню ресторанов и спиртные напитки"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400"
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sukhrob Khakimov",
    role: "CEO, Innova Tech",
    role_ru: "Генеральный директор, Innova Tech",
    comment: "Shimbuloq tog'li kottejida tashkil etilgan korporativ tim-bilding jamoamizni bir zumda jipslashtirdi. Kvestlar va strategik sessiyalar ajoyib o'tdi. Sun'iy intellekt maslahatchisining transport rejasi hammasidan ham ustun bo'ldi!",
    comment_ru: "Тимбилдинг в горах Чимбулака невероятно сплотил наш коллектив. Квесты и стратегические сессии были превосходны. Помощник на базе искусственного интеллекта до мелочей распланировал логистику — это было круто!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 2,
    name: "Barno Eshmurodova",
    role: "Ona, Oilaviy sayohatchi",
    role_ru: "Мама, Семейный путешественник",
    comment: "Oilamiz bilan Issiqko'l sohiliga sayohat qildik. Bolalar uchun tushliklar va yotoqlar ideal toza. Qimiz va o'tovlar sayohati bolalar xotirasida bir umrga muhrlandi. Agentlik xizmati juda ajoyib va sharqona ehtiromli!",
    comment_ru: "Ездили всей большой семьей на побережье Иссык-Куля. Номера идеально чистые, питание для детей продумано до мелочей. Посещение традиционных юрт навсегда запомнится моим детям. Обслуживание превосходное!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 3,
    name: "Diyorbek Rustamov",
    role: "Jamoa rahbari, Orient Holding",
    role_ru: "Руководитель команды, Orient Holding",
    comment: "Orol dengiziga sayohat loyihasi haqiqiy ekstremal jamoaviy sinov bo'ldi! Jiplar, Mo'ynoq fojiasi va o'tovlardagi tunash bizni mustahkamladi. Markaziy Osiyo bo'yilacha eng zo'r agentlik!",
    comment_ru: "Экспедиция на Аральское море стала настоящим испытанием для нашей команды! Внедорожники, Муйнак и песни у костра на берегу моря уплотнили наши связи. Лучшее агентство в Центральной Азии!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  }
];
