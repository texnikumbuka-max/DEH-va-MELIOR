import { TopicData } from '../types/curriculum';

export const TOPICS_DATA: TopicData[] = [
  {
    id: 1,
    slug: 'dehqonchilik-maqsadi',
    moduleGroup: 'foundations',
    durationMinutes: 15,
    maxXP: 240,
    title: {
      uz: 'Dehqonchilik fanining maqsadi va vazifalari',
      ru: 'Цели и задачи науки земледелия',
      en: 'Goals and Objectives of Agronomy',
    },
    shortTitle: {
      uz: 'Dehqonchilik maqsadi',
      ru: 'Цели земледелия',
      en: 'Agronomy Goals',
    },
    workplaceRole: {
      uz: 'Kichik agronom · Sirdaryo paxtachilik klasteri',
      ru: 'Младший агроном · Сырдарьинский хлопковый кластер',
      en: 'Junior Agronomist · Syrdarya Cotton Cluster',
    },
    fieldLocation: {
      uz: 'Sirdaryo viloyati, 42 gektar sug‘oriladigan maydon',
      ru: 'Сырдарьинская область, 42 га орошаемого участка',
      en: 'Syrdarya Region, 42 ha irrigated field',
    },
    realSituation: {
      uz: 'Xo‘jalikda bir dalada 3 yil ketma-ket g‘o‘za ekilib, hosildorlik 38 sentnerdan 24 sentnerga tushib ketdi. Siz tuproq unumdorligini tiklab, barqaror hosil rejasini tuzishingiz kerak.',
      ru: 'На участке 3 года подряд сеяли хлопчатник, и урожайность упала с 38 до 24 ц/га. Вам нужно восстановить плодородие почвы и составить план устойчивого урожая.',
      en: 'Cotton was grown continuously for 3 years on one plot, dropping yield from 38 to 24 c/ha. You must restore soil fertility and design a sustainable crop plan.',
    },
    objective: {
      uz: 'Dehqonchilik fanining asosiy vazifalari, ilmiy qonunlari va sug‘oriladigan yerlardan oqilona foydalanish tamoyillarini o‘zlashtirish.',
      ru: 'Освоить основные задачи науки земледелия, её научные законы и принципы рационального использования орошаемых земель.',
      en: 'Master the core objectives of agronomy, its scientific laws, and principles of rational irrigated land management.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Dehqonchilikning bosh vazifasi',
          ru: 'Главная задача земледелия',
          en: 'Core Mission of Agronomy',
        },
        summary: {
          uz: 'Dehqonchilik — tuproq unumdorligini saqlagan va oshirgan holda madaniy o‘simliklardan yuqori, sifatli hamda arzon hosil yetishtirish usullarini o‘rganuvchi fandir.',
          ru: 'Земледелие изучает способы получения высоких, качественных и экономически выгодных урожаев при сохранении и повышении плодородия почвы.',
          en: 'Agronomy studies methods to achieve high, quality, cost-effective crop yields while preserving and enhancing soil fertility.',
        },
        keyFormula: 'Hosil = Tuproq unumdorligi × Agrotexnika × Suv rejimi',
        fieldNorm: {
          uz: 'Almashlab ekish orqali tuproq gumusi yiliga kamida 0.05–0.1% ga tiklanadi.',
          ru: 'Севооборот помогает восстанавливать гумус почвы на 0.05–0.1% ежегодно.',
          en: 'Crop rotation helps restore soil humus by 0.05–0.1% annually.',
        },
      },
      {
        heading: {
          uz: 'Sug‘oriladigan dehqonchilikning o‘ziga xosligi',
          ru: 'Особенности орошаемого земледелия',
          en: 'Specifics of Irrigated Farming',
        },
        summary: {
          uz: 'O‘zbekiston sharoitida suv — eng cheklangan resurs. Shu bois har bir kubometr suvdan maksimal hosil olish (suv unumdorligi) asosiy ishlab chiqarish ko‘rsatkichi hisoblanadi.',
          ru: 'В условиях Узбекистана вода — самый ограниченный ресурс. Главный показатель — продуктивность каждого кубометра поливной воды.',
          en: 'In arid regions, water is the primary limiting resource. Crop output per cubic meter of irrigation water is the key performance metric.',
        },
        keyFormula: 'WUE = Hosil (kg/ga) / Sarflangan suv (m³/ga)',
        fieldNorm: {
          uz: 'Tomchilatib sug‘orishda suv sarfi 35–45% gacha tejaladi.',
          ru: 'Капельное орошение экономит до 35–45% поливной воды.',
          en: 'Drip irrigation saves 35–45% of irrigation water.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: 'Suv unumdorligini (WUE) hisoblash',
        ru: 'Расчёт продуктивности воды (WUE)',
        en: 'Water Use Efficiency (WUE) Calculation',
      },
      scenario: {
        uz: '42 gektarlik maydonda bir mavsumda jami 4 000 m³/ga suv sarflanib, 3 200 kg/ga paxta hosili olindi.',
        ru: 'На участке 42 га за сезон израсходовано 4 000 м³/га воды и получено 3 200 кг/га хлопка.',
        en: 'On a 42 ha plot, 4,000 m³/ha of water produced 3,200 kg/ha of cotton.',
      },
      prompt: {
        uz: '1 m³ suvga to‘g‘ri keladigan hosil miqdorini (kg/m³) slayder orqali belgilang:',
        ru: 'Укажите выход урожая на 1 м³ воды (кг/м³) с помощью ползунка:',
        en: 'Select the crop yield per 1 m³ of water (kg/m³) using the slider:',
      },
      unit: 'kg/m³',
      targetValue: 0.8,
      tolerance: 0.05,
      hint: {
        uz: 'Formula: 3 200 kg/ga ÷ 4 000 m³/ga = 0.80 kg/m³.',
        ru: 'Формула: 3 200 кг/га ÷ 4 000 м³/га = 0.80 кг/м³.',
        en: 'Formula: 3,200 kg/ha ÷ 4,000 m³/ha = 0.80 kg/m³.',
      },
      formulaLabel: 'WUE = 3200 / 4000',
      min: 0.2,
      max: 1.5,
      step: 0.05,
      defaultVal: 0.5,
    },
    recommendedGame: 'field_quest',
    gameObjective: {
      uz: 'Daladagi hosil pasayish sababini aniqlab, to‘g‘ri almashlab ekish qarorini tanlang.',
      ru: 'Определите причину снижения урожая на поле и выберите верное решение по севообороту.',
      en: 'Diagnose yield decline on the farm and choose the right crop rotation intervention.',
    },
    quiz: [
      {
        id: 't1q1',
        question: {
          uz: 'Dehqonchilik fanining asosiy vazifasi nimadan iborat?',
          ru: 'В чём состоит главная задача земледелия?',
          en: 'What is the primary objective of agronomy?',
        },
        options: [
          {
            uz: 'Faqat traktorlarni ta’mirlash',
            ru: 'Только ремонт сельхозтехники',
            en: 'Only repairing farm tractors',
          },
          {
            uz: 'Tuproq unumdorligini oshirib, yuqori va sifatli hosil olish',
            ru: 'Повышение плодородия почвы и получение высокого качественного урожая',
            en: 'Enhancing soil fertility to obtain high-quality sustainable yields',
          },
          {
            uz: 'Yerlarni doimiy haydamasdan qoldirish',
            ru: 'Полный отказ от обработки любых земель',
            en: 'Leaving all fields permanently uncultivated',
          },
        ],
        correctIndex: 1,
        explanation: {
          uz: 'Dehqonchilik tuproq unumdorligini saqlash va oshirish bilan birga barqaror hosil yetishtirishni ta’minlaydi.',
          ru: 'Земледелие направлено на сохранение плодородия почвы и получение устойчивых урожаев.',
          en: 'Agronomy balances soil fertility conservation with high, sustainable crop production.',
        },
      },
      {
        id: 't1q2',
        question: {
          uz: 'Suv unumdorligi (WUE) qanday aniqlanadi?',
          ru: 'Как определяется продуктивность поливной воды (WUE)?',
          en: 'How is irrigation Water Use Efficiency (WUE) calculated?',
        },
        options: [
          {
            uz: 'Hosil miqdorini sarflangan suv hajmiga bo‘lish orqali',
            ru: 'Делением полученного урожая на объём израсходованной воды',
            en: 'By dividing crop yield by volume of water applied',
          },
          {
            uz: 'Maydonni havo haroratiga ko‘paytirish orqali',
            ru: 'Умножением площади на температуру воздуха',
            en: 'By multiplying plot area by air temperature',
          },
          {
            uz: 'Urug‘ vaznini chuqurlikka qo‘shish orqali',
            ru: 'Сложением массы семян и глубины заделки',
            en: 'By adding seed weight to sowing depth',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Har bir m³ suvdan olingan mahsulot miqdori sug‘orish samaradorligini ko‘rsatadi.',
          ru: 'Выход продукции на 1 м³ воды показывает эффективность орошения.',
          en: 'Yield per cubic meter of water directly measures irrigation efficiency.',
        },
      },
      {
        id: 't1q3',
        question: {
          uz: 'Bir dalada ko‘p yil bir xil ekin ekish qanday salbiy oqibatga olib keladi?',
          ru: 'К чему приводит бессменный посев одной культуры на одном поле?',
          en: 'What does continuous monoculture on the same plot cause?',
        },
        options: [
          {
            uz: 'Tuproq charchashi, gumus kamayishi va kasalliklar ko‘payishiga',
            ru: 'Истощению почвы, потере гумуса и накоплению болезней',
            en: 'Soil fatigue, humus depletion, and buildup of pests and diseases',
          },
          {
            uz: 'Tuproqda azot o‘z-o‘zidan ikki barobar oshishiga',
            ru: 'Самопроизвольному удвоению азота в почве',
            en: 'Automatic doubling of soil nitrogen',
          },
          {
            uz: 'Sug‘orish suvi umuman kerak bo‘lmay qolishiga',
            ru: 'Полному исчезновению потребности в поливе',
            en: 'Complete elimination of irrigation needs',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Monokultura tuproqning bir tomonlama oziq moddalarini yutadi va zararkunandalarni ko‘paytiradi.',
          ru: 'Монокультура односторонне истощает почву и способствует размножению вредителей.',
          en: 'Monoculture depletes specific nutrients and allows soil-borne pathogens to accumulate.',
        },
      },
    ],
  },
  {
    id: 2,
    slug: 'hayot-omillari',
    moduleGroup: 'foundations',
    durationMinutes: 18,
    maxXP: 240,
    title: {
      uz: 'O‘simliklarning hayot omillari va ularni boshqarish usullari',
      ru: 'Факторы жизни растений и способы их регулирования',
      en: 'Plant Life Factors and Regulation Methods',
    },
    shortTitle: {
      uz: 'Hayot omillari',
      ru: 'Факторы жизни',
      en: 'Plant Life Factors',
    },
    workplaceRole: {
      uz: 'Sug‘orish texnigi · Farg‘ona sabzavot issiqxonasi va ochiq dala',
      ru: 'Техник по орошению · Ферганское овощеводческое хозяйство',
      en: 'Irrigation Technician · Fergana Vegetable Farm',
    },
    fieldLocation: {
      uz: 'Farg‘ona vodiysi, pomidor va makkajo‘xori maydoni',
      ru: 'Ферганская долина, участок томатов и кукурузы',
      en: 'Fergana Valley, tomato and maize plots',
    },
    realSituation: {
      uz: 'Makkajo‘xori maydonida azot o‘g‘iti yetarli, lekin yuqori harorat (+39°C) va namlik yetishmovchiligi sabab barglar o‘ralib qolmoqda. Qaysi hayot omilini birinchi navbatda boshqarish kerak?',
      ru: 'На кукурузном поле достаточно азота, но при +39°C и дефиците влаги листья скручиваются. Какой фактор жизни нужно регулировать в первую очередь?',
      en: 'In a maize field with sufficient nitrogen, leaves curl under +39°C heat and low moisture. Which plant life factor must be regulated first?',
    },
    objective: {
      uz: 'O‘simlikning 5 asosiy hayot omili (yorug‘lik, issiqlik, suv, havo, oziq modda) va Libixning minimum qonunini amalda qo‘llash.',
      ru: 'Изучить 5 факторов жизни растений (свет, тепло, вода, воздух, питание) и применять закон минимума Либиха на практике.',
      en: 'Understand the 5 essential plant life factors (light, heat, water, air, nutrients) and apply Liebig’s Law of the Minimum.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Besh hayot omili va teng ahamiyatlilik qonuni',
          ru: 'Пять факторов жизни и закон равнозначимости',
          en: 'Five Life Factors & Law of Equal Importance',
        },
        summary: {
          uz: 'O‘simlik rivoji uchun kosmik (yorug‘lik, issiqlik) va yer (suv, havo, oziq moddalar) omillari birdek zarur. Bir omilning o‘rnini boshqasi bosa olmaydi (almashtirib bo‘lmaslik qonuni).',
          ru: 'Растению одинаково необходимы космические (свет, тепло) и земные (вода, воздух, питание) факторы. Ни один фактор нельзя заменить другим.',
          en: 'Plants require cosmic (light, heat) and terrestrial (water, air, nutrients) factors equally; none can substitute for another.',
        },
        keyFormula: 'Yashash = Min(Yorug‘lik, Issiqlik, Suv, Havo, Oziqa)',
        fieldNorm: {
          uz: 'Hosil eng kam (minimumda) turgan omil bilan cheklanadi (Libix bochkasi).',
          ru: 'Урожай ограничивается фактором, находящимся в минимуме (бочка Либиха).',
          en: 'Yield is limited by the single factor in shortest supply (Liebig’s barrel).',
        },
      },
      {
        heading: {
          uz: 'Dala sharoitida omillarni boshqarish',
          ru: 'Регулирование факторов в полевых условиях',
          en: 'Field Regulation Techniques',
        },
        summary: {
          uz: 'Suv — sug‘orish va nam saqlash; Havo — qatqaloqni buzish va kultivatsiya; Oziqa — organik va mineral o‘g‘itlash; Issiqlik — ekish muddati va mulchalash orqali boshqariladi.',
          ru: 'Воду регулируют поливами, воздух — рыхлением и разрушением корки, питание — удобрениями, тепло — сроками посева и мульчированием.',
          en: 'Water is managed via irrigation, air via crust breaking and cultivation, nutrients via fertilization, and heat via sowing dates and mulching.',
        },
        fieldNorm: {
          uz: 'Qora plyonka yoki somon mulchasi tuproq haroratini 2–4°C ga mo‘tadillashtiradi.',
          ru: 'Мульчирование стабилизирует температуру верхнего слоя почвы на 2–4°C.',
          en: 'Mulching stabilizes topsoil temperature by 2–4°C.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: 'Minimum omilni hisoblab topish',
        ru: 'Расчёт лимитирующего фактора',
        en: 'Limiting Factor Balance',
      },
      scenario: {
        uz: 'Dala tahlili natijasi: Yorug‘lik 95%, Oziqa 90%, Havo 85%, Suv 45%. Potensial maksimal hosil 60 s/ga.',
        ru: 'Анализ поля: Свет 95%, Питание 90%, Воздух 85%, Вода 45%. Потенциальный урожай — 60 ц/га.',
        en: 'Field audit: Light 95%, Nutrients 90%, Air 85%, Water 45%. Potential max yield is 60 c/ha.',
      },
      prompt: {
        uz: 'Minimum qonuniga ko‘ra kutilayotgan haqiqiy hosilni (s/ga) aniqlang (60 × 0.45):',
        ru: 'По закону минимума определите ожидаемый урожай (ц/га) (60 × 0.45):',
        en: 'Using the Law of the Minimum, find the expected yield (c/ha) (60 × 0.45):',
      },
      unit: 's/ga',
      targetValue: 27,
      tolerance: 1,
      hint: {
        uz: 'Eng past omil — suv (45%). 60 × 0.45 = 27 s/ga.',
        ru: 'Минимальный фактор — вода (45%). 60 × 0.45 = 27 ц/га.',
        en: 'Lowest factor is water (45%). 60 × 0.45 = 27 c/ha.',
      },
      formulaLabel: 'Hosil = 60 × 0.45',
      min: 10,
      max: 60,
      step: 1,
      defaultVal: 40,
    },
    recommendedGame: 'term_duet',
    gameObjective: {
      uz: 'O‘simlikning 5 hayot omili va ularni boshqarish agrotexnik usullarini tezkor juftlang.',
      ru: 'Соедините 5 факторов жизни растений с агротехническими приёмами их регулирования.',
      en: 'Match the 5 plant life factors with their field regulation practices.',
    },
    quiz: [
      {
        id: 't2q1',
        question: {
          uz: 'Quyidagilardan qaysi biri kosmik hayot omiliga kiradi?',
          ru: 'Что из перечисленного относится к космическим факторам жизни растений?',
          en: 'Which of the following is a cosmic factor of plant life?',
        },
        options: [
          { uz: 'Tuproq namligi', ru: 'Почвенная влага', en: 'Soil moisture' },
          { uz: 'Yorug‘lik va issiqlik', ru: 'Свет и тепло', en: 'Light and heat' },
          { uz: 'Mineral o‘g‘itlar', ru: 'Минеральные удобрения', en: 'Mineral fertilizers' },
        ],
        correctIndex: 1,
        explanation: {
          uz: 'Yorug‘lik va issiqlik quyosh energiyasiga bog‘liq kosmik omillardir.',
          ru: 'Свет и тепло поступают от солнца и относятся к космическим факторам.',
          en: 'Light and heat originate from solar radiation and are classified as cosmic factors.',
        },
      },
      {
        id: 't2q2',
        question: {
          uz: 'Libixning minimum qonuni nimani anglatadi?',
          ru: 'Что означает закон минимума Либиха?',
          en: 'What does Liebig’s Law of the Minimum state?',
        },
        options: [
          {
            uz: 'Hosil miqdori eng kam bo‘lgan omil bilan cheklanadi',
            ru: 'Урожай ограничивается фактором, который находится в минимуме',
            en: 'Yield is determined by the scarcest limiting factor',
          },
          {
            uz: 'O‘g‘it ko‘p bo‘lsa, suv kerak emas',
            ru: 'При избытке удобрений вода не нужна',
            en: 'Extra fertilizer removes the need for water',
          },
          {
            uz: 'Faqat yorug‘lik hosilni belgilaydi',
            ru: 'Урожай зависит только от света',
            en: 'Only light determines crop yield',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Boshqa omillar mo‘l bo‘lsa ham, minimumdagi bitta omil hosilni pasaytiradi.',
          ru: 'Даже при избытке остальных факторов дефицитный фактор ограничивает рост.',
          en: 'Even if all other resources are abundant, one deficient factor caps total yield.',
        },
      },
      {
        id: 't2q3',
        question: {
          uz: 'Yomg‘irdan keyin hosil bo‘lgan tuproq qatqalog‘i qaysi omilni keskin yomonlashtiradi?',
          ru: 'Какой фактор резко ухудшается при образовании почвенной корки после дождя?',
          en: 'Which factor deteriorates sharply when a soil crust forms after rain?',
        },
        options: [
          { uz: 'Ildiz zonasidagi havo almashinuvi', ru: 'Воздушный режим в зоне корней', en: 'Root-zone air exchange' },
          { uz: 'Quyosh nuri spektri', ru: 'Спектр солнечного света', en: 'Solar light spectrum' },
          { uz: 'Kunning uzunligi', ru: 'Продолжительность дня', en: 'Daylight duration' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Qatqaloq tuproq teshiklarini berkitib, ildizlarga kislorod kirishini to‘sib qo‘yadi.',
          ru: 'Корка закупоривает поры и перекрывает доступ кислорода к корням.',
          en: 'Surface crust seals soil pores and blocks oxygen diffusion to roots.',
        },
      },
    ],
  },
  {
    id: 3,
    slug: 'tuproq-unumdorligi',
    moduleGroup: 'soil_water',
    durationMinutes: 16,
    maxXP: 240,
    title: {
      uz: 'Tuproq unumdorligi va uning turlari',
      ru: 'Плодородие почвы и его виды',
      en: 'Soil Fertility and Its Classifications',
    },
    shortTitle: {
      uz: 'Tuproq unumdorligi',
      ru: 'Плодородие почвы',
      en: 'Soil Fertility',
    },
    workplaceRole: {
      uz: 'Agrokimyogar · Zarafshon g‘alla va sabzavot xo‘jaligi',
      ru: 'Агрохимик · Зарафшанское зерновое хозяйство',
      en: 'Soil Specialist · Zarafshan Grain Farm',
    },
    fieldLocation: {
      uz: 'Samarqand viloyati, tipik bo‘z tuproqli maydon',
      ru: 'Самаркандская область, участок типичных серозёмов',
      en: 'Samarkand Region, typical sierozem soils',
    },
    realSituation: {
      uz: 'Yangi o‘zlashtirilgan bo‘z tuproqli yerda gumus miqdori atigi 0.8%. Tabiiy unumdorlik past bo‘lsa-da, samarali agrotexnika orqali uni iqtisodiy unumdorlikka aylantirish talab etiladi.',
      ru: 'На новом участке серозёмов содержание гумуса всего 0.8%. Нужно превратить низкое природное плодородие в высокое эффективное плодородие.',
      en: 'A newly developed sierozem plot has only 0.8% humus. You need to convert low natural fertility into high effective fertility.',
    },
    objective: {
      uz: 'Tabiiy, sun’iy va samarali (iqtisodiy) tuproq unumdorligini farqlash hamda gumus ko‘rsatkichini tahlil qilish.',
      ru: 'Различать естественное, искусственное и эффективное плодородие почвы и оценивать содержание гумуса.',
      en: 'Distinguish natural, artificial, and effective soil fertility and evaluate humus status.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Tuproq unumdorligining uch shakli',
          ru: 'Три формы плодородия почвы',
          en: 'Three Types of Soil Fertility',
        },
        summary: {
          uz: 'Tabiiy unumdorlik — inson aralashuvisiz shakllangan xususiyat. Sun’iy unumdorlik — ishlov berish, sug‘orish va o‘g‘itlash natijasi. Samarali unumdorlik esa ikkalasining birlashib haqiqiy hosil berish qobiliyatidir.',
          ru: 'Естественное плодородие создано природой, искусственное — трудом человека (орошение, обработка, удобрения), а эффективное проявляется в реальном урожае.',
          en: 'Natural fertility forms organically; artificial fertility comes from tillage, irrigation, and fertilizers; effective fertility is their combined realized yield.',
        },
        fieldNorm: {
          uz: 'O‘zbekiston bo‘z tuproqlarida o‘rtacha gumus 0.9–1.5% atrofida bo‘ladi.',
          ru: 'В серозёмах Узбекистана содержание гумуса обычно составляет 0.9–1.5%.',
          en: 'Irrigated sierozem soils typically contain 0.9–1.5% humus.',
        },
      },
      {
        heading: {
          uz: 'Gumus va agronomik struktura',
          ru: 'Гумус и агрономическая структура',
          en: 'Humus & Soil Structure',
        },
        summary: {
          uz: 'Gumus tuproq zarrachalarini donador (0.25–10 mm) holatga keltiradi. Donador tuproq suvni yaxshi shimadi va ildizga havo o‘tkazadi.',
          ru: 'Гумус склеивает частицы в водопрочные агрегаты (0.25–10 мм), обеспечивающие одновременно влагу и воздух.',
          en: 'Humus binds mineral particles into 0.25–10 mm aggregates that retain moisture while keeping pores open for air.',
        },
        keyFormula: 'Donador struktura: 0.25 mm < d < 10 mm',
        fieldNorm: {
          uz: 'Har 10 tonna chirigan go‘ng gumus balansini ijobiy tomonga siljitadi.',
          ru: 'Внесение 10 т/га перепревшего навоза положительно влияет на баланс гумуса.',
          en: 'Applying 10 t/ha of composted manure shifts humus balance positive.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: 'Haydalma qatlamdagi gumus zaxirasini baholash',
        ru: 'Оценка запаса гумуса в пахотном слое',
        en: 'Topsoil Humus Stock Estimation',
      },
      scenario: {
        uz: '1 gektar haydalma qatlam tuprog‘ining og‘irligi 3 000 tonna. Laboratoriya tahlili gumus miqdorini 1.2% deb ko‘rsatdi.',
        ru: 'Масса пахотного слоя на 1 га составляет 3 000 тонн. Анализ показал 1.2% гумуса.',
        en: '1 hectare of plow-layer soil weighs 3,000 tons. Lab analysis indicates 1.2% humus.',
      },
      prompt: {
        uz: '1 gektardagi umumiy gumus zaxirasini (tonna/ga) hisoblang (3 000 × 1.2%):',
        ru: 'Рассчитайте общий запас гумуса на 1 га (т/га) (3 000 × 1.2%):',
        en: 'Calculate total humus stock per hectare (t/ha) (3,000 × 1.2%):',
      },
      unit: 't/ga',
      targetValue: 36,
      tolerance: 1,
      hint: {
        uz: '3 000 × 0.012 = 36 tonna/ga.',
        ru: '3 000 × 0.012 = 36 т/га.',
        en: '3,000 × 0.012 = 36 t/ha.',
      },
      formulaLabel: 'Gumus = 3000 × 0.012',
      min: 10,
      max: 80,
      step: 1,
      defaultVal: 25,
    },
    recommendedGame: 'term_duet',
    gameObjective: {
      uz: 'Tuproq unumdorligi turlari va strukturaviy ko‘rsatkichlarni moslashtiring.',
      ru: 'Сопоставьте виды плодородия почвы и структурные показатели.',
      en: 'Pair soil fertility types with their structural indicators.',
    },
    quiz: [
      {
        id: 't3q1',
        question: {
          uz: 'Sug‘orish va o‘g‘itlash natijasida yuzaga keladigan unumdorlik qanday nomlanadi?',
          ru: 'Как называется плодородие, созданное орошением и удобрениями?',
          en: 'What is soil fertility created by irrigation and fertilization called?',
        },
        options: [
          { uz: 'Sun’iy unumdorlik', ru: 'Искусственное плодородие', en: 'Artificial fertility' },
          { uz: 'Geologik qatlam', ru: 'Геологический слой', en: 'Geological horizon' },
          { uz: 'Iqlim unumdorligi', ru: 'Климатическое плодородие', en: 'Climatic fertility' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Insonning agrotexnik faoliyati bilan yaratilgan qism sun’iy unumdorlik deyiladi.',
          ru: 'Плодородие, сформированное агротехническим воздействием человека, является искусственным.',
          en: 'Fertility developed through human agronomic inputs is artificial fertility.',
        },
      },
      {
        id: 't3q2',
        question: {
          uz: 'Agronomik jihatdan eng qimmatli tuproq zarrachalarining o‘lchami qancha?',
          ru: 'Каков размер агрономически ценных почвенных агрегатов?',
          en: 'What is the size range of agronomically valuable soil aggregates?',
        },
        options: [
          { uz: '0.25–10 mm donador bo‘laklar', ru: '0.25–10 мм (комковато-зернистые)', en: '0.25–10 mm granular aggregates' },
          { uz: '50–100 mm yirik kesaklar', ru: '50–100 мм крупные глыбы', en: '50–100 mm large clods' },
          { uz: '0.001 mm changsimon zarrachalar', ru: '0.001 мм пылеватые частицы', en: '0.001 mm dust particles' },
        ],
        correctIndex: 0,
        explanation: {
          uz: '0.25–10 mm o‘lchamdagi suvga chidamli donachalar eng yaxshi suv-havo rejimini beradi.',
          ru: 'Водопрочные агрегаты размером 0.25–10 мм создают оптимальный водно-воздушный режим.',
          en: 'Water-stable 0.25–10 mm aggregates provide ideal pore distribution for water and air.',
        },
      },
      {
        id: 't3q3',
        question: {
          uz: 'Tuproqning asosiy organik tarkibiy qismi nima?',
          ru: 'Что является главным органическим компонентом плодородия почвы?',
          en: 'What is the primary organic component driving soil fertility?',
        },
        options: [
          { uz: 'Gumus (chirindi)', ru: 'Гумус (перегной)', en: 'Humus' },
          { uz: 'Kvars qumi', ru: 'Кварцевый песок', en: 'Quartz sand' },
          { uz: 'Osh tuzi', ru: 'Поваренная соль', en: 'Table salt' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Gumus oziq moddalarni ushlab turadi va tuproq strukturasini mustahkamlaydi.',
          ru: 'Гумус удерживает питательные вещества и укрепляет структуру почвы.',
          en: 'Humus binds nutrients and stabilizes soil aggregate structure.',
        },
      },
    ],
  },
  {
    id: 4,
    slug: 'unumdorlikni-oshirish',
    moduleGroup: 'soil_water',
    durationMinutes: 17,
    maxXP: 240,
    title: {
      uz: 'Tuproq unumdorligini oshirish tartiblari',
      ru: 'Порядок и мероприятия по повышению плодородия почвы',
      en: 'Procedures for Enhancing Soil Fertility',
    },
    shortTitle: {
      uz: 'Unumdorlikni oshirish',
      ru: 'Повышение плодородия',
      en: 'Fertility Enhancement',
    },
    workplaceRole: {
      uz: 'Meliorator-agronom · Buxoro sho‘rlangan yerlar uchastkasi',
      ru: 'Мелиоратор-агроном · Бухарский участок засолённых земель',
      en: 'Melioration Agronomist · Bukhara Saline Plot',
    },
    fieldLocation: {
      uz: 'Buxoro viloyati, o‘rtacha sho‘rlangan 30 ga dala',
      ru: 'Бухарская область, среднезасолённое поле 30 га',
      en: 'Bukhara Region, moderately saline 30 ha field',
    },
    realSituation: {
      uz: 'Kuzgi tahlilda yerda zararli tuzlar 0.45% ga yetgan va gumus kamaygan. Bahorgi ekishdan oldin qaysi ketma-ket tartibda yer unumdorligini tiklaysiz?',
      ru: 'Осенний анализ выявил 0.45% вредных солей и падение гумуса. В какой последовательности восстановить плодородие до весеннего сева?',
      en: 'Autumn soil tests show 0.45% harmful salts and depleted humus. In what sequence do you restore fertility before spring sowing?',
    },
    objective: {
      uz: 'Unumdorlikni oshirishning kompleks tartibi: almashlab ekish, sideratlar, organik/mineral o‘g‘itlash va sho‘r yuvish ketma-ketligini o‘rganish.',
      ru: 'Изучить комплексный порядок повышения плодородия: севооборот, сидераты, удобрения и промывка засолённых почв.',
      en: 'Learn the integrated fertility sequence: crop rotation, green manures, fertilization, and salt leaching.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Unumdorlikni oshirishning 4 asosiy yo‘nalishi',
          ru: '4 основных направления повышения плодородия',
          en: '4 Core Fertility Restoration Pillars',
        },
        summary: {
          uz: '1) Dukkakli ekinlar (beda, mosh) bilan almashlab ekish; 2) Organik o‘g‘itlar va siderat (oraliq) ekinlar haydash; 3) Mineral o‘g‘itlarni tuproq tahliliga ko‘ra kiritish; 4) Sho‘r yuvish va zovur tizimini tozalash.',
          ru: '1) Севооборот с бобовыми; 2) Органические удобрения и сидераты; 3) Внесение NPK по анализу почвы; 4) Промывка солей и очистка дренажа.',
          en: '1) Legume crop rotation; 2) Compost and green manure incorporation; 3) Soil-test-based NPK; 4) Leaching and drainage maintenance.',
        },
        fieldNorm: {
          uz: 'Beda 3 yil ichida gektariga 150–250 kg biologik azot to‘playdi.',
          ru: 'Люцерна за 3 года накапливает 150–250 кг/га биологического азота.',
          en: 'Alfalfa fixes 150–250 kg/ha of biological nitrogen over 3 years.',
        },
      },
      {
        heading: {
          uz: 'Sho‘r yuvish tartibi',
          ru: 'Порядок промывки засолённых почв',
          en: 'Salt Leaching Protocol',
        },
        summary: {
          uz: 'Kuz-qishda yer tekislanadi, chizel yoki shudgor qilinib, pollar (cheklar) olinadi va sho‘rlanish darajasiga qarab 2 000–4 500 m³/ga suv bilan tuzlar ildiz zonasidan pastga yuviladi.',
          ru: 'Осенью-зимой поле выравнивают, пашут, нарезают чеки и промывают нормой 2 000–4 500 м³/га для отвода солей в дренаж.',
          en: 'In autumn-winter, fields are leveled, plowed, diked into basins, and leached with 2,000–4,500 m³/ha to flush salts into drainage.',
        },
        keyFormula: 'Yuvish normasi: Kuchsiz (2000) · O‘rta (3500) · Kuchli (5000 m³/ga)',
        fieldNorm: {
          uz: 'Zovurlar ishlamasa, sho‘r yuvish yer osti suvini ko‘tarib aks ta’sir beradi.',
          ru: 'Без работающего дренажа промывка поднимает уровень грунтовых вод и усиливает засоление.',
          en: 'Without functioning drainage, leaching raises the water table and worsens salinization.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: '30 gektarlik o‘rtacha sho‘rlangan maydon uchun sho‘r yuvish suvi hajmi',
        ru: 'Объём воды для промывки 30 га среднезасолённого поля',
        en: 'Leaching Water Volume for 30 ha Moderately Saline Field',
      },
      scenario: {
        uz: 'O‘rtacha sho‘rlangan 30 gektar maydonda har bir gektarga 3 500 m³ sho‘r yuvish normasi belgilandi.',
        ru: 'На 30 га среднезасолённой почвы установлена норма промывки 3 500 м³/га.',
        en: 'For a 30 ha moderately saline plot, the leaching norm is 3,500 m³/ha.',
      },
      prompt: {
        uz: 'Jami talab qilinadigan suv hajmini (ming m³) belgilang (30 × 3.5):',
        ru: 'Укажите общий требуемый объём воды (тыс. м³) (30 × 3.5):',
        en: 'Select total required water volume (thousand m³) (30 × 3.5):',
      },
      unit: 'ming m³',
      targetValue: 105,
      tolerance: 3,
      hint: {
        uz: '30 ga × 3 500 m³/ga = 105 000 m³ = 105 ming m³.',
        ru: '30 га × 3 500 м³/га = 105 000 м³ = 105 тыс. м³.',
        en: '30 ha × 3,500 m³/ha = 105,000 m³ = 105 thousand m³.',
      },
      formulaLabel: 'V = 30 × 3.5',
      min: 40,
      max: 180,
      step: 5,
      defaultVal: 75,
    },
    recommendedGame: 'field_quest',
    gameObjective: {
      uz: 'Sho‘rlangan va charchagan dalani tiklash ketma-ketligini to‘g‘ri tanlang.',
      ru: 'Выберите правильную последовательность восстановления засолённого поля.',
      en: 'Choose the proper restoration sequence for saline and depleted soil.',
    },
    quiz: [
      {
        id: 't4q1',
        question: {
          uz: 'Qaysi ekin turi tuproqda biologik azot to‘plashda eng samarali?',
          ru: 'Какая группа культур наиболее эффективно накапливает биологический азот?',
          en: 'Which crop group is most effective at fixing biological nitrogen?',
        },
        options: [
          { uz: 'Dukkakli ekinlar (beda, no‘xat, mosh)', ru: 'Бобовые культуры (люцерна, нут, маш)', en: 'Legumes (alfalfa, chickpea, mungbean)' },
          { uz: 'Faqat kuzgi bug‘doy', ru: 'Только озимая пшеница', en: 'Only winter wheat' },
          { uz: 'Kartoshka', ru: 'Картофель', en: 'Potatoes' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Dukkaklilar ildizidagi tugunak bakteriyalar havodagi azotni tuproqqa bog‘laydi.',
          ru: 'Клубеньковые бактерии на корнях бобовых фиксируют атмосферный азот.',
          en: 'Rhizobia bacteria on legume roots fix atmospheric nitrogen into plant-available soil forms.',
        },
      },
      {
        id: 't4q2',
        question: {
          uz: 'Siderat (ko‘kat o‘g‘it) nima maqsadda ekiladi?',
          ru: 'С какой целью высевают сидераты (зелёное удобрение)?',
          en: 'Why are green manure (siderate) crops planted?',
        },
        options: [
          {
            uz: 'Yashil massasini tuproqqa haydab gumus va organik moddani oshirish uchun',
            ru: 'Для заделки зелёной массы в почву и обогащения её органикой',
            en: 'To plow green biomass into soil and boost organic matter',
          },
          {
            uz: 'Daladagi suvni tez bug‘latib yuborish uchun',
            ru: 'Для быстрого испарения влаги с поля',
            en: 'To evaporate moisture rapidly',
          },
          {
            uz: 'Tuproqni zichlashtirish uchun',
            ru: 'Для уплотнения пахотного слоя',
            en: 'To compact topsoil',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Xantal, raps yoki mosh kabi sideratlar tuproqqa haydalib tabiiy o‘g‘it bo‘ladi.',
          ru: 'Заделка горчицы, рапса или маша улучшает структуру и питательность почвы.',
          en: 'Incorporating mustard, rapeseed, or mungbean enriches soil humus and structure.',
        },
      },
      {
        id: 't4q3',
        question: {
          uz: 'Sho‘r yuvishdan oldin majburiy bajariladigan ish qaysi?',
          ru: 'Какая операция обязательна перед проведением промывных поливов?',
          en: 'Which step is mandatory before performing salt leaching?',
        },
        options: [
          {
            uz: 'Yerni tekislash va zovur-drenaj tarmog‘ini tozalash',
            ru: 'Планировка поля и очистка коллекторно-дренажной сети',
            en: 'Land leveling and cleaning the drainage network',
          },
          {
            uz: 'Urug‘ni ekib bo‘lish',
            ru: 'Завершение посева семян',
            en: 'Completing seed sowing first',
          },
          {
            uz: 'Yerni zichlovchi g‘altak bilan bostirish',
            ru: 'Прикатывание тяжёлым катком',
            en: 'Heavy roller compaction',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Notekis yerda tuz bir joyda to‘planib qoladi, zovursiz esa yer botqoqlashadi.',
          ru: 'На неровном поле промывка неравномерна, а без дренажа соли не отводятся.',
          en: 'Uneven fields leach unevenly, and without drainage salts cannot exit the root zone.',
        },
      },
    ],
  },
  {
    id: 5,
    slug: 'suv-va-havo-rejimi',
    moduleGroup: 'soil_water',
    durationMinutes: 20,
    maxXP: 260,
    title: {
      uz: 'Tuproqning suv va havo rejimlari va ularni boshqarish',
      ru: 'Водный и воздушный режимы почвы и их регулирование',
      en: 'Soil Water and Air Regimes and Regulation',
    },
    shortTitle: {
      uz: 'Suv va havo rejimi',
      ru: 'Водный и воздушный режим',
      en: 'Water & Air Regimes',
    },
    workplaceRole: {
      uz: 'Bosh gidrotexnik · Qashqadaryo tomchilatib sug‘orish uchastkasi',
      ru: 'Главный гидротехник · Кашкадарьинский участок капельного орошения',
      en: 'Lead Hydro-Technician · Kashkadarya Drip Irrigation Block',
    },
    fieldLocation: {
      uz: 'Qashqadaryo viloyati, o‘rta qumoq tuproqli bog‘ va paxtazor',
      ru: 'Кашкадарьинская область, среднесуглинистый сад и хлопчатник',
      en: 'Kashkadarya Region, medium-loam orchard and cotton field',
    },
    realSituation: {
      uz: 'Katta me’yorda egatlab sug‘orilgandan so‘ng 3 kun o‘tsa ham barglar sarg‘aymoqda. Sababi: tuproq g‘ovaklari 100% suv bilan to‘lib, ildizlar kislorodsiz qolgan (anaerob stress).',
      ru: 'Через 3 дня после обильного бороздкового полива листья желтеют: все поры заполнены водой, корни задыхаются без кислорода.',
      en: 'Three days after heavy furrow irrigation, leaves turn yellow: soil pores are 100% water-filled, causing root hypoxia.',
    },
    objective: {
      uz: 'CHNS (cheklangan dala nam sig‘imi), so‘lish namligi va tuproq g‘ovaklarida optimal 60% suv / 40% havo nisbatini boshqarishni o‘rganish.',
      ru: 'Освоить понятия ППВ, влажности завядания и поддержание оптимального соотношения 60% воды и 40% воздуха в порах почвы.',
      en: 'Master Field Capacity (FC), wilting point, and maintaining the optimal 60% water / 40% air pore ratio.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Suv va havo o‘rtasidagi antagonizm',
          ru: 'Антагонизм между водой и воздухом в почве',
          en: 'Water-Air Antagonism in Soil Pores',
        },
        summary: {
          uz: 'Tuproqning qattiq qismi ~50%, g‘ovaklik ~50% ni tashkil etadi. G‘ovaklar ichida suv ko‘paysa havo siqib chiqariladi. Ekinlar uchun eng yaxshi sharoit: g‘ovaklarning 60–65% i suv, 35–40% i havo bilan to‘lishidir.',
          ru: 'Поры составляют около 50% объёма почвы. Когда поры полностью залиты водой, корни не дышат. Оптимум — 60–65% пор занято водой и 35–40% воздухом.',
          en: 'Soil pores make up ~50% of volume. Full saturation suffocates roots. Optimal balance is 60–65% pore water and 35–40% pore air.',
        },
        keyFormula: 'Maqbul namlik: CHNS dan 65–75% · Optimal havo: > 15% hajm',
        fieldNorm: {
          uz: 'Sug‘orishdan oldingi namlik chegarasi ko‘pchilik ekinlarda 65–70% CHNS.',
          ru: 'Предполивной порог влажности для большинства культур — 65–70% от ППВ.',
          en: 'Pre-irrigation moisture threshold for most crops is 65–70% of Field Capacity.',
        },
      },
      {
        heading: {
          uz: 'Suv va havo rejimini boshqarish usullari',
          ru: 'Приёмы регулирования водно-воздушного режима',
          en: 'Managing Water-Air Balance',
        },
        summary: {
          uz: 'Sug‘orish me’yorini tuproq nam sig‘imiga moslash, sug‘orishdan keyin tuproq yetilganda kultivatsiya qilish, chuqur yumshatish (chizellash) va tomchilatib sug‘orish orqali suv-havo muvozanati saqlanadi.',
          ru: 'Баланс поддерживают точным расчётом поливной нормы, междурядной культивацией при физической спелости почвы, чизелеванием и капельным орошением.',
          en: 'Balance is maintained via calculated irrigation rates, inter-row cultivation at proper soil moisture, chiseling, and drip irrigation.',
        },
        fieldNorm: {
          uz: 'Qishki yaxob suvining me’yori odatda 1 500–2 000 m³/ga ni tashkil qiladi.',
          ru: 'Норма зимнего влагозарядкового полива обычно составляет 1 500–2 000 м³/га.',
          en: 'Winter moisture-charging irrigation typically ranges from 1,500–2,000 m³/ha.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: 'Sug‘orish me’yorini CHNS bo‘yicha hisoblash',
        ru: 'Расчёт поливной нормы по ППВ',
        en: 'Calculating Irrigation Rate from Field Capacity',
      },
      scenario: {
        uz: 'Ekinning 0.7 m qatlamida suv zaxirasi CHNS bo‘yicha 2 100 m³/ga. Hozirgi namlik 70% CHNS (1 470 m³/ga).',
        ru: 'Запас воды при ППВ в слое 0.7 м равен 2 100 м³/га. Текущий запас — 70% ППВ (1 470 м³/га).',
        en: 'Water capacity at Field Capacity in the 0.7 m layer is 2,100 m³/ha. Current moisture is 70% FC (1,470 m³/ha).',
      },
      prompt: {
        uz: 'Namlikni 100% CHNS ga yetkazish uchun zarur netto sug‘orish me’yorini (m³/ga) toping (2100 - 1470):',
        ru: 'Найдите чистую норму полива (м³/га) для доведения влажности до 100% ППВ (2100 - 1470):',
        en: 'Find the net irrigation norm (m³/ha) to restore moisture to 100% FC (2100 - 1470):',
      },
      unit: 'm³/ga',
      targetValue: 630,
      tolerance: 25,
      hint: {
        uz: '2 100 − 1 470 = 630 m³/ga.',
        ru: '2 100 − 1 470 = 630 м³/га.',
        en: '2,100 − 1,470 = 630 m³/ha.',
      },
      formulaLabel: 'm = CHNS − W_joriy',
      min: 300,
      max: 1100,
      step: 10,
      defaultVal: 800,
    },
    recommendedGame: 'moisture_balance',
    gameObjective: {
      uz: 'Suv va Havo Muvozanati simulyatorida 3 ta dala sharoitini optimal zonada ushlab turing.',
      ru: 'Удерживайте водно-воздушный баланс в оптимальной зоне на 3 полях в симуляторе.',
      en: 'Keep water and air pore ratios inside the optimal target zone across 3 field stages.',
    },
    quiz: [
      {
        id: 't5q1',
        question: {
          uz: 'Ko‘pchilik qishloq xo‘jaligi ekinlari uchun g‘ovaklardagi maqbul suv va havo nisbati qanday?',
          ru: 'Каково оптимальное соотношение воды и воздуха в порах почвы для большинства культур?',
          en: 'What is the ideal water-to-air ratio in soil pores for most crops?',
        },
        options: [
          { uz: 'Taxminan 60–65% suv va 35–40% havo', ru: 'Около 60–65% воды и 35–40% воздуха', en: 'Roughly 60–65% water and 35–40% air' },
          { uz: '100% suv va 0% havo', ru: '100% воды и 0% воздуха', en: '100% water and 0% air' },
          { uz: '5% suv va 95% havo', ru: '5% воды и 95% воздуха', en: '5% water and 95% air' },
        ],
        correctIndex: 0,
        explanation: {
          uz: '60/40 nisbat ildizlarning ham suv ichishi, ham nafas olishi uchun eng qulay muhitdir.',
          ru: 'Соотношение 60/40 позволяет корням одновременно поглощать влагу и дышать.',
          en: 'A 60/40 ratio enables simultaneous root water uptake and aerobic respiration.',
        },
      },
      {
        id: 't5q2',
        question: {
          uz: 'CHNS (Cheklangan dala nam sig‘imi) nimani bildiradi?',
          ru: 'Что означает термин ППВ (предельная полевая влагоёмкость)?',
          en: 'What does Field Capacity (FC) represent?',
        },
        options: [
          {
            uz: 'Ortiqcha gravitatsion suv oqib ketgandan keyin tuproqda ushlanib qoladigan maksimal namlik',
            ru: 'Максимальное количество влаги, удерживаемое почвой после стекания гравитационной воды',
            en: 'Maximum water held in soil after excess gravitational water drains away',
          },
          {
            uz: 'O‘simlik butunlay qurib qoladigan namlik',
            ru: 'Влажность полного завядания растения',
            en: 'Moisture level at permanent plant wilting',
          },
          {
            uz: 'Kanaldagi suv tezligi',
            ru: 'Скорость течения воды в канале',
            en: 'Canal flow velocity',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'CHNS — ekinlar foydalana oladigan namlikning yuqori chegarasi.',
          ru: 'ППВ — верхний предел продуктивной влаги, удерживаемой почвой.',
          en: 'Field Capacity is the upper limit of usable soil water retention.',
        },
      },
      {
        id: 't5q3',
        question: {
          uz: 'Sug‘orilgandan keyin tuproq havo rejimini tiklash uchun qanday tadbir o‘tkaziladi?',
          ru: 'Какая операция восстанавливает воздушный режим почвы после полива?',
          en: 'Which operation restores soil aeration after irrigation?',
        },
        options: [
          { uz: 'Tuproq yetilganda qator oralariga kultivatsiya ishlovi berish', ru: 'Междурядная культивация при спелости почвы', en: 'Inter-row cultivation when soil reaches workable moisture' },
          { uz: 'Darhol yana bir marta suv quyish', ru: 'Немедленный повторный полив', en: 'Immediate repeat flooding' },
          { uz: 'Dalani asfaltlash', ru: 'Уплотнение поверхности', en: 'Surface sealing' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Kultivatsiya qatqaloqni buzadi, kapillyar bug‘lanishni kamaytiradi va kislorod kiritadi.',
          ru: 'Культивация разрушает корку, снижает испарение и усиливает газообмен.',
          en: 'Cultivation breaks the surface crust, reduces evaporation, and restores gas exchange.',
        },
      },
    ],
  },
  {
    id: 6,
    slug: 'yerga-ishlov-asoslari',
    moduleGroup: 'tillage_sowing',
    durationMinutes: 16,
    maxXP: 240,
    title: {
      uz: 'Yerga ishlov berishning umumiy masalalari',
      ru: 'Общие вопросы обработки почвы',
      en: 'General Principles of Soil Tillage',
    },
    shortTitle: {
      uz: 'Ishlov berish asoslari',
      ru: 'Основы обработки',
      en: 'Tillage Principles',
    },
    workplaceRole: {
      uz: 'Mexanizator-texnolog · Toshkent viloyati texnoparki',
      ru: 'Механизатор-технолог · Агрокластер Ташкентской области',
      en: 'Machinery Technologist · Tashkent Agro Park',
    },
    fieldLocation: {
      uz: 'Toshkent viloyati, og‘ir qumoq tuproqli maydon',
      ru: 'Ташкентская область, участок тяжёлых суглинков',
      en: 'Tashkent Region, heavy clay-loam plot',
    },
    realSituation: {
      uz: 'O‘tgan yili juda ho‘l paytda haydalgan dala katta-katta qattiq kesaklarga aylanib qolgan. Hozir traktorchi dalani tekislay olmayapti. Xato nimada bo‘lgan?',
      ru: 'В прошлом году поле вспахали слишком влажным, и оно превратилось в твёрдые глыбы. В чём была технологическая ошибка?',
      en: 'Last year the field was plowed when too wet, turning into hard clods. What technological mistake occurred?',
    },
    objective: {
      uz: 'Tuproqning fizik yetilishi (pishishi), asosiy va yuzaki ishlov berish usullari hamda texnologik operatsiyalarni tushunish.',
      ru: 'Понять физическую спелость почвы, отличия основной и поверхностной обработки и технологические приёмы.',
      en: 'Understand physical soil workability, primary vs. secondary tillage, and mechanical operations.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Tuproqning fizik yetilishi',
          ru: 'Физическая спелость почвы',
          en: 'Physical Readiness (Workability) of Soil',
        },
        summary: {
          uz: 'Tuproqqa ishlov berish uchun eng qulay namlik — CHNS ning 50–70% oralig‘i. Bu holatda tuproq ish organiga yopishmaydi va kesak ham hosil qilmay mayda uvalanadi.',
          ru: 'Оптимальная влажность для обработки — 50–70% от ППВ. Почва не налипает на лемех, легко крошится и не образует глыб.',
          en: 'Optimal tillage moisture is 50–70% of Field Capacity: soil does not stick to blades and crumbles easily without forming clods.',
        },
        keyFormula: 'Fizik yetilish = 50–70% CHNS (qo‘lda siqilganda uvalanadi)',
        fieldNorm: {
          uz: 'Juda quruq yerni haydash yoqilg‘i sarfini 25–30% oshiradi.',
          ru: 'Вспашка пересушенной почвы увеличивает расход топлива на 25–30%.',
          en: 'Plowing overly dry soil increases fuel consumption by 25–30%.',
        },
      },
      {
        heading: {
          uz: 'Asosiy va yuzaki ishlov turlari',
          ru: 'Основная и поверхностная обработка',
          en: 'Primary vs. Secondary Tillage',
        },
        summary: {
          uz: 'Asosiy ishlov (25–35 sm): plug bilan shudgorlash yoki chizellash. Yuzaki ishlov (4–14 sm): boronalash, kultivatsiya, mola bosish va tekislash.',
          ru: 'Основная обработка (25–35 см): вспашка плугом или чизелевание. Поверхностная (4–14 см): боронование, культивация, малование.',
          en: 'Primary tillage (25–35 cm): moldboard plowing or chiseling. Secondary tillage (4–14 cm): harrowing, cultivation, and leveling.',
        },
        fieldNorm: {
          uz: 'Kuzgi shudgordan keyin bahorgi boronalash namni 20–25% ko‘proq saqlaydi.',
          ru: 'Ранневесеннее боронование зяби сохраняет на 20–25% больше влаги.',
          en: 'Early spring harrowing of fall-plowed land retains 20–25% more moisture.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: 'Fizik yetilish namligini aniqlash',
        ru: 'Определение влажности физической спелости',
        en: 'Determining Workable Soil Moisture',
      },
      scenario: {
        uz: 'Qumoq tuproqning CHNS ko‘rsatkichi 24% ga teng. Fizik yetilish esa CHNS ning 60% ida kuzatiladi.',
        ru: 'ППВ суглинка равна 24% от массы почвы. Физическая спелость наступает при 60% от ППВ.',
        en: 'The loam soil has a Field Capacity of 24% by weight. Physical readiness occurs at 60% of FC.',
      },
      prompt: {
        uz: 'Tuproqqa ishlov berish uchun eng qulay mutlaq namlikni (%) hisoblang (24 × 0.60):',
        ru: 'Рассчитайте оптимальную абсолютную влажность (%) для обработки (24 × 0.60):',
        en: 'Calculate the optimal absolute moisture (%) for tillage (24 × 0.60):',
      },
      unit: '%',
      targetValue: 14.4,
      tolerance: 0.6,
      hint: {
        uz: '24% × 0.60 = 14.4% mutlaq namlik.',
        ru: '24% × 0.60 = 14.4% абсолютной влажности.',
        en: '24% × 0.60 = 14.4% absolute moisture.',
      },
      formulaLabel: 'W_yet = 24 × 0.60',
      min: 6,
      max: 24,
      step: 0.2,
      defaultVal: 18,
    },
    recommendedGame: 'term_duet',
    gameObjective: {
      uz: 'Yerga ishlov berish agregatlari va texnologik jarayonlarni juftlang.',
      ru: 'Сопоставьте почвообрабатывающие орудия и технологические операции.',
      en: 'Match tillage implements with their agronomic operations.',
    },
    quiz: [
      {
        id: 't6q1',
        question: {
          uz: 'Tuproqning fizik yetilganlik holati dala sharoitida qanday tekshiriladi?',
          ru: 'Как проверяют физическую спелость почвы в поле?',
          en: 'How is physical soil readiness tested in the field?',
        },
        options: [
          {
            uz: 'Qo‘lda siqib dumaloqlangan tuproq 1 metr balandlikdan tashlanganda mayda uvalansa',
            ru: 'Сжатый в комок грунт при падении с 1 метра легко рассыпается на комки',
            en: 'A hand-squeezed soil ball crumbles cleanly when dropped from 1 meter',
          },
          {
            uz: 'Kaftga suv chiqib, loyqa yopishsa',
            ru: 'Если из комка сочится вода и он сильно мажется',
            en: 'If water squeezes out and sticks to hands',
          },
          {
            uz: 'Kesak bolg‘a bilan ham sinmasa',
            ru: 'Если комок не разбивается даже молотком',
            en: 'If clods cannot break even with a hammer',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Yopishmasdan uvalanadigan holat eng sifatli maydalash va minimal energiya sarfini beradi.',
          ru: 'Рассыпающийся без налипания комок свидетельствует о физической спелости.',
          en: 'Crumbling without smearing indicates optimal workability and minimal draft resistance.',
        },
      },
      {
        id: 't6q2',
        question: {
          uz: 'Qaysi agregat tuproq qatlamini ag‘darmasdan chuqur yumshatadi?',
          ru: 'Какое орудие глубоко рыхлит почву без оборота пласта?',
          en: 'Which implement loosens deep soil layers without inverting the topsoil?',
        },
        options: [
          { uz: 'Chizel-kultivator (chuqur yumshatkich)', ru: 'Чизель-культиватор (глубокорыхлитель)', en: 'Chisel plow / subsoiler' },
          { uz: 'Tekislovchi mola', ru: 'Выравнивающая мала', en: 'Smoothing drag' },
          { uz: 'Urug‘ sepgich', ru: 'Сеялка', en: 'Seed drill' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Chizel tuproqning pastki zichlangan "shudgor tagi" qatlamini ag‘darmasdan yorib beradi.',
          ru: 'Чизель разрушает плужную подошву без выноса нижних слоёв на поверхность.',
          en: 'Chiseling fractures the compacted plow pan without bringing subsoil salts up.',
        },
      },
      {
        id: 't6q3',
        question: {
          uz: 'Asosiy ishlov berish chuqurligi odatda qancha bo‘ladi?',
          ru: 'Какова стандартная глубина основной обработки почвы?',
          en: 'What is the typical depth of primary soil tillage?',
        },
        options: [
          { uz: '25–35 sm', ru: '25–35 см', en: '25–35 cm' },
          { uz: '2–3 sm', ru: '2–3 см', en: '2–3 cm' },
          { uz: '90–100 sm', ru: '90–100 см', en: '90–100 cm' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Asosiy shudgorlash ekinlarning ildiz tizimi rivojlanadigan 25–35 sm qatlamni qamraydi.',
          ru: 'Основная вспашка охватывает пахотный слой глубиной 25–35 см.',
          en: 'Primary tillage covers the 25–35 cm root-bed horizon.',
        },
      },
    ],
  },
  {
    id: 7,
    slug: 'yerga-ishlov-maqsadi',
    moduleGroup: 'tillage_sowing',
    durationMinutes: 16,
    maxXP: 240,
    title: {
      uz: 'Yerga ishlov berishning maqsadi va vazifalari',
      ru: 'Цели и задачи обработки почвы',
      en: 'Goals and Functions of Soil Tillage',
    },
    shortTitle: {
      uz: 'Ishlov berish vazifalari',
      ru: 'Задачи обработки',
      en: 'Tillage Functions',
    },
    workplaceRole: {
      uz: 'Dala brigadiri · Jizzax g‘alla va dukkakli ekinlar xo‘jaligi',
      ru: 'Бригадир поля · Джизакское зерновое хозяйство',
      en: 'Field Supervisor · Jizzakh Grain & Legume Farm',
    },
    fieldLocation: {
      uz: 'Jizzax viloyati, 60 gektar kuzgi shudgor maydoni',
      ru: 'Джизакская область, 60 га зяблевой вспашки',
      en: 'Jizzakh Region, 60 ha fall-plowed field',
    },
    realSituation: {
      uz: 'Bahorda dalada bir yillik begona o‘tlar unib chiqa boshladi va tuproq usti qotib nam bug‘lanmoqda. Qaysi ishlov berish vazifasini zudlik bilan bajarish kerak?',
      ru: 'Весной появились всходы однолетних сорняков, а поверхность подсохла и испаряет влагу. Какую задачу обработки нужно выполнить срочно?',
      en: 'In spring, annual weeds are emerging and topsoil crusting accelerates moisture evaporation. Which tillage function is urgently required?',
    },
    objective: {
      uz: 'Haydash, ikki qavatli shudgorlash, kultivatsiya va mola bosishning aniq vazifalarini (begona o‘t, nam saqlash, o‘g‘it ko‘mish) o‘zlashtirish.',
      ru: 'Освоить конкретные задачи вспашки, двухъярусной обработки, культивации и прикатывания.',
      en: 'Master the distinct functions of plowing, two-tier plowing, cultivation, and rolling.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Yerga ishlov berishning 5 asosiy vazifasi',
          ru: '5 главных задач обработки почвы',
          en: '5 Core Functions of Tillage',
        },
        summary: {
          uz: '1) Haydalma qatlamni yumshatib suv-havo rejimini yaxshilash; 2) Begona o‘t urug‘lari va ildizpoyalarini yo‘qotish; 3) Organik/mineral o‘g‘itlar va o‘simlik qoldiqlarini ko‘mish; 4) Zararkunanda qishlovchi uyalarini buzish; 5) Ekish uchun tekis urug‘lik o‘rni yaratish.',
          ru: '1) Рыхление для улучшения водно-воздушного режима; 2) Уничтожение сорняков; 3) Заделка удобрений и пожнивных остатков; 4) Борьба с вредителями; 5) Создание выровненного семенного ложа.',
          en: '1) Loosening soil for water-air balance; 2) Controlling weeds; 3) Incorporating residues and fertilizers; 4) Disrupting overwintering pests; 5) Preparing an even seedbed.',
        },
        fieldNorm: {
          uz: 'Ikki qavatli plug begona o‘t urug‘larini 25–30 sm chuqurlikka ko‘mib, unishini 70% kamaytiradi.',
          ru: 'Двухъярусная вспашка заделывает семена сорняков на 25–30 см, снижая засорённость на 70%.',
          en: 'Two-tier plowing buries weed seeds 25–30 cm deep, cutting weed emergence by 70%.',
        },
      },
      {
        heading: {
          uz: 'Minimal va nol (No-Till) ishlov berish',
          ru: 'Минимальная и нулевая (No-Till) обработка',
          en: 'Minimum & Conservation Tillage',
        },
        summary: {
          uz: 'Eroziyaga moyil yoki namlik tanqis hududlarda ortiqcha ag‘darish kamaytirilib, o‘simlik qoldiqlari (mulcha) ustida ekish qo‘llaniladi.',
          ru: 'На эрозионных и засушливых землях сокращают число проходов техники, оставляя растительную мульчу на поверхности.',
          en: 'On erosion-prone or dry soils, passes are minimized to preserve surface residue mulch.',
        },
        fieldNorm: {
          uz: 'Traktor o‘tishini 1 marta qisqartirish tuproq zichlanishini va yoqilg‘ini 12–15% tejaydi.',
          ru: 'Сокращение одного прохода техники экономит 12–15% топлива и снижает уплотнение.',
          en: 'Eliminating one machinery pass cuts fuel use and soil compaction by 12–15%.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: 'Kultivatsiya chuqurligini tanlash',
        ru: 'Выбор глубины предпосевной культивации',
        en: 'Selecting Pre-Sowing Cultivation Depth',
      },
      scenario: {
        uz: 'G‘o‘za urug‘i 4–5 sm chuqurlikka ekilishi rejalashtirilgan. Urug‘ tagida zich qatlam qolishi va namlik saqlanishi uchun kultivatsiya ekish chuqurligidan 1–2 sm chuqurroq qilinadi.',
        ru: 'Посев семян планируется на глубину 4–5 см. Предпосевная культивация проводится на 1–2 см глубже заделки семян.',
        en: 'Seed sowing is planned at 4–5 cm depth. Pre-sowing cultivation should run 1–2 cm deeper than seed placement.',
      },
      prompt: {
        uz: 'Ekish oldi kultivatsiyasi chuqurligini (sm) belgilang:',
        ru: 'Укажите глубину предпосевной культивации (см):',
        en: 'Set the pre-sowing cultivation depth (cm):',
      },
      unit: 'sm',
      targetValue: 6,
      tolerance: 1,
      hint: {
        uz: '4.5 sm + 1.5 sm ≈ 6 sm (5–7 sm oraliqda).',
        ru: '4.5 см + 1.5 см ≈ 6 см (в пределах 5–7 см).',
        en: '4.5 cm + 1.5 cm ≈ 6 cm (within 5–7 cm).',
      },
      formulaLabel: 'H_kult = H_ekish + 1.5',
      min: 2,
      max: 25,
      step: 1,
      defaultVal: 12,
    },
    recommendedGame: 'field_quest',
    gameObjective: {
      uz: 'Daladagi begona o‘t va nam bug‘lanishi muammosini to‘g‘ri agregat tanlab hal qiling.',
      ru: 'Решите проблему сорняков и испарения влаги правильным подбором обработки.',
      en: 'Solve weed emergence and evaporation issues by choosing the right tillage pass.',
    },
    quiz: [
      {
        id: 't7q1',
        question: {
          uz: 'Ikki qavatli plug bilan shudgorlashning asosiy afzalligi nimada?',
          ru: 'В чём главное преимущество двухъярусной вспашки?',
          en: 'What is the main advantage of two-tier plowing?',
        },
        options: [
          {
            uz: 'Yuqori qatlamdagi begona o‘t urug‘lari va zararkunandalarni chuqurga ko‘madi',
            ru: 'Глубоко заделывает семена сорняков и вредителей из верхнего слоя',
            en: 'Buries surface weed seeds and pests deep into the lower horizon',
          },
          {
            uz: 'Faqat 2 sm chuqurlikda ishlaydi',
            ru: 'Работает только на глубине 2 см',
            en: 'Works only at 2 cm depth',
          },
          {
            uz: 'Sug‘orish kanallarini qaziydi',
            ru: 'Роет оросительные каналы',
            en: 'Excavates irrigation canals',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Ikki qavatli plug ustki qatlamni (0–15 sm) pastga, pastki unumdor qatlamni yuqoriga almashtiradi.',
          ru: 'Двухъярусный плуг перемещает верхний засорённый слой вглубь борозды.',
          en: 'Two-tier plowing buries the weed-infested upper layer while preserving soil structure.',
        },
      },
      {
        id: 't7q2',
        question: {
          uz: 'Erta bahorda boronalash nima uchun o‘tkaziladi?',
          ru: 'Для чего проводят ранневесеннее боронование?',
          en: 'Why is early spring harrowing performed?',
        },
        options: [
          {
            uz: 'Qishki namni berkitish (kapillyarlarni uzish) va yerni tekislash uchun',
            ru: 'Для закрытия влаги (разрушения капилляров) и выравнивания поверхности',
            en: 'To conserve winter moisture by breaking surface capillaries and leveling',
          },
          {
            uz: 'Tuproqni 40 sm ag‘darish uchun',
            ru: 'Для оборота пласта на 40 см',
            en: 'To invert soil 40 cm deep',
          },
          {
            uz: 'Hosilni yig‘ib olish uchun',
            ru: 'Для уборки урожая',
            en: 'For crop harvesting',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Boronalash tuproq ustida yumshoq qatlam hosil qilib nam bug‘lanishini to‘xtatadi.',
          ru: 'Рыхлый поверхностный слой прерывает капиллярный подъём и испарение влаги.',
          en: 'Harrowing creates a loose surface mulch that interrupts capillary evaporation.',
        },
      },
      {
        id: 't7q3',
        question: {
          uz: 'Ekish oldidan mola bosishning vazifasi nima?',
          ru: 'Какова задача предпосевного малования (прикатывания)?',
          en: 'What is the purpose of pre-sowing smoothing/rolling?',
        },
        options: [
          {
            uz: 'Urug‘larning bir tekis chuqurlikka tushishi va nam bilan kontaktini ta’minlash',
            ru: 'Выравнивание поля и обеспечение контакта семян с влажным слоем',
            en: 'Leveling the bed for uniform sowing depth and seed-to-moisture contact',
          },
          {
            uz: 'Tuproqni suv o‘tkazmaydigan qilish',
            ru: 'Сделать почву водонепроницаемой',
            en: 'Making soil impermeable to water',
          },
          {
            uz: 'O‘g‘itlarni yuvib yuborish',
            ru: 'Вымывание удобрений',
            en: 'Leaching fertilizers away',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Tekis va me’yorida zichlangan urug‘lik o‘rni qiyg‘och unib chiqishni ta’minlaydi.',
          ru: 'Выровненное ложе гарантирует дружные всходы на заданной глубине.',
          en: 'A level, gently firmed seedbed ensures uniform emergence.',
        },
      },
    ],
  },
  {
    id: 8,
    slug: 'harorat-va-namlik-aniqlash',
    moduleGroup: 'tillage_sowing',
    durationMinutes: 18,
    maxXP: 260,
    title: {
      uz: 'Tuproqning haydalma qatlam harorati va namligini aniqlash',
      ru: 'Определение температуры и влажности пахотного слоя почвы',
      en: 'Measuring Plow-Layer Soil Temperature and Moisture',
    },
    shortTitle: {
      uz: 'Harorat va namlik',
      ru: 'Температура и влажность',
      en: 'Temp & Moisture',
    },
    workplaceRole: {
      uz: 'Laborant-agronom · Andijon dala meteostansiyasi',
      ru: 'Агроном-лаборант · Андижанская полевая станция',
      en: 'Field Lab Agronomist · Andijan Field Station',
    },
    fieldLocation: {
      uz: 'Andijon viloyati, bahorgi ekishga tayyorlanayotgan dala',
      ru: 'Андижанская область, поле перед весенним севом',
      en: 'Andijan Region, pre-sowing spring field',
    },
    realSituation: {
      uz: 'Aprel oyining boshida havo +18°C issiq, lekin 10 sm chuqurlikdagi tuproq harorati +9°C va namligi 88% CHNS. Chigit ekishni boshlash mumkinmi?',
      ru: 'В начале апреля воздух +18°C, но почва на глубине 10 см лишь +9°C при влажности 88% ППВ. Можно ли начинать сев хлопчатника?',
      en: 'In early April air is +18°C, but soil at 10 cm depth is only +9°C and 88% FC. Should cotton sowing start?',
    },
    objective: {
      uz: 'Termostat-tortish (gravimetrik) va tenziometrik namlik o‘lchash usullari hamda Savinov tuproq termometri ko‘rsatkichlarini hisoblash.',
      ru: 'Освоить термостатно-весовой и тензиометрический методы определения влажности и измерение температуры почвы.',
      en: 'Master oven-dry gravimetric and tensiometer moisture measurement plus soil thermometer diagnostics.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Namlikni aniqlash formulasi (Termostat-tortish usuli)',
          ru: 'Формула расчёта влажности (термостатно-весовой метод)',
          en: 'Gravimetric Soil Moisture Formula',
        },
        summary: {
          uz: 'Nam tuproq namunasi alyuminiy byuksga solinib tortiladi, so‘ng 105°C haroratda doimiy og‘irlikkacha quritiladi. Bug‘langan suv massasining quruq tuproq massasiga nisbati namlik foizini beradi.',
          ru: 'Образец почвы взвешивают до и после сушки в термостате при 105°C. Отношение массы испарившейся воды к сухой почве даёт влажность в процентах.',
          en: 'A moist soil sample is weighed, oven-dried at 105°C to constant mass, and moisture % is calculated relative to dry soil weight.',
        },
        keyFormula: 'W (%) = [(M_nam − M_quruq) / (M_quruq − M_byuks)] × 100',
        fieldNorm: {
          uz: 'G‘o‘za ekish uchun 10 sm chuqurlikdagi tuproq harorati barqaror +12…+14°C bo‘lishi shart.',
          ru: 'Для сева хлопчатника почва на глубине 10 см должна устойчиво прогреться до +12…+14°C.',
          en: 'Cotton sowing requires stable soil temperature of +12 to +14°C at 10 cm depth.',
        },
      },
      {
        heading: {
          uz: 'Ekspress asboblar: Tenziometr va TDR datchiklar',
          ru: 'Экспресс-приборы: тензиометры и датчики TDR',
          en: 'Field Sensors: Tensiometers & TDR Probes',
        },
        summary: {
          uz: 'Tenziometr tuproqdagi suvning so‘rish bosimini (kPa) o‘lchaydi: 10–30 kPa — namlik yetarli; 50–70 kPa — sug‘orish vaqti kelganini bildiradi.',
          ru: 'Тензиометр измеряет сосущую силу почвы (кПа): 10–30 кПа — норма; 50–70 кПа — сигнал к поливу.',
          en: 'Tensiometers measure soil water tension (kPa): 10–30 kPa indicates optimal moisture; 50–70 kPa signals irrigation.',
        },
        fieldNorm: {
          uz: 'Tuproq harorati ertalab soat 08:00 da o‘lchanadi (Savinov termometri).',
          ru: 'Температуру почвы измеряют в 08:00 утра на глубине заделки семян.',
          en: 'Field soil temperature is measured at 08:00 AM at sowing depth.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: 'Laboratoriya byuksi bo‘yicha tuproq namligini hisoblash',
        ru: 'Расчёт влажности почвы по весу бюкса',
        en: 'Calculate Gravimetric Soil Moisture (%)',
      },
      scenario: {
        uz: 'Bo‘sh byuks massasi = 20 g. Nam tuproqli byuks = 80 g. 105°C da quritilgan tuproqli byuks = 70 g.',
        ru: 'Масса пустого бюкса = 20 г. С влажной почвой = 80 г. После сушки при 105°C = 70 г.',
        en: 'Empty tin = 20 g. With moist soil = 80 g. After oven-drying at 105°C = 70 g.',
      },
      prompt: {
        uz: 'Suv massasi 10 g, quruq tuproq 50 g. Mutlaq namlikni (%) aniqlang:',
        ru: 'Масса воды 10 г, сухой почвы 50 г. Определите влажность (%):',
        en: 'Water mass is 10 g, dry soil is 50 g. Calculate moisture (%):',
      },
      unit: '%',
      targetValue: 20,
      tolerance: 0.5,
      hint: {
        uz: 'W = (80 − 70) / (70 − 20) × 100 = (10 / 50) × 100 = 20%.',
        ru: 'W = (80 − 70) / (70 − 20) × 100 = (10 / 50) × 100 = 20%.',
        en: 'W = (80 − 70) / (70 − 20) × 100 = (10 / 50) × 100 = 20%.',
      },
      formulaLabel: 'W = (10 / 50) × 100',
      min: 5,
      max: 40,
      step: 1,
      defaultVal: 15,
    },
    recommendedGame: 'moisture_balance',
    gameObjective: {
      uz: 'Harorat va namlik ko‘rsatkichlariga asoslanib sug‘orish va yumshatishni boshqaring.',
      ru: 'Управляйте поливом и рыхлением на основе показаний температуры и влажности.',
      en: 'Regulate irrigation and aeration based on soil temperature and moisture readings.',
    },
    quiz: [
      {
        id: 't8q1',
        question: {
          uz: 'Termostat-tortish usulida tuproq namunasi necha gradusda quritiladi?',
          ru: 'При какой температуре сушат почву в термостатно-весовом методе?',
          en: 'At what temperature are soil samples dried in the gravimetric method?',
        },
        options: [
          { uz: '105°C da doimiy og‘irlikkacha', ru: 'При 105°C до постоянной массы', en: '105°C to constant dry weight' },
          { uz: '25°C xona haroratida', ru: 'При 25°C в комнате', en: '25°C at room temperature' },
          { uz: '500°C mufel pechida', ru: 'При 500°C в муфельной печи', en: '500°C in a muffle furnace' },
        ],
        correctIndex: 0,
        explanation: {
          uz: '105°C harorat organik moddani kuydirmasdan barcha erkin suvni bug‘latadi.',
          ru: 'При 105°C испаряется влага, но не сгорает органический гумус.',
          en: '105°C evaporates water completely without combusting organic humus.',
        },
      },
      {
        id: 't8q2',
        question: {
          uz: 'Tenziometr ko‘rsatkichi 65 kPa ga ko‘tarilsa, bu nimani bildiradi?',
          ru: 'О чём сигнализирует показание тензиометра 65 кПа?',
          en: 'What does a tensiometer reading of 65 kPa indicate?',
        },
        options: [
          {
            uz: 'Tuproq quriydi, ildiz suv tortishga qiynalmoqda — sug‘orish kerak',
            ru: 'Почва подсыхает, корням трудно впитывать воду — пора поливать',
            en: 'Soil is drying out and root tension is high — irrigation needed',
          },
          {
            uz: 'Dalada suv toshqini bor',
            ru: 'Поле полностью затоплено',
            en: 'The field is flooded',
          },
          {
            uz: 'Tuproq muzlab qolgan',
            ru: 'Почва промёрзла',
            en: 'Soil is frozen',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'kPa qiymati qancha katta bo‘lsa, tuproq suvni shuncha qattiq ushlab turadi (qurg‘oqchilik).',
          ru: 'Чем выше давление в кПа, тем суше почва и труднее корням извлечь влагу.',
          en: 'Higher kPa tension means drier soil and greater difficulty for root water uptake.',
        },
      },
      {
        id: 't8q3',
        question: {
          uz: '10 sm chuqurlikda tuproq harorati +9°C bo‘lganda chigit ekilsa nima bo‘ladi?',
          ru: 'Что произойдёт при посеве семян хлопчатника в почву с температурой +9°C?',
          en: 'What happens if cotton is sown when 10 cm soil temperature is +9°C?',
        },
        options: [
          {
            uz: 'Urug‘ chirib ketadi yoki juda siyrak va nimjon unib chiqadi',
            ru: 'Семена загнивают или дают изреженные, слабые всходы',
            en: 'Seeds rot or emerge poorly with weak seedlings',
          },
          {
            uz: 'Hosil 2 barobar ko‘payadi',
            ru: 'Урожай удвоится',
            en: 'Yield doubles',
          },
          {
            uz: 'Chigit 1 kunda unib chiqadi',
            ru: 'Всходы появятся за 1 день',
            en: 'Emergence happens in 1 day',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Issiqsevar chigit uchun biologik minimum +12…+14°C hisoblanadi.',
          ru: 'Для теплолюбивого хлопчатника биологический минимум составляет +12…+14°C.',
          en: 'Warm-season cotton requires at least +12 to +14°C for healthy germination.',
        },
      },
    ],
  },
  {
    id: 9,
    slug: 'ekish-muddatlari-chuqurligi',
    moduleGroup: 'tillage_sowing',
    durationMinutes: 17,
    maxXP: 250,
    title: {
      uz: 'Ekish muddatlari va ekish chuqurligini belgilash',
      ru: 'Сроки посева и определение глубины заделки семян',
      en: 'Determining Sowing Dates and Seed Placement Depth',
    },
    shortTitle: {
      uz: 'Ekish muddati va chuqurlik',
      ru: 'Сроки и глубина посева',
      en: 'Sowing Date & Depth',
    },
    workplaceRole: {
      uz: 'Urug‘chilik agronomi · Namangan intensiv dehqonchilik xo‘jaligi',
      ru: 'Агроном-семеновод · Наманганское хозяйство',
      en: 'Seed Agronomist · Namangan Intensive Farm',
    },
    fieldLocation: {
      uz: 'Namangan viloyati, qumoq va qumloq tuproqli maydon',
      ru: 'Наманганская область, суглинистый и супесчаный участок',
      en: 'Namangan Region, loam and sandy-loam fields',
    },
    realSituation: {
      uz: 'Yengil qumloq tuproqda ustki 3 sm qatlam shamolda tez qurib qolmoqda. Agar makkajo‘xori urug‘i 3 sm ga ekilsa unmay qoladi. Qanday chuqurlikni tanlaysiz?',
      ru: 'На лёгкой супесчаной почве верхние 3 см быстро пересыхают. На какую глубину заделать семена кукурузы для дружных всходов?',
      en: 'On light sandy-loam soil, the top 3 cm dries rapidly in wind. What sowing depth ensures uniform maize emergence?',
    },
    objective: {
      uz: 'Sovuqqa chidamli va issiqsevar ekinlarning ekish muddatlarini hamda urug‘ kattaligi va tuproq turiga qarab ekish chuqurligini belgilash.',
      ru: 'Определять сроки посева холодостойких и теплолюбивых культур, а также глубину заделки в зависимости от типа почвы и размера семян.',
      en: 'Select sowing windows for cool/warm crops and calibrate sowing depth by seed size and soil texture.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Ekinlarning biologik ekish muddatlari',
          ru: 'Биологические сроки посева культур',
          en: 'Crop Sowing Windows by Thermal Group',
        },
        summary: {
          uz: 'Erta bahorgi sovuqqa chidamli ekinlar (arpa, no‘xat, sabzi) tuproq +4…+6°C da; o‘rta muddatdagilar (kungaboqar) +8…+10°C da; issiqsevarlar (chigit, makkajo‘xori, qovun) +12…+15°C da ekiladi.',
          ru: 'Холодостойкие культуры (ячмень, горох) сеют при +4…+6°C, средние (подсолнечник) при +8…+10°C, теплолюбивые (хлопчатник, кукуруза) при +12…+15°C.',
          en: 'Cool-season crops (barley, peas) sow at +4–6°C; moderate crops at +8–10°C; warm-season crops (cotton, maize) at +12–15°C.',
        },
        fieldNorm: {
          uz: 'Kechikkan ekish har 10 kunda hosilni 8–12% ga kamaytiradi.',
          ru: 'Запоздалый посев каждые 10 дней снижает урожайность на 8–12%.',
          en: 'Delayed sowing reduces potential yield by 8–12% per 10-day delay.',
        },
      },
      {
        heading: {
          uz: 'Ekish chuqurligi qoidasi',
          ru: 'Правило глубины заделки семян',
          en: 'Sowing Depth Calibration Rule',
        },
        summary: {
          uz: 'Mayda urug‘lar (beda, sabzi) 1.5–3 sm; o‘rtacha (bug‘doy, chigit) 4–5 sm; yirik urug‘lar (makkajo‘xori, loviya) 6–8 sm chuqurlikka ekiladi. Yengil tuproqda 1–2 sm chuqurroq, og‘ir tuproqda 1 sm sayozroq ekiladi.',
          ru: 'Мелкие семена (люцерна) — 1.5–3 см, средние (пшеница, хлопчатник) — 4–5 см, крупные (кукуруза) — 6–8 см. На лёгких почвах заделывают на 1–2 см глубже.',
          en: 'Small seeds (alfalfa) 1.5–3 cm; medium (wheat, cotton) 4–5 cm; large (maize) 6–8 cm. Sow 1–2 cm deeper on light sandy soils, shallower on heavy clay.',
        },
        keyFormula: 'Chuqurlik ≈ Urug‘ enidan 3–5× (yengil yerda +1.5 sm)',
        fieldNorm: {
          uz: 'Urug‘ albatta nam tuproq qatlamiga tushishi kerak.',
          ru: 'Семена обязательно должны лечь во влажный слой почвы.',
          en: 'Seeds must always be placed into the moist soil horizon.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: 'Yengil tuproqda makkajo‘xori ekish chuqurligini sozlash',
        ru: 'Настройка глубины посева кукурузы на лёгкой почве',
        en: 'Calibrating Maize Sowing Depth on Light Soil',
      },
      scenario: {
        uz: 'Makkajo‘xorining standart chuqurligi 6 sm. Dala yengil qumloq va ustki qatlam tez quriydi (+1.5 sm tuzatish).',
        ru: 'Стандарт для кукурузы — 6 см. Почва лёгкая супесчаная, верхний слой подсыхает (поправка +1.5 см).',
        en: 'Standard maize depth is 6 cm. Soil is light sandy-loam with drying surface (+1.5 cm adjustment).',
      },
      prompt: {
        uz: 'Siyalkaning ekish chuqurligini (sm) belgilang:',
        ru: 'Установите глубину заделки сошников сеялки (см):',
        en: 'Set the planter coulter depth (cm):',
      },
      unit: 'sm',
      targetValue: 7.5,
      tolerance: 0.6,
      hint: {
        uz: '6 sm + 1.5 sm = 7.5 sm (7–8 sm oraliqda).',
        ru: '6 см + 1.5 см = 7.5 см (в пределах 7–8 см).',
        en: '6 cm + 1.5 cm = 7.5 cm (between 7–8 cm).',
      },
      formulaLabel: 'H = 6.0 + 1.5',
      min: 2,
      max: 12,
      step: 0.5,
      defaultVal: 4,
    },
    recommendedGame: 'seed_lab',
    gameObjective: {
      uz: 'Ekish Me’yori Laboratoriyasida turli ekinlar uchun to‘g‘ri chuqurlikni tanlang.',
      ru: 'Подберите точную глубину посева для разных культур в Лаборатории высева.',
      en: 'Calibrate exact sowing depths for different crops in the Seeding Lab.',
    },
    quiz: [
      {
        id: 't9q1',
        question: {
          uz: 'Beda va sabzi kabi mayda urug‘li ekinlar necha sm chuqurlikka ekiladi?',
          ru: 'На какую глубину высевают мелкосеменные культуры (люцерна, морковь)?',
          en: 'How deep are small-seeded crops like alfalfa and carrot sown?',
        },
        options: [
          { uz: '1.5–3 sm', ru: '1.5–3 см', en: '1.5–3 cm' },
          { uz: '8–10 sm', ru: '8–10 см', en: '8–10 cm' },
          { uz: '15–20 sm', ru: '15–20 см', en: '15–20 cm' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Mayda urug‘da oziq zaxirasi kam bo‘lgani uchun chuqurdan yer betiga chiqa olmaydi.',
          ru: 'У мелких семян мало запаса питательных веществ, чтобы пробиться с большой глубины.',
          en: 'Small seeds lack enough energy reserves to emerge from deep placement.',
        },
      },
      {
        id: 't9q2',
        question: {
          uz: 'Og‘ir loy tuproqda ekish chuqurligi odatdagidan qanday o‘zgartiriladi?',
          ru: 'Как корректируют глубину посева на тяжёлых глинистых почвах?',
          en: 'How is sowing depth adjusted on heavy clay soils?',
        },
        options: [
          { uz: '1–1.5 sm sayozroq ekiladi', ru: 'Заделывают на 1–1.5 см мельче', en: 'Sown 1–1.5 cm shallower' },
          { uz: '5 sm chuqurroq ekiladi', ru: 'Заделывают на 5 см глубже', en: 'Sown 5 cm deeper' },
          { uz: 'Umuman ko‘milmaydi', ru: 'Оставляют на поверхности', en: 'Left uncovered on surface' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Og‘ir tuproqda nam yuqoriroqda saqlanadi va kislorod kamroq bo‘lgani uchun sayozroq ekiladi.',
          ru: 'В тяжёлых почвах влага ближе к поверхности, но меньше воздуха, поэтому сеют мельче.',
          en: 'Heavy soils hold moisture near the surface and have less aeration, so shallower sowing aids emergence.',
        },
      },
      {
        id: 't9q3',
        question: {
          uz: 'Kuzgi bug‘doy uchun O‘zbekistonda eng maqbul ekish muddati qaysi?',
          ru: 'Какой период наиболее оптимален для посева озимой пшеницы в Узбекистане?',
          en: 'What is the optimal sowing window for winter wheat in Uzbekistan?',
        },
        options: [
          { uz: 'Oktyabr oyi (1–25 oktyabr)', ru: 'Октябрь (1–25 октября)', en: 'October (Oct 1–25)' },
          { uz: 'Iyul oyi o‘rtalari', ru: 'Середина июля', en: 'Mid-July' },
          { uz: 'Yanvar oyi', ru: 'Январь', en: 'January' },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Oktyabrda ekilgan bug‘doy qishgacha 3–4 ta poya chiqarib (tuplanib) qishga chidamli bo‘ladi.',
          ru: 'Посев в октябре позволяет пшенице раскуститься до наступления морозов.',
          en: 'October sowing allows wheat to tiller before winter frosts, maximizing survival.',
        },
      },
    ],
  },
  {
    id: 10,
    slug: 'urug-ekish-miqdori-sifati',
    moduleGroup: 'tillage_sowing',
    durationMinutes: 20,
    maxXP: 280,
    title: {
      uz: 'Urug‘ ekish miqdori va urug‘likning sifat ko‘rsatkichlari',
      ru: 'Норма высева и показатели качества семенного материала',
      en: 'Seeding Rate and Seed Quality Indicators',
    },
    shortTitle: {
      uz: 'Ekish miqdori va sifati',
      ru: 'Норма высева и качество',
      en: 'Seed Rate & Quality',
    },
    workplaceRole: {
      uz: 'Urug‘lik inspeksiyasi mutaxassisi · Surxondaryo g‘alla va paxta xo‘jaligi',
      ru: 'Инспектор по семеноводству · Сурхандарьинское хозяйство',
      en: 'Seed Quality Inspector · Surkhandarya Farm',
    },
    fieldLocation: {
      uz: 'Surxondaryo viloyati, 50 gektar urug‘lik uchastkasi',
      ru: 'Сурхандарьинская область, 50 га семенного участка',
      en: 'Surkhandarya Region, 50 ha seed multiplication plot',
    },
    realSituation: {
      uz: 'Ombordan keltirilgan bug‘doy urug‘ining tozaligi 96%, laboratoriya unuvchanligi 85%. Agar 100% sifatga mo‘ljallangan 200 kg/ga normani tuzatmasdan eksangiz, dala siyrak chiqadi! Haqiqiy ekish normasini hisoblang.',
      ru: 'Чистота семян пшеницы 96%, всхожесть 85%. Если высеять расчётные 200 кг/га без поправки на годность, всходы будут редкими! Рассчитайте фактическую норму.',
      en: 'Wheat seed lot purity is 96% and germination is 85%. Sowing the baseline 200 kg/ha unadjusted causes thin stands. Compute the adjusted seeding rate.',
    },
    objective: {
      uz: 'Urug‘likning tozaligi, unuvchanligi, xo‘jalik yaroqliligi (XY), 1000 dona urug‘ massasi va tuzatilgan ekish normasini hisoblash.',
      ru: 'Научиться рассчитывать чистоту, всхожесть, хозяйственную годность семян, массу 1000 зёрен и фактическую норму высева.',
      en: 'Calculate seed purity, germination, pure live seed (PLS) value, 1000-seed weight, and adjusted seeding rates.',
    },
    lessonBlocks: [
      {
        heading: {
          uz: 'Urug‘likning 4 asosiy sifat ko‘rsatkichi',
          ru: '4 главных показателя качества семян',
          en: '4 Key Seed Quality Metrics',
        },
        summary: {
          uz: '1) Tozalik (%) — sof urug‘ ulushi; 2) Unuvchanlik (%) — 7–10 kunda unib chiqadigan urug‘lar foizi; 3) Xo‘jalik yaroqliligi XY = (Tozalik × Unuvchanlik) / 100; 4) 1000 dona urug‘ massasi (g) — urug‘ning to‘liqligi.',
          ru: '1) Чистота (%); 2) Лабораторная всхожесть (%); 3) Хозяйственная годность ХГ = (Чистота × Всхожесть) / 100; 4) Масса 1000 семян (г).',
          en: '1) Purity (%); 2) Germination (%); 3) Pure Live Seed XY = (Purity × Germination) / 100; 4) 1000-seed weight (g).',
        },
        keyFormula: 'XY (%) = (Tozalik × Unuvchanlik) / 100',
        fieldNorm: {
          uz: '1-sinf g‘alla urug‘i uchun tozalik ≥ 99%, unuvchanlik ≥ 95% bo‘lishi kerak.',
          ru: 'Для семян пшеницы 1-го класса чистота ≥ 99%, всхожесть ≥ 95%.',
          en: 'Class-1 wheat seed requires ≥ 99% purity and ≥ 95% germination.',
        },
      },
      {
        heading: {
          uz: 'Haqiqiy (tuzatilgan) ekish normasini aniqlash',
          ru: 'Расчёт фактической (поправочной) нормы высева',
          en: 'Adjusted Field Seeding Rate Formula',
        },
        summary: {
          uz: 'Barcha urug‘lar 100% unib chiqmasligi sababli, bazaviy ekish miqdori xo‘jalik yaroqliligiga bo‘linib 100 ga ko‘paytiriladi.',
          ru: 'Чтобы компенсировать неполную годность семян, эталонную норму делят на хозяйственную годность и умножают на 100.',
          en: 'To ensure target plant density, divide the baseline pure-seed rate by Pure Live Seed % and multiply by 100.',
        },
        keyFormula: 'N_haqiqiy = (N_100% × 100) / XY',
        fieldNorm: {
          uz: '1000 dona bug‘doy urug‘i massasi o‘rtacha 38–45 gramm bo‘ladi.',
          ru: 'Масса 1000 зёрен пшеницы в среднем составляет 38–45 грамм.',
          en: '1,000-seed weight for wheat averages 38–45 grams.',
        },
      },
    ],
    practiceTask: {
      title: {
        uz: 'Xo‘jalik yaroqliligi (XY) va haqiqiy ekish normasini hisoblash',
        ru: 'Расчёт хозяйственной годности и фактической нормы высева',
        en: 'Pure Live Seed & Adjusted Seeding Rate',
      },
      scenario: {
        uz: 'Tozalik = 96%, Unuvchanlik = 85%. Xo‘jalik yaroqliligi XY = (96 × 85) / 100 = 81.6%. Bazaviy norma (100% XY uchun) = 200 kg/ga.',
        ru: 'Чистота = 96%, Всхожесть = 85%. Годность ХГ = (96 × 85) / 100 = 81.6%. Базовая норма = 200 кг/га.',
        en: 'Purity = 96%, Germination = 85%. PLS = (96 × 85) / 100 = 81.6%. Baseline rate = 200 kg/ha.',
      },
      prompt: {
        uz: 'Gektariga ekiladigan haqiqiy urug‘ normasini (kg/ga) belgilang (200 × 100 / 81.6):',
        ru: 'Укажите фактическую норму высева (кг/га) (200 × 100 / 81.6):',
        en: 'Select the adjusted field seeding rate (kg/ha) (200 × 100 / 81.6):',
      },
      unit: 'kg/ga',
      targetValue: 245,
      tolerance: 5,
      hint: {
        uz: '(200 × 100) / 81.6 ≈ 245.1 kg/ga.',
        ru: '(200 × 100) / 81.6 ≈ 245.1 кг/га.',
        en: '(200 × 100) / 81.6 ≈ 245.1 kg/ha.',
      },
      formulaLabel: 'N = (200 × 100) / 81.6',
      min: 180,
      max: 300,
      step: 1,
      defaultVal: 205,
    },
    recommendedGame: 'seed_lab',
    gameObjective: {
      uz: 'Ekish Me’yori Laboratoriyasida turli partiyalarning ekish normasini aniq hisoblang.',
      ru: 'Рассчитайте фактические нормы высева для разных партий семян в Лаборатории.',
      en: 'Calculate accurate seeding rates across seed lots in the Seeding Precision Lab.',
    },
    quiz: [
      {
        id: 't10q1',
        question: {
          uz: 'Urug‘likning xo‘jalik yaroqliligi (XY) qanday topiladi?',
          ru: 'Как рассчитывается хозяйственная годность семян (ХГ)?',
          en: 'How is Pure Live Seed (PLS) value calculated?',
        },
        options: [
          {
            uz: '(Tozalik × Unuvchanlik) / 100',
            ru: '(Чистота × Всхожесть) / 100',
            en: '(Purity × Germination) / 100',
          },
          {
            uz: 'Tozalik + Unuvchanlik',
            ru: 'Чистота + Всхожесть',
            en: 'Purity + Germination',
          },
          {
            uz: '1000 dona massa / Ekish chuqurligi',
            ru: 'Масса 1000 семян / Глубина посева',
            en: '1000-seed weight / Sowing depth',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Xo‘jalik yaroqliligi ikkala asosiy ko‘rsatkichning ko‘paytmasini 100 ga bo‘lish bilan aniqlanadi.',
          ru: 'Хозяйственная годность объединяет процент чистых и всхожих семян в партии.',
          en: 'Pure Live Seed combines both seed purity and germination percentage.',
        },
      },
      {
        id: 't10q2',
        question: {
          uz: 'Urug‘ unuvchanligi past bo‘lsa, ekish normasi qanday o‘zgaradi?',
          ru: 'Как изменяется норма высева при снижении всхожести семян?',
          en: 'How should seeding rate change if germination percentage is lower?',
        },
        options: [
          {
            uz: 'Ko‘paytiriladi (tuzatish koeffitsiyenti bilan oshiriladi)',
            ru: 'Увеличивается с учётом поправки на годность',
            en: 'Increased proportionally using the PLS adjustment formula',
          },
          {
            uz: 'Kamaytiriladi',
            ru: 'Уменьшается',
            en: 'Decreased',
          },
          {
            uz: 'O‘zgartirilmaydi',
            ru: 'Не меняется',
            en: 'Kept unchanged',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Gektarda kerakli ko‘chat sonini ta’minlash uchun normani oshirish shart.',
          ru: 'Чтобы получить заданную густоту стояния, физический вес высева увеличивают.',
          en: 'Higher gross seed weight is needed to achieve the target density of viable plants.',
        },
      },
      {
        id: 't10q3',
        question: {
          uz: '1000 dona urug‘ massasi nimani ko‘rsatadi?',
          ru: 'Что характеризует показатель массы 1000 семян?',
          en: 'What does 1,000-seed weight indicate?',
        },
        options: [
          {
            uz: 'Urug‘ning yirikligi, to‘liqligi va oziqa zaxirasini',
            ru: 'Крупность, выполненность и запас питательных веществ в семени',
            en: 'Seed size, plumpness, and internal nutrient reserves',
          },
          {
            uz: 'Tuproq namligini',
            ru: 'Влажность почвы',
            en: 'Soil moisture content',
          },
          {
            uz: 'Sug‘orish kanalining chuqurligini',
            ru: 'Глубину оросительного канала',
            en: 'Irrigation canal depth',
          },
        ],
        correctIndex: 0,
        explanation: {
          uz: 'Yirik va to‘liq urug‘lar baquvvat maysa beradi va noqulay sharoitga chidamli bo‘ladi.',
          ru: 'Крупные выполненные семена формируют более жизнеспособные всходы.',
          en: 'Heavier, plump seeds produce stronger seedlings with higher early vigor.',
        },
      },
    ],
  },
];
