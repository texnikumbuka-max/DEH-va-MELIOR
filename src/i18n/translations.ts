import { Language } from '../types/curriculum';

export interface TranslationDictionary {
  brand: string;
  nav: {
    home: string;
    map: string;
    games: string;
    teacher: string;
    results: string;
    startCta: string;
    menu: string;
    close: string;
  };
  toolbar: {
    language: string;
    themeLight: string;
    themeDark: string;
    projectorOn: string;
    projectorOff: string;
    xpLabel: string;
    starsLabel: string;
  };
  home: {
    kicker: string;
    heroTitle: string;
    heroSubtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
    kpiTopicsLabel: string;
    kpiTopicsValue: string;
    kpiXpLabel: string;
    kpiStarsLabel: string;
    kpiGamesLabel: string;
    kpiGamesValue: string;
    interactiveSimTitle: string;
    interactiveSimDesc: string;
    moistureLabel: string;
    tillageLabel: string;
    tempLabel: string;
    cropHealthLabel: string;
    statusOptimal: string;
    statusDry: string;
    statusWaterlogged: string;
    situationsHeading: string;
    situationsLead: string;
    flipPrompt: string;
    flipBackPrompt: string;
    openStation: string;
    routeHeading: string;
    routeLead: string;
    viewAllMap: string;
    arenaBannerTitle: string;
    arenaBannerDesc: string;
    arenaBannerBtn: string;
  };
  map: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterFoundations: string;
    filterSoilWater: string;
    filterTillageSowing: string;
    filterCompleted: string;
    stationPrefix: string;
    stationXpUnit: string;
    completedLabel: string;
    inProgressLabel: string;
    readyLabel: string;
    enterStation: string;
    continueStation: string;
    reviewStation: string;
    routeSummaryTitle: string;
    routeProgressLabel: string;
    nextRecommended: string;
    modules: {
      foundations: string;
      soil_water: string;
      tillage_sowing: string;
    };
  };
  workspace: {
    backToMap: string;
    tabs: {
      lesson: string;
      practice: string;
      game: string;
      test: string;
    };
    workplaceSituation: string;
    learningObjective: string;
    fieldNormLabel: string;
    markLessonDone: string;
    lessonCompleted: string;
    practiceTitle: string;
    practiceCheckBtn: string;
    practiceHintBtn: string;
    practiceSuccess: string;
    practiceTryAgain: string;
    gameTabTitle: string;
    openArenaBtn: string;
    completeGameBtn: string;
    quizTitle: string;
    quizSubmitBtn: string;
    quizRetryBtn: string;
    quizScoreLabel: string;
    quizPassed: string;
    quizNeedsReview: string;
    prevStation: string;
    nextStation: string;
  };
  games: {
    kicker: string;
    title: string;
    subtitle: string;
    bestScore: string;
    playNow: string;
    moistureGame: {
      title: string;
      desc: string;
      irrigationLabel: string;
      aerationLabel: string;
      drainageLabel: string;
      roundLabel: string;
      targetZone: string;
      applyBtn: string;
      nextRoundBtn: string;
      restartBtn: string;
      resultMsgGood: string;
      resultMsgAdjust: string;
    };
    seedGame: {
      title: string;
      desc: string;
      cropLabel: string;
      germinationLabel: string;
      purityLabel: string;
      depthLabel: string;
      calculateBtn: string;
      targetNorm: string;
      yourNorm: string;
      depthCheck: string;
    };
    questGame: {
      title: string;
      desc: string;
      caseLabel: string;
      chooseAction: string;
      nextCase: string;
      scoreLabel: string;
    };
    duetGame: {
      title: string;
      desc: string;
      movesLabel: string;
      matchedLabel: string;
      resetBtn: string;
      winTitle: string;
    };
  };
  teacher: {
    kicker: string;
    title: string;
    subtitle: string;
    projectorCardTitle: string;
    projectorCardDesc: string;
    projectorToggleOn: string;
    projectorToggleOff: string;
    pickerTitle: string;
    pickerDesc: string;
    spinBtn: string;
    selectedStation: string;
    openSelected: string;
    syllabusTitle: string;
    syllabusColNum: string;
    syllabusColTopic: string;
    syllabusColRole: string;
    syllabusColGame: string;
    syllabusColAction: string;
    demoControlsTitle: string;
    demoControlsDesc: string;
    fillDemoBtn: string;
    resetAllBtn: string;
    demoNotice: string;
  };
  results: {
    kicker: string;
    title: string;
    subtitle: string;
    totalXp: string;
    totalStars: string;
    completedStations: string;
    avgQuizScore: string;
    badgesTitle: string;
    breakdownTitle: string;
    lessonCol: string;
    practiceCol: string;
    gameCol: string;
    quizCol: string;
    starsCol: string;
    doneText: string;
    pendingText: string;
    printBtn: string;
    noProgressTitle: string;
    noProgressDesc: string;
    goMapBtn: string;
  };
  footer: {
    tagline: string;
    localNotice: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  uz: {
    brand: 'AgroSuv',
    nav: {
      home: 'Bosh sahifa',
      map: 'Mavzular xaritasi',
      games: "O'yinlar arenasi",
      teacher: "O'qituvchi xonasi",
      results: 'Natijalarim',
      startCta: 'Darsni boshlash',
      menu: 'Menyu',
      close: 'Yopish',
    },
    toolbar: {
      language: 'Til',
      themeLight: "Yorug'",
      themeDark: "Qorong'i",
      projectorOn: 'Proyektor: Yoqilgan',
      projectorOff: 'Proyektor rejimi',
      xpLabel: 'XP',
      starsLabel: 'Yulduz',
    },
    home: {
      kicker: "Texnikum 1-2 kurs · Ekinlarni sug'orish va dehqonchilik asoslari",
      heroTitle: "Daladan laboratoriyagacha: ekinlarni sug'orishni amaliyotda o'rganing",
      heroSubtitle:
        "Ro'yxatdan o'tishsiz ochiq o'quv platformasi. 10 ta kasbiy bekat, real dala vaziyatlari, suv-havo balansi simulyatorlari va metodik o'yinlar bilan texnikum darslarini jonli o'zlashtiring.",
      primaryBtn: 'Mavzular xaritasiga kirish',
      secondaryBtn: "O'yinlar arenasini sinash",
      kpiTopicsLabel: "O'quv bekatlari",
      kpiTopicsValue: '10 mavzu',
      kpiXpLabel: "To'plangan ball",
      kpiStarsLabel: 'Olingan yulduzlar',
      kpiGamesLabel: "Metodik o'yinlar",
      kpiGamesValue: '4 laboratoriya',
      interactiveSimTitle: "Jonli dala kesimi: Tuproq namligi va ildiz zonasi",
      interactiveSimDesc:
        "Slayderlarni surib, sug'orish me'yori va yumshatish chuqurligi ekin holatiga qanday ta'sir qilishini kuzating.",
      moistureLabel: 'Tuproq namligi (CHNS)',
      tillageLabel: 'Haydalma qatlam chuqurligi',
      tempLabel: 'Tuproq harorati',
      cropHealthLabel: 'Ekin vegetatsiya holati',
      statusOptimal: "Maqbul suv-havo muvozanati",
      statusDry: "Suv tanqisligi xavfi — sug'orish zarur",
      statusWaterlogged: "Ortiqcha namlik — havo yetishmovchiligi",
      situationsHeading: 'Ishlab chiqarishdagi real vaziyatlar',
      situationsLead:
        "Har bir mavzu texnikum bitiruvchisi ish joyida duch keladigan haqiqiy agronomik topshiriq asosida qurilgan. Kartochkani aylantirib yechim yo'lini ko'ring.",
      flipPrompt: "Vaziyatni ko'rish",
      flipBackPrompt: "Orqaga qaytarish",
      openStation: 'Bekatga kirish',
      routeHeading: "10 bekatli o'quv marshruti",
      routeLead:
        "Dehqonchilik asoslaridan tortib urug'lik sifatini baholashgacha bo'lgan barcha darslar ketma-ketlikda joylashtirilgan.",
      viewAllMap: "To'liq xaritani ochish",
      arenaBannerTitle: "Mavzular zerikarli bo'lmasligi uchun: Agro-O'yinlar Arenasi",
      arenaBannerDesc:
        "Har bir mavzu bo'yicha suv-havo balansini boshqaring, ekish me'yorini hisoblang va dala muammolarini tezkor hal qiling.",
      arenaBannerBtn: "O'yinlarni boshlash",
    },
    map: {
      kicker: "O'quv marshruti · 10 ta bekat",
      title: "Ekinlarni sug'orish mavzular xaritasi",
      subtitle:
        "Istalgan bekatni tanlang. Har bir bekat Dars, Amaliy mashq, Metodik o'yin va Qisqa test bosqichlaridan iborat. Barcha natijalar qurilmangizda saqlanadi.",
      filterAll: 'Barchasi (10)',
      filterFoundations: 'Dehqonchilik va omillar',
      filterSoilWater: 'Tuproq va suv rejimi',
      filterTillageSowing: 'Ishlov berish va ekish',
      filterCompleted: 'Yakunlanganlar',
      stationPrefix: 'Bekat',
      stationXpUnit: 'XP',
      completedLabel: 'Yakunlandi',
      inProgressLabel: 'Jarayonda',
      readyLabel: 'Boshlashga tayyor',
      enterStation: 'Bekatni ochish',
      continueStation: 'Davom ettirish',
      reviewStation: 'Qayta ko‘rish',
      routeSummaryTitle: 'Marshrut holati',
      routeProgressLabel: 'Umumiy o‘zlashtirish',
      nextRecommended: 'Tavsiya etilgan navbatdagi bekat',
      modules: {
        foundations: '1-bo‘lim: Dehqonchilik va hayot omillari',
        soil_water: '2-bo‘lim: Tuproq unumdorligi va suv-havo rejimi',
        tillage_sowing: '3-bo‘lim: Yerga ishlov berish va ekish texnologiyasi',
      },
    },
    workspace: {
      backToMap: 'Mavzular xaritasiga qaytish',
      tabs: {
        lesson: 'Dars',
        practice: 'Mashq',
        game: "O'yin",
        test: 'Test',
      },
      workplaceSituation: 'Ishlab chiqarish vaziyati',
      learningObjective: "O'quv maqsadi",
      fieldNormLabel: 'Agrotexnik me’yor',
      markLessonDone: "Darsni o'zlashtirdim (+40 XP)",
      lessonCompleted: 'Dars o‘zlashtirildi',
      practiceTitle: 'Amaliy hisob-kitob topshirig‘i',
      practiceCheckBtn: 'Javobni tekshirish',
      practiceHintBtn: "Metodik ko'rsatma",
      practiceSuccess: "To'g'ri! Ishlab chiqarish me'yori aniq hisoblandi (+60 XP).",
      practiceTryAgain: "Qiymat agrotexnik oraliqdan chetda. Ko'rsatmani ochib qayta hisoblang.",
      gameTabTitle: "Mavzuga biriktirilgan metodik o'yin",
      openArenaBtn: "O'yinlar arenasida ochish",
      completeGameBtn: "O'yin natijasini saqlash (+80 XP)",
      quizTitle: 'Mavzu yuzasidan nazorat testi',
      quizSubmitBtn: 'Testni yakunlash',
      quizRetryBtn: 'Qayta topshirish',
      quizScoreLabel: 'Natija',
      quizPassed: "Ajoyib! Mavzu bo'yicha yulduzlar qo'shildi.",
      quizNeedsReview: "Kamida 2 ta to'g'ri javob kerak. Dars bo'limini qayta ko'rib chiqing.",
      prevStation: 'Oldingi bekat',
      nextStation: 'Keyingi bekat',
    },
    games: {
      kicker: 'Interaktiv metodika · 4 ta laboratoriya',
      title: "O'yinlar arenasi",
      subtitle:
        "Nazariy bilimlarni dala qarorlari orqali mustahkamlang. Har bir o'yin texnikum amaliyoti va real ishlab chiqarish me'yorlariga asoslangan.",
      bestScore: 'Eng yaxshi ball',
      playNow: "Laboratoriyani ochish",
      moistureGame: {
        title: 'Suv va Havo Muvozanati',
        desc: "Tuproq g'ovaklarida suv va havo nisbatini (60/40 muvozanat) ushlab turing. Sho'rlanish va botqoqlanishga yo'l qo'ymang.",
        irrigationLabel: "Sug'orish me'yori (m³/ga)",
        aerationLabel: "Chuqur yumshatish (sm)",
        drainageLabel: 'Zovur drenaj ochilishi (%)',
        roundLabel: 'Bosqich',
        targetZone: "Maqbul zona: Namlik 65–78%, Havo 22–35%",
        applyBtn: "Parametrlarni qo'llash",
        nextRoundBtn: 'Keyingi dala sharoiti',
        restartBtn: "Qaytadan boshlash",
        resultMsgGood: "A'lo! Ildiz zonasida kislorod va namlik muvozanati ta'minlandi.",
        resultMsgAdjust: "Muvozanat buzildi: sug'orish yoki yumshatishni qayta sozlang.",
      },
      seedGame: {
        title: "Ekish Me'yori Laboratoriyasi",
        desc: "Urug'likning unuvchanligi va tozaligiga qarab haqiqiy ekish normasini hamda ekish chuqurligini aniqlang.",
        cropLabel: 'Ekin turi',
        germinationLabel: 'Laboratoriya unuvchanligi (%)',
        purityLabel: 'Urug‘ tozaligi (%)',
        depthLabel: 'Ekish chuqurligi (sm)',
        calculateBtn: 'Tekshirish va ekish',
        targetNorm: "Tavsiya etilgan me'yor",
        yourNorm: 'Sizning hisobingiz',
        depthCheck: 'Chuqurlik bahosi',
      },
      questGame: {
        title: 'Agro-Vaziyatlar Kvesti',
        desc: "O'zbekiston fermer xo'jaliklaridagi favqulodda dala muammolariga to'g'ri agrotexnik yechim tanlang.",
        caseLabel: 'Ishlab chiqarish holati',
        chooseAction: 'Mutaxassis qarorini tanlang',
        nextCase: 'Keyingi vaziyat',
        scoreLabel: 'Kvest bali',
      },
      duetGame: {
        title: 'Tezkor Terminlar Dueti',
        desc: "3D kartalarni ochib, agrotexnik atamalar va ularning amaliy ta'riflarini juftlang.",
        movesLabel: 'Urinishlar',
        matchedLabel: 'Topilgan juftliklar',
        resetBtn: 'Kartalarni aralashtirish',
        winTitle: 'Barcha juftliklar topildi!',
      },
    },
    teacher: {
      kicker: "Metodik kabinet · Proyektor va dars boshqaruvi",
      title: "O'qituvchi xonasi",
      subtitle:
        "Dars jarayonida proyektor orqali namoyish qilish, talabalarni tasodifiy savolga chaqirish va 10 mavzuli taqvim-reja bilan ishlash paneli.",
      projectorCardTitle: 'Sinf proyektori rejimi',
      projectorCardDesc:
        "Katta auditoriya va proyektor ekrani uchun shrift o'lchami va kontrastni avtomatik oshiradi.",
      projectorToggleOn: "Proyektor rejimini o'chirish",
      projectorToggleOff: 'Proyektor rejimini yoqish',
      pickerTitle: 'Tasodifiy bekat va savol tanlagich',
      pickerDesc:
        "Dars boshida yoki yakunida guruhlar bilan tezkor savol-javob o'tkazish uchun bekatni aylantiring.",
      spinBtn: 'Bekatni tanlash',
      selectedStation: 'Tanlangan bekat',
      openSelected: 'Proyektorda ochish',
      syllabusTitle: "10 mavzuli kasbiy o'quv dasturi matritsasi",
      syllabusColNum: '№',
      syllabusColTopic: 'Mavzu nomi',
      syllabusColRole: 'Kasbiy rol / Vaziyat',
      syllabusColGame: "Biriktirilgan o'yin",
      syllabusColAction: 'Amal',
      demoControlsTitle: "Namoyish va saqlangan ma'lumotlar",
      demoControlsDesc:
        "Auditoriyada tayyor natijalarni ko'rsatish uchun namunaviy ballarni yuklashingiz yoki qurilma xotirasini tozalashingiz mumkin.",
      fillDemoBtn: 'Namunaviy natijalarni yuklash',
      resetAllBtn: 'Barcha natijalarni tozalash',
      demoNotice: "Barcha o'zgarishlar faqat joriy brauzerning localStorage xotirasida saqlanadi.",
    },
    results: {
      kicker: 'Shaxsiy natijalar · Qurilma xotirasi',
      title: 'Natijalarim va yutuqlar',
      subtitle:
        "Sizning XP ballaringiz, yulduzlaringiz va har bir bekat bo'yicha amaliy topshiriq natijalari jamlanmasi.",
      totalXp: 'Jami XP',
      totalStars: "To'plangan yulduzlar",
      completedStations: 'Yakunlangan bekatlar',
      avgQuizScore: "O'rtacha test natijasi",
      badgesTitle: 'Kasbiy nishonlar',
      breakdownTitle: "Bekatlar bo'yicha batafsil ko'rsatkich",
      lessonCol: 'Dars',
      practiceCol: 'Mashq',
      gameCol: "O'yin",
      quizCol: 'Test',
      starsCol: 'Yulduz',
      doneText: 'Bajarildi',
      pendingText: 'Kutilmoqda',
      printBtn: 'Natijani chop etish',
      noProgressTitle: "Hali natijalar qayd etilmagan",
      noProgressDesc: "Mavzular xaritasidan birinchi bekatni ochib XP va yulduzlarni yig'ishni boshlang.",
      goMapBtn: 'Mavzular xaritasiga o‘tish',
    },
    footer: {
      tagline: "AgroSuv — Texnikum talabalari uchun ekinlarni sug'orish va dehqonchilik asoslari o'quv portali.",
      localNotice: "Ro'yxatdan o'tish talab etilmaydi · Natijalar qurilmada saqlanadi",
    },
  },
  ru: {
    brand: 'AgroSuv',
    nav: {
      home: 'Главная',
      map: 'Карта тем',
      games: 'Арена игр',
      teacher: 'Кабинет педагога',
      results: 'Мои результаты',
      startCta: 'Начать урок',
      menu: 'Меню',
      close: 'Закрыть',
    },
    toolbar: {
      language: 'Язык',
      themeLight: 'Светлая',
      themeDark: 'Тёмная',
      projectorOn: 'Проектор: Вкл',
      projectorOff: 'Режим проектора',
      xpLabel: 'XP',
      starsLabel: 'Звёзды',
    },
    home: {
      kicker: 'Колледж 1–2 курс · Орошение культур и основы земледелия',
      heroTitle: 'От поля к лаборатории: изучайте орошение культур на практике',
      heroSubtitle:
        'Открытая учебная платформа без регистрации. 10 профессиональных станций, реальные производственные ситуации, симуляторы водно-воздушного баланса и методические игры.',
      primaryBtn: 'Открыть карту тем',
      secondaryBtn: 'Перейти в арену игр',
      kpiTopicsLabel: 'Учебные станции',
      kpiTopicsValue: '10 тем',
      kpiXpLabel: 'Набрано баллов',
      kpiStarsLabel: 'Получено звёзд',
      kpiGamesLabel: 'Методические игры',
      kpiGamesValue: '4 лаборатории',
      interactiveSimTitle: 'Живой разрез поля: влажность почвы и зона корней',
      interactiveSimDesc:
        'Двигайте ползунки и наблюдайте, как норма полива и глубина рыхления влияют на состояние растений.',
      moistureLabel: 'Влажность почвы (ППВ)',
      tillageLabel: 'Глубина пахотного слоя',
      tempLabel: 'Температура почвы',
      cropHealthLabel: 'Состояние вегетации',
      statusOptimal: 'Оптимальный водно-воздушный баланс',
      statusDry: 'Дефицит влаги — требуется полив',
      statusWaterlogged: 'Переувлажнение — нехватка воздуха',
      situationsHeading: 'Реальные производственные ситуации',
      situationsLead:
        'Каждая тема построена вокруг практической задачи, с которой выпускник колледжа сталкивается в поле. Переверните карточку, чтобы увидеть решение.',
      flipPrompt: 'Посмотреть ситуацию',
      flipBackPrompt: 'Вернуть назад',
      openStation: 'Открыть станцию',
      routeHeading: 'Учебный маршрут из 10 станций',
      routeLead:
        'Все темы от задач земледелия до оценки качества семян выстроены в логической последовательности.',
      viewAllMap: 'Открыть полную карту',
      arenaBannerTitle: 'Чтобы уроки не были скучными: Агро-Арена игр',
      arenaBannerDesc:
        'Управляйте балансом воды и воздуха, рассчитывайте норму высева и решайте полевые кейсы на время.',
      arenaBannerBtn: 'Запустить игры',
    },
    map: {
      kicker: 'Учебный маршрут · 10 станций',
      title: 'Карта тем по орошению культур',
      subtitle:
        'Выберите любую станцию. Внутри каждой: Урок, Практическое задание, Методическая игра и Тест. Прогресс сохраняется локально.',
      filterAll: 'Все (10)',
      filterFoundations: 'Земледелие и факторы',
      filterSoilWater: 'Почва и водный режим',
      filterTillageSowing: 'Обработка и посев',
      filterCompleted: 'Завершённые',
      stationPrefix: 'Станция',
      stationXpUnit: 'XP',
      completedLabel: 'Завершено',
      inProgressLabel: 'В процессе',
      readyLabel: 'Готово к старту',
      enterStation: 'Открыть станцию',
      continueStation: 'Продолжить',
      reviewStation: 'Повторить',
      routeSummaryTitle: 'Состояние маршрута',
      routeProgressLabel: 'Общее освоение',
      nextRecommended: 'Рекомендуемая станция',
      modules: {
        foundations: 'Раздел 1: Земледелие и факторы жизни растений',
        soil_water: 'Раздел 2: Плодородие почвы и водно-воздушный режим',
        tillage_sowing: 'Раздел 3: Обработка почвы и технология посева',
      },
    },
    workspace: {
      backToMap: 'Назад к карте тем',
      tabs: {
        lesson: 'Урок',
        practice: 'Практика',
        game: 'Игра',
        test: 'Тест',
      },
      workplaceSituation: 'Производственная ситуация',
      learningObjective: 'Учебная цель',
      fieldNormLabel: 'Агротехническая норма',
      markLessonDone: 'Урок усвоен (+40 XP)',
      lessonCompleted: 'Урок усвоен',
      practiceTitle: 'Практический расчёт',
      practiceCheckBtn: 'Проверить ответ',
      practiceHintBtn: 'Подсказка',
      practiceSuccess: 'Верно! Производственная норма рассчитана точно (+60 XP).',
      practiceTryAgain: 'Значение вне допустимого диапазона. Проверьте формулу в подсказке.',
      gameTabTitle: 'Методическая игра по теме',
      openArenaBtn: 'Открыть в арене игр',
      completeGameBtn: 'Сохранить результат игры (+80 XP)',
      quizTitle: 'Контрольный тест по теме',
      quizSubmitBtn: 'Завершить тест',
      quizRetryBtn: 'Пройти заново',
      quizScoreLabel: 'Результат',
      quizPassed: 'Отлично! Звёзды по теме начислены.',
      quizNeedsReview: 'Нужно минимум 2 правильных ответа. Повторите раздел урока.',
      prevStation: 'Предыдущая',
      nextStation: 'Следующая',
    },
    games: {
      kicker: 'Интерактивная методика · 4 лаборатории',
      title: 'Арена игр',
      subtitle:
        'Закрепляйте теорию через реальные полевые решения. Каждая игра основана на агротехнических нормах колледжа.',
      bestScore: 'Лучший счёт',
      playNow: 'Открыть лабораторию',
      moistureGame: {
        title: 'Баланс Воды и Воздуха',
        desc: 'Удерживайте соотношение воды и воздуха в порах почвы около 60/40, избегая засухи и переувлажнения.',
        irrigationLabel: 'Норма полива (м³/га)',
        aerationLabel: 'Глубина рыхления (см)',
        drainageLabel: 'Открытие дренажа (%)',
        roundLabel: 'Этап',
        targetZone: 'Цель: Влажность 65–78%, Воздух 22–35%',
        applyBtn: 'Применить параметры',
        nextRoundBtn: 'Следующее поле',
        restartBtn: 'Начать заново',
        resultMsgGood: 'Отлично! В зоне корней обеспечен баланс кислорода и влаги.',
        resultMsgAdjust: 'Баланс нарушен: скорректируйте полив или рыхление.',
      },
      seedGame: {
        title: 'Лаборатория Нормы Высева',
        desc: 'Рассчитайте фактическую норму высева с учётом хозяйственной годности и подберите глубину заделки семян.',
        cropLabel: 'Культура',
        germinationLabel: 'Всхожесть (%)',
        purityLabel: 'Чистота семян (%)',
        depthLabel: 'Глубина заделки (см)',
        calculateBtn: 'Проверить и посеять',
        targetNorm: 'Эталонная норма',
        yourNorm: 'Ваш расчёт',
        depthCheck: 'Оценка глубины',
      },
      questGame: {
        title: 'Агро-Квест Ситуаций',
        desc: 'Выбирайте верные агротехнические решения для реальных производственных ситуаций в хозяйствах.',
        caseLabel: 'Полевой кейс',
        chooseAction: 'Выберите решение специалиста',
        nextCase: 'Следующий кейс',
        scoreLabel: 'Очки квеста',
      },
      duetGame: {
        title: 'Дуэт Терминов',
        desc: 'Открывайте 3D-карточки и соединяйте агрономические термины с их точными определениями.',
        movesLabel: 'Ходы',
        matchedLabel: 'Найдено пар',
        resetBtn: 'Перемешать карты',
        winTitle: 'Все пары найдены!',
      },
    },
    teacher: {
      kicker: 'Методический кабинет · Проектор и управление уроком',
      title: 'Кабинет преподавателя',
      subtitle:
        'Панель для показа на проекторе в аудитории, случайного выбора темы для опроса и работы с матрицей из 10 тем.',
      projectorCardTitle: 'Режим аудиторного проектора',
      projectorCardDesc:
        'Увеличивает размер шрифта и контрастность для комфортного чтения с проектора в учебной аудитории.',
      projectorToggleOn: 'Выключить режим проектора',
      projectorToggleOff: 'Включить режим проектора',
      pickerTitle: 'Случайный выбор станции для опроса',
      pickerDesc:
        'Запустите выбор темы для устной разминки или группового задания в начале занятия.',
      spinBtn: 'Выбрать станцию',
      selectedStation: 'Выбранная станция',
      openSelected: 'Открыть на проекторе',
      syllabusTitle: 'Матрица учебной программы (10 тем)',
      syllabusColNum: '№',
      syllabusColTopic: 'Тема',
      syllabusColRole: 'Производственная роль',
      syllabusColGame: 'Связанная игра',
      syllabusColAction: 'Действие',
      demoControlsTitle: 'Демонстрация и локальная память',
      demoControlsDesc:
        'Загрузите демонстрационные результаты для презентации или очистите локальное хранилище устройства.',
      fillDemoBtn: 'Загрузить демо-результаты',
      resetAllBtn: 'Сбросить все результаты',
      demoNotice: 'Все изменения сохраняются только в localStorage текущего браузера.',
    },
    results: {
      kicker: 'Личная статистика · Память устройства',
      title: 'Мои результаты и достижения',
      subtitle:
        'Сводка ваших баллов XP, заработанных звёзд и выполнения практических заданий по всем 10 станциям.',
      totalXp: 'Всего XP',
      totalStars: 'Собрано звёзд',
      completedStations: 'Завершено станций',
      avgQuizScore: 'Средний балл тестов',
      badgesTitle: 'Профессиональные значки',
      breakdownTitle: 'Детализация по станциям',
      lessonCol: 'Урок',
      practiceCol: 'Практика',
      gameCol: 'Игра',
      quizCol: 'Тест',
      starsCol: 'Звёзды',
      doneText: 'Выполнено',
      pendingText: 'Ожидается',
      printBtn: 'Печать отчёта',
      noProgressTitle: 'Результаты пока не записаны',
      noProgressDesc: 'Откройте первую станцию на карте тем, чтобы начать собирать XP и звёзды.',
      goMapBtn: 'Перейти к карте тем',
    },
    footer: {
      tagline: 'AgroSuv — Учебный портал по орошению культур и основам земледелия для студентов колледжа.',
      localNotice: 'Регистрация не требуется · Результаты сохраняются локально',
    },
  },
  en: {
    brand: 'AgroSuv',
    nav: {
      home: 'Home',
      map: 'Topics Map',
      games: 'Games Arena',
      teacher: 'Teacher Room',
      results: 'My Results',
      startCta: 'Start Lesson',
      menu: 'Menu',
      close: 'Close',
    },
    toolbar: {
      language: 'Language',
      themeLight: 'Light',
      themeDark: 'Dark',
      projectorOn: 'Projector: On',
      projectorOff: 'Projector Mode',
      xpLabel: 'XP',
      starsLabel: 'Stars',
    },
    home: {
      kicker: 'Vocational College Year 1–2 · Crop Irrigation & Agronomy',
      heroTitle: 'From Field to Lab: Master Crop Irrigation in Real Practice',
      heroSubtitle:
        'Open learning platform with zero login barriers. Explore 10 vocational stations, real farm scenarios, soil water-air simulators, and interactive methodological games.',
      primaryBtn: 'Open Topics Map',
      secondaryBtn: 'Try Games Arena',
      kpiTopicsLabel: 'Learning Stations',
      kpiTopicsValue: '10 Topics',
      kpiXpLabel: 'Earned XP',
      kpiStarsLabel: 'Stars Collected',
      kpiGamesLabel: 'Methodological Games',
      kpiGamesValue: '4 Labs',
      interactiveSimTitle: 'Live Field Cross-Section: Soil Moisture & Root Zone',
      interactiveSimDesc:
        'Adjust irrigation rate and tillage depth sliders to observe how root-zone oxygen and moisture respond.',
      moistureLabel: 'Soil Moisture (FC)',
      tillageLabel: 'Plow Layer Depth',
      tempLabel: 'Soil Temperature',
      cropHealthLabel: 'Crop Vegetation Status',
      statusOptimal: 'Optimal Water-Air Equilibrium',
      statusDry: 'Moisture Deficit — Irrigation Needed',
      statusWaterlogged: 'Waterlogging Risk — Low Root Oxygen',
      situationsHeading: 'Real Workplace Situations',
      situationsLead:
        'Every topic is anchored in a real agronomic task vocational students face on farms. Flip any card to inspect the field solution.',
      flipPrompt: 'Inspect Case',
      flipBackPrompt: 'Flip Back',
      openStation: 'Open Station',
      routeHeading: '10-Station Learning Route',
      routeLead:
        'All syllabus modules from agronomy fundamentals to seed quality indicators are structured step by step.',
      viewAllMap: 'View Full Map',
      arenaBannerTitle: 'Engaging Vocational Practice: Agro-Games Arena',
      arenaBannerDesc:
        'Balance soil water and air pores, compute real seeding rates, and solve farm troubleshooting quests.',
      arenaBannerBtn: 'Launch Games',
    },
    map: {
      kicker: 'Learning Route · 10 Stations',
      title: 'Crop Irrigation Topics Map',
      subtitle:
        'Select any station along the canal route. Each station includes Lesson, Practice, Game, and Test tabs stored directly on your device.',
      filterAll: 'All (10)',
      filterFoundations: 'Agronomy & Factors',
      filterSoilWater: 'Soil & Water Regime',
      filterTillageSowing: 'Tillage & Sowing',
      filterCompleted: 'Completed',
      stationPrefix: 'Station',
      stationXpUnit: 'XP',
      completedLabel: 'Completed',
      inProgressLabel: 'In Progress',
      readyLabel: 'Ready to Start',
      enterStation: 'Open Station',
      continueStation: 'Continue',
      reviewStation: 'Review',
      routeSummaryTitle: 'Route Overview',
      routeProgressLabel: 'Overall Mastery',
      nextRecommended: 'Recommended Next Station',
      modules: {
        foundations: 'Module 1: Agronomy Goals & Plant Life Factors',
        soil_water: 'Module 2: Soil Fertility & Water-Air Regimes',
        tillage_sowing: 'Module 3: Soil Tillage & Precision Sowing',
      },
    },
    workspace: {
      backToMap: 'Back to Topics Map',
      tabs: {
        lesson: 'Lesson',
        practice: 'Practice',
        game: 'Game',
        test: 'Test',
      },
      workplaceSituation: 'Workplace Scenario',
      learningObjective: 'Learning Objective',
      fieldNormLabel: 'Agronomic Standard',
      markLessonDone: 'Complete Lesson (+40 XP)',
      lessonCompleted: 'Lesson Completed',
      practiceTitle: 'Practical Field Calculation',
      practiceCheckBtn: 'Check Answer',
      practiceHintBtn: 'Show Formula Hint',
      practiceSuccess: 'Correct! Field norm calculated accurately (+60 XP).',
      practiceTryAgain: 'Value is outside the agronomic tolerance. Check the formula hint.',
      gameTabTitle: 'Linked Methodological Game',
      openArenaBtn: 'Open in Games Arena',
      completeGameBtn: 'Save Game Score (+80 XP)',
      quizTitle: 'Station Diagnostic Quiz',
      quizSubmitBtn: 'Submit Quiz',
      quizRetryBtn: 'Retry Quiz',
      quizScoreLabel: 'Score',
      quizPassed: 'Well done! Topic stars awarded.',
      quizNeedsReview: 'At least 2 correct answers needed. Review the lesson tab.',
      prevStation: 'Previous Station',
      nextStation: 'Next Station',
    },
    games: {
      kicker: 'Interactive Pedagogy · 4 Labs',
      title: 'Games Arena',
      subtitle:
        'Reinforce theory through hands-on agronomic decisions calibrated to college field standards.',
      bestScore: 'Best Score',
      playNow: 'Open Lab',
      moistureGame: {
        title: 'Water & Air Equilibrium',
        desc: 'Maintain the 60/40 water-to-air pore balance in the root zone without drought stress or waterlogging.',
        irrigationLabel: 'Irrigation Rate (m³/ha)',
        aerationLabel: 'Loosening Depth (cm)',
        drainageLabel: 'Drainage Valve (%)',
        roundLabel: 'Stage',
        targetZone: 'Target Zone: Moisture 65–78%, Air 22–35%',
        applyBtn: 'Apply Field Settings',
        nextRoundBtn: 'Next Field Scenario',
        restartBtn: 'Restart Simulation',
        resultMsgGood: 'Optimal! Root zone oxygen and moisture are balanced.',
        resultMsgAdjust: 'Imbalance detected: adjust irrigation or loosening depth.',
      },
      seedGame: {
        title: 'Seeding Rate Precision Lab',
        desc: 'Compute adjusted seeding rates from germination and purity percentages, and select proper sowing depth.',
        cropLabel: 'Crop',
        germinationLabel: 'Germination (%)',
        purityLabel: 'Seed Purity (%)',
        depthLabel: 'Sowing Depth (cm)',
        calculateBtn: 'Verify & Sow',
        targetNorm: 'Target Adjusted Rate',
        yourNorm: 'Your Calculation',
        depthCheck: 'Depth Evaluation',
      },
      questGame: {
        title: 'Agro-Field Quests',
        desc: 'Diagnose urgent farm conditions and choose the right agronomic intervention.',
        caseLabel: 'Field Case',
        chooseAction: 'Select Specialist Action',
        nextCase: 'Next Case',
        scoreLabel: 'Quest Score',
      },
      duetGame: {
        title: 'Terminology Duet',
        desc: 'Flip 3D cards to pair core irrigation and tillage terms with their practical definitions.',
        movesLabel: 'Moves',
        matchedLabel: 'Matched Pairs',
        resetBtn: 'Shuffle Cards',
        winTitle: 'All Pairs Matched!',
      },
    },
    teacher: {
      kicker: 'Instructor Hub · Projector & Class Facilitation',
      title: 'Teacher Room',
      subtitle:
        'Classroom projector controls, random topic picker for warm-ups, and the complete 10-topic syllabus matrix.',
      projectorCardTitle: 'Classroom Projector Mode',
      projectorCardDesc:
        'Scales typography and strengthens visual contrast for effortless legibility on lecture hall projectors.',
      projectorToggleOn: 'Disable Projector Mode',
      projectorToggleOff: 'Enable Projector Mode',
      pickerTitle: 'Random Station & Warm-Up Picker',
      pickerDesc:
        'Spin to select a topic station for quick oral checks or group field challenges.',
      spinBtn: 'Pick a Station',
      selectedStation: 'Selected Station',
      openSelected: 'Open on Projector',
      syllabusTitle: '10-Topic Vocational Syllabus Matrix',
      syllabusColNum: '#',
      syllabusColTopic: 'Topic Title',
      syllabusColRole: 'Workplace Role',
      syllabusColGame: 'Linked Game',
      syllabusColAction: 'Action',
      demoControlsTitle: 'Presentation & Local Data Controls',
      demoControlsDesc:
        'Load sample student progress for classroom demonstrations or reset all local progress.',
      fillDemoBtn: 'Load Sample Progress',
      resetAllBtn: 'Clear All Progress',
      demoNotice: 'All changes affect only this browser’s localStorage.',
    },
    results: {
      kicker: 'Personal Mastery · Stored Locally',
      title: 'My Results & Achievements',
      subtitle:
        'Overview of your XP points, earned stars, and completion status across all 10 vocational stations.',
      totalXp: 'Total XP',
      totalStars: 'Stars Earned',
      completedStations: 'Stations Completed',
      avgQuizScore: 'Average Quiz Score',
      badgesTitle: 'Vocational Badges',
      breakdownTitle: 'Station-by-Station Breakdown',
      lessonCol: 'Lesson',
      practiceCol: 'Practice',
      gameCol: 'Game',
      quizCol: 'Quiz',
      starsCol: 'Stars',
      doneText: 'Done',
      pendingText: 'Pending',
      printBtn: 'Print Summary',
      noProgressTitle: 'No Progress Recorded Yet',
      noProgressDesc: 'Open the first station on the Topics Map to start earning XP and stars.',
      goMapBtn: 'Go to Topics Map',
    },
    footer: {
      tagline: 'AgroSuv — Vocational Crop Irrigation & Agronomy Learning Portal for College Students.',
      localNotice: 'No registration required · Progress saved locally on device',
    },
  },
};
