import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { GameKind, LocalizedText } from '../../types/curriculum';
import { FlipCard3D } from '../ui/Card3D';

interface GameCallbackProps {
  onCompleteScore?: (score: number) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. Suv va Havo Muvozanati (Soil Water-Air Pore Simulator)                   */
/* -------------------------------------------------------------------------- */
export const MoistureBalanceGame: React.FC<GameCallbackProps> = ({ onCompleteScore }) => {
  const { lang, recordArenaGame } = useApp();
  const t = translations[lang].games.moistureGame;

  const scenarios: {
    name: LocalizedText;
    soilType: LocalizedText;
    initialMoisture: number;
    idealMin: number;
    idealMax: number;
  }[] = [
    {
      name: {
        uz: '1-dala: Sirdaryo qumoq paxtazori (shonalash davri)',
        ru: 'Поле 1: Сырдарьинский суглинок (бутонизация хлопчатника)',
        en: 'Field 1: Syrdarya Loam Cotton (Budding Stage)',
      },
      soilType: {
        uz: 'O‘rta qumoq · CHNS = 22%',
        ru: 'Средний суглинок · ППВ = 22%',
        en: 'Medium Loam · FC = 22%',
      },
      initialMoisture: 46,
      idealMin: 65,
      idealMax: 78,
    },
    {
      name: {
        uz: '2-dala: Qashqadaryo og‘ir loy bog‘i (kuchli yog‘indan so‘ng)',
        ru: 'Поле 2: Кашкадарьинский тяжёлый суглинок после ливня',
        en: 'Field 2: Kashkadarya Heavy Clay Orchard After Heavy Rain',
      },
      soilType: {
        uz: 'Og‘ir loy · Havo yetishmovchiligi xavfi',
        ru: 'Тяжёлая глина · Риск дефицита кислорода',
        en: 'Heavy Clay · Hypoxia Risk',
      },
      initialMoisture: 88,
      idealMin: 64,
      idealMax: 76,
    },
    {
      name: {
        uz: '3-dala: Buxoro qumloq makkajo‘xorizori (jazirama +38°C)',
        ru: 'Поле 3: Бухарская супесь, кукуруза при +38°C',
        en: 'Field 3: Bukhara Sandy-Loam Maize (+38°C Heatwave)',
      },
      soilType: {
        uz: 'Yengil qumloq · Yuqori bug‘lanish',
        ru: 'Лёгкая супесь · Высокое испарение',
        en: 'Light Sandy-Loam · High Evaporation',
      },
      initialMoisture: 40,
      idealMin: 66,
      idealMax: 78,
    },
  ];

  const [roundIdx, setRoundIdx] = useState(0);
  const [irrigation, setIrrigation] = useState(550);
  const [aeration, setAeration] = useState(14);
  const [drainage, setDrainage] = useState(40);
  const [checked, setChecked] = useState(false);
  const [totalScore, setTotalScore] = useState(0);

  const current = scenarios[roundIdx];

  // Deterministic agronomic balance calculation
  const computedMoisture = Math.min(
    98,
    Math.max(
      25,
      Math.round(current.initialMoisture + irrigation / 28 - drainage * 0.28 - aeration * 0.25)
    )
  );
  const computedAir = Math.max(4, Math.min(65, 100 - computedMoisture));
  const inZone =
    computedMoisture >= current.idealMin &&
    computedMoisture <= current.idealMax &&
    computedAir >= 22 &&
    computedAir <= 36;

  const handleApply = () => {
    setChecked(true);
    const roundPoints = inZone ? 35 : 15;
    const nextTotal = Math.min(100, totalScore + roundPoints);
    setTotalScore(nextTotal);
    if (roundIdx === scenarios.length - 1) {
      recordArenaGame('moisture_balance', nextTotal);
      onCompleteScore?.(nextTotal);
    }
  };

  const handleNext = () => {
    if (roundIdx < scenarios.length - 1) {
      setRoundIdx((r) => r + 1);
      setChecked(false);
      setIrrigation(400);
      setAeration(16);
      setDrainage(50);
    } else {
      setRoundIdx(0);
      setChecked(false);
      setTotalScore(0);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <span>
          {t.roundLabel}: {roundIdx + 1} / {scenarios.length}
        </span>
        <span>{t.targetZone}</span>
      </div>

      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0D161A] border border-slate-200 dark:border-slate-800">
        <div className="font-display font-bold text-slate-900 dark:text-white">
          {current.name[lang]}
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {current.soilType[lang]}
        </div>

        {/* Live Water vs Air Pore Visual Bar */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono font-semibold">
            <span className="text-[#0369A1] dark:text-sky-400">
              H₂O: {computedMoisture}%
            </span>
            <span className="text-[#0F5C4D] dark:text-emerald-400">
              O₂: {computedAir}%
            </span>
          </div>
          <div className="h-5 w-full rounded-lg overflow-hidden flex border border-slate-200 dark:border-slate-700">
            <div
              className="bg-[#0369A1] dark:bg-sky-500 transition-all duration-150"
              style={{ width: `${computedMoisture}%` }}
            />
            <div
              className="bg-emerald-100 dark:bg-emerald-900/50 flex-1 transition-all duration-150"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span>{t.irrigationLabel}</span>
            <span className="font-mono font-semibold">{irrigation}</span>
          </div>
          <input
            type="range"
            min={0}
            max={1200}
            step={50}
            value={irrigation}
            disabled={checked}
            onChange={(e) => setIrrigation(Number(e.target.value))}
            className="w-full accent-[#0369A1]"
          />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span>{t.aerationLabel}</span>
            <span className="font-mono font-semibold">{aeration} sm</span>
          </div>
          <input
            type="range"
            min={4}
            max={32}
            step={2}
            value={aeration}
            disabled={checked}
            onChange={(e) => setAeration(Number(e.target.value))}
            className="w-full accent-[#0F5C4D]"
          />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span>{t.drainageLabel}</span>
            <span className="font-mono font-semibold">{drainage}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={10}
            value={drainage}
            disabled={checked}
            onChange={(e) => setDrainage(Number(e.target.value))}
            className="w-full accent-[#D97706]"
          />
        </label>
      </div>

      {checked && (
        <div
          className={`p-3.5 rounded-xl border text-sm font-medium flex items-center gap-2 ${
            inZone
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300'
              : 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-300'
          }`}
        >
          {inZone ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <XCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{inZone ? t.resultMsgGood : t.resultMsgAdjust}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-mono font-semibold text-slate-700 dark:text-slate-200">
          {totalScore} / 100
        </span>
        {!checked ? (
          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl cursor-pointer"
          >
            {t.applyBtn}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-xl cursor-pointer"
          >
            {roundIdx < scenarios.length - 1 ? t.nextRoundBtn : t.restartBtn}
          </button>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Ekish Me'yori Laboratoriyasi (Seed Rate & Depth Precision)              */
/* -------------------------------------------------------------------------- */
export const SeedLabGame: React.FC<GameCallbackProps> = ({ onCompleteScore }) => {
  const { lang, recordArenaGame } = useApp();
  const t = translations[lang].games.seedGame;

  const crops = [
    {
      id: 'wheat',
      name: { uz: 'Kuzgi bug‘doy', ru: 'Озимая пшеница', en: 'Winter Wheat' },
      baseNorm: 200,
      purity: 98,
      germination: 90,
      idealDepth: 4.5,
    },
    {
      id: 'cotton',
      name: { uz: 'G‘o‘za (chigit)', ru: 'Хлопчатник', en: 'Cotton' },
      baseNorm: 55,
      purity: 96,
      germination: 85,
      idealDepth: 4.5,
    },
    {
      id: 'maize',
      name: { uz: 'Makkajo‘xori', ru: 'Кукуруза', en: 'Maize' },
      baseNorm: 24,
      purity: 97,
      germination: 88,
      idealDepth: 6.5,
    },
  ];

  const [cropIdx, setCropIdx] = useState(0);
  const crop = crops[cropIdx];
  const pls = (crop.purity * crop.germination) / 100;
  const targetNorm = Math.round((crop.baseNorm * 100) / pls);

  const [userNorm, setUserNorm] = useState(crop.baseNorm);
  const [userDepth, setUserDepth] = useState(4.0);
  const [submitted, setSubmitted] = useState(false);

  const normOk = Math.abs(userNorm - targetNorm) <= Math.max(3, Math.round(targetNorm * 0.05));
  const depthOk = Math.abs(userDepth - crop.idealDepth) <= 1.0;

  const handleCheck = () => {
    setSubmitted(true);
    const score = (normOk ? 50 : 20) + (depthOk ? 50 : 20);
    recordArenaGame('seed_lab', score);
    onCompleteScore?.(score);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {crops.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setCropIdx(idx);
              setUserNorm(c.baseNorm);
              setUserDepth(4.0);
              setSubmitted(false);
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
              cropIdx === idx
                ? 'bg-[#0F5C4D] text-white border-[#0F5C4D]'
                : 'bg-white dark:bg-[#0D161A] border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            {c.name[lang]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-[#0D161A] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm">
        <div>
          <div className="text-slate-500 dark:text-slate-400">{t.purityLabel}</div>
          <div className="font-mono font-bold text-slate-900 dark:text-white">{crop.purity}%</div>
        </div>
        <div>
          <div className="text-slate-500 dark:text-slate-400">{t.germinationLabel}</div>
          <div className="font-mono font-bold text-slate-900 dark:text-white">{crop.germination}%</div>
        </div>
        <div>
          <div className="text-slate-500 dark:text-slate-400">N₁₀₀%</div>
          <div className="font-mono font-bold text-[#0369A1] dark:text-sky-400">
            {crop.baseNorm} kg/ga
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium">
            <span>{t.yourNorm} (kg/ga)</span>
            <span className="font-mono font-bold">{userNorm} kg/ga</span>
          </div>
          <input
            type="range"
            min={Math.max(10, crop.baseNorm - 15)}
            max={crop.baseNorm + 70}
            step={1}
            value={userNorm}
            onChange={(e) => {
              setUserNorm(Number(e.target.value));
              setSubmitted(false);
            }}
            className="w-full accent-[#0F5C4D]"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium">
            <span>{t.depthLabel}</span>
            <span className="font-mono font-bold">{userDepth.toFixed(1)} sm</span>
          </div>
          <input
            type="range"
            min={1.5}
            max={10}
            step={0.5}
            value={userDepth}
            onChange={(e) => {
              setUserDepth(Number(e.target.value));
              setSubmitted(false);
            }}
            className="w-full accent-[#0369A1]"
          />
        </label>
      </div>

      {submitted && (
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D161A] space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span>{t.targetNorm}:</span>
            <span className={`font-mono font-bold ${normOk ? 'text-emerald-600' : 'text-amber-600'}`}>
              {targetNorm} kg/ga ({normOk ? 'OK' : `±`})
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>{t.depthCheck}:</span>
            <span className={`font-mono font-bold ${depthOk ? 'text-emerald-600' : 'text-amber-600'}`}>
              {crop.idealDepth} sm ({depthOk ? 'OK' : `±`})
            </span>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={handleCheck}
        className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl cursor-pointer"
      >
        {t.calculateBtn}
      </button>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Agro-Vaziyatlar Kvesti (Field Troubleshooting Quests)                   */
/* -------------------------------------------------------------------------- */
export const FieldQuestGame: React.FC<GameCallbackProps> = ({ onCompleteScore }) => {
  const { lang, recordArenaGame } = useApp();
  const t = translations[lang].games.questGame;

  const cases: {
    prompt: LocalizedText;
    options: LocalizedText[];
    correct: number;
    feedback: LocalizedText;
  }[] = [
    {
      prompt: {
        uz: 'Bahorgi kuchli jala yomg‘iridan keyin ekilgan g‘o‘za maydoni ustida qattiq qatqaloq paydo bo‘ldi. Maysalar chiqa olmayapti. Nima qilasiz?',
        ru: 'После весеннего ливня на посевах хлопчатника образовалась плотная почвенная корка. Всходы не могут пробиться. Ваши действия?',
        en: 'After a heavy spring rainstorm, a hard crust formed over sown cotton. Seedlings cannot emerge. What do you do?',
      },
      options: [
        {
          uz: 'Yengil rotatsion motiga (yulduzchali borona) bilan qatqaloqni yumshatish',
          ru: 'Разрушить корку лёгкой ротационной мотыгой',
          en: 'Break the crust gently with a rotary hoe',
        },
        {
          uz: 'Darhol 1200 m³/ga bostirib sug‘orish',
          ru: 'Немедленно затопить поле нормой 1200 м³/га',
          en: 'Flood irrigate immediately with 1,200 m³/ha',
        },
        {
          uz: 'Og‘ir g‘altak bilan yer ustini yana bosish',
          ru: 'Прикатать поле тяжёлым катком',
          en: 'Roll the surface with a heavy packer',
        },
      ],
      correct: 0,
      feedback: {
        uz: 'To‘g‘ri! Rotatsion motiga qatqaloqni sindirib ildiz zonasiga havo kiritadi.',
        ru: 'Верно! Ротационная мотыга разрушает корку и даёт доступ кислороду.',
        en: 'Correct! A rotary hoe fractures the crust without uprooting seedlings.',
      },
    },
    {
      prompt: {
        uz: 'Buxorodagi sho‘rlangan maydonda tuz miqdori 0.5%. Bahorda chigit ekishdan oldin qaysi ishni birinchi bajarasiz?',
        ru: 'В Бухаре засоление участка 0.5%. Какую операцию нужно провести до весеннего сева?',
        en: 'A Bukhara plot has 0.5% soil salinity. Which operation comes first before spring sowing?',
      },
      options: [
        {
          uz: 'Zovurlarni tozalab, yer tekislash va qishki sho‘r yuvish o‘tkazish',
          ru: 'Очистить дренаж, выровнять поле и провести зимнюю промывку солей',
          en: 'Clean drainage ditches, level the field, and perform winter salt leaching',
        },
        {
          uz: 'Mineral tuz (kaliy xlorid) qo‘shib haydash',
          ru: 'Внести дополнительно хлорид калия',
          en: 'Apply extra potassium chloride salt',
        },
        {
          uz: 'Urug‘ni 10 sm chuqurlikka ekish',
          ru: 'Посеять семена на глубину 10 см',
          en: 'Sow seeds 10 cm deep',
        },
      ],
      correct: 0,
      feedback: {
        uz: 'A’lo! Ishlaydigan zovur tizimi bilan sho‘r yuvish tuzlarni ildiz qatlamidan chiqaradi.',
        ru: 'Отлично! Промывка при исправном дренаже вымывает соли из корнеобитаемого слоя.',
        en: 'Great! Leaching with functional drainage flushes salts below the root zone.',
      },
    },
    {
      prompt: {
        uz: '10 sm chuqurlikdagi tuproq harorati +9.5°C, lekin kalendar bo‘yicha 10-aprel keldi. Issiqsevar chigitni ekasizmi?',
        ru: 'На календаре 10 апреля, но температура почвы на 10 см всего +9.5°C. Начинать сев теплолюбивого хлопчатника?',
        en: 'It is April 10, but 10 cm soil temperature is only +9.5°C. Should you sow warm-season cotton?',
      },
      options: [
        {
          uz: 'Yo‘q, tuproq barqaror +12…+14°C ga qizishini kutish kerak',
          ru: 'Нет, необходимо дождаться устойчивого прогрева до +12…+14°C',
          en: 'No, wait until soil stabilizes at +12 to +14°C',
        },
        {
          uz: 'Ha, kalendar bo‘yicha shart',
          ru: 'Да, главное — соблюсти календарь',
          en: 'Yes, calendar date overrides soil temperature',
        },
        {
          uz: 'Ha, 2 barobar ko‘p azot sepib ekish kerak',
          ru: 'Да, просто удвоив дозу азота',
          en: 'Yes, by doubling nitrogen fertilizer',
        },
      ],
      correct: 0,
      feedback: {
        uz: 'To‘g‘ri qaror! +12°C dan past haroratda chigit chirib ketishi mumkin.',
        ru: 'Верное решение! Ниже +12°C семена хлопчатника загнивают.',
        en: 'Right call! Below +12°C cotton seeds suffer chilling injury and rot.',
      },
    },
  ];

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const current = cases[idx];

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const gained = optIdx === current.correct ? 35 : 10;
    const nextScore = Math.min(100, score + gained);
    setScore(nextScore);
    if (idx === cases.length - 1) {
      recordArenaGame('field_quest', nextScore);
      onCompleteScore?.(nextScore);
    }
  };

  const handleNext = () => {
    if (idx < cases.length - 1) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      setIdx(0);
      setSelected(null);
      setScore(0);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
        <span>
          {t.caseLabel}: {idx + 1} / {cases.length}
        </span>
        <span className="font-mono font-bold text-[#0F5C4D] dark:text-emerald-400">
          {t.scoreLabel}: {score}/100
        </span>
      </div>

      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0D161A] border border-slate-200 dark:border-slate-800 text-sm sm:text-base font-medium text-slate-900 dark:text-white leading-relaxed">
        {current.prompt[lang]}
      </div>

      <div className="space-y-2">
        {current.options.map((opt, oIdx) => {
          const isChosen = selected === oIdx;
          const isCorrect = oIdx === current.correct;
          let style =
            'bg-white dark:bg-[#111C21] border-slate-200 dark:border-slate-700 hover:border-[#0369A1]';
          if (selected !== null) {
            if (isCorrect) {
              style =
                'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200';
            } else if (isChosen) {
              style =
                'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-900 dark:text-amber-200';
            }
          }
          return (
            <button
              key={oIdx}
              type="button"
              onClick={() => handleChoose(oIdx)}
              className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${style}`}
            >
              {opt[lang]}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="text-sm text-slate-700 dark:text-slate-200">{current.feedback[lang]}</p>
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-xl cursor-pointer shrink-0"
          >
            {idx < cases.length - 1 ? t.nextCase : translations[lang].games.moistureGame.restartBtn}
          </button>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Tezkor Terminlar Dueti (3D Flip Memory Pair Match)                       */
/* -------------------------------------------------------------------------- */
interface PairItem {
  pairId: string;
  label: LocalizedText;
}

export const TermDuetGame: React.FC<GameCallbackProps> = ({ onCompleteScore }) => {
  const { lang, recordArenaGame } = useApp();
  const t = translations[lang].games.duetGame;

  const pairs: { id: string; term: LocalizedText; def: LocalizedText }[] = useMemo(
    () => [
      {
        id: 'chns',
        term: { uz: 'CHNS (Nam sig‘imi)', ru: 'ППВ (Влагоёмкость)', en: 'Field Capacity' },
        def: {
          uz: 'Ortiqcha suv oqqandan keyingi maksimal namlik',
          ru: 'Максимум влаги после стекания воды',
          en: 'Max water held after drainage',
        },
      },
      {
        id: 'humus',
        term: { uz: 'Gumus', ru: 'Гумус', en: 'Humus' },
        def: {
          uz: 'Unimdorlikni belgilovchi organik modda',
          ru: 'Органика, определяющая плодородие',
          en: 'Organic matter driving fertility',
        },
      },
      {
        id: 'chisel',
        term: { uz: 'Chizellash', ru: 'Чизелевание', en: 'Chiseling' },
        def: {
          uz: 'Qatlamni ag‘darmasdan chuqur yumshatish',
          ru: 'Глубокое рыхление без оборота пласта',
          en: 'Deep loosening without inversion',
        },
      },
      {
        id: 'xy',
        term: { uz: 'Xo‘jalik yaroqliligi', ru: 'Хоз. годность', en: 'Pure Live Seed' },
        def: {
          uz: '(Tozalik × Unuvchanlik) / 100',
          ru: '(Чистота × Всхожесть) / 100',
          en: '(Purity × Germination) / 100',
        },
      },
    ],
    []
  );

  const buildDeck = () => {
    const cards: (PairItem & { uid: string })[] = [];
    pairs.forEach((p) => {
      cards.push({ uid: `${p.id}-a`, pairId: p.id, label: p.term });
      cards.push({ uid: `${p.id}-b`, pairId: p.id, label: p.def });
    });
    return cards.sort((a, b) => a.label.en.localeCompare(b.label.en));
  };

  const [deck, setDeck] = useState(buildDeck);
  const [openIndices, setOpenIndices] = useState<number[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const handleCardClick = (index: number) => {
    if (openIndices.includes(index)) return;
    if (matchedIds.includes(deck[index].pairId)) return;
    if (openIndices.length === 2) return;

    const nextOpen = [...openIndices, index];
    setOpenIndices(nextOpen);

    if (nextOpen.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const first = deck[nextOpen[0]];
      const second = deck[nextOpen[1]];
      if (first.pairId === second.pairId) {
        const nextMatched = [...matchedIds, first.pairId];
        setMatchedIds(nextMatched);
        setOpenIndices([]);
        if (nextMatched.length === pairs.length) {
          const finalScore = Math.max(60, 110 - nextMoves * 5);
          const capped = Math.min(100, finalScore);
          recordArenaGame('term_duet', capped);
          onCompleteScore?.(capped);
        }
      } else {
        setTimeout(() => setOpenIndices([]), 650);
      }
    }
  };

  const resetDeck = () => {
    const shuffled = [...buildDeck()].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setOpenIndices([]);
    setMatchedIds([]);
    setMoves(0);
  };

  const allDone = matchedIds.length === pairs.length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-4 font-mono">
          <span>
            {t.movesLabel}: <strong>{moves}</strong>
          </span>
          <span>
            {t.matchedLabel}: <strong>{matchedIds.length}/{pairs.length}</strong>
          </span>
        </div>
        <button
          type="button"
          onClick={resetDeck}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.resetBtn}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {deck.map((card, idx) => {
          const isRevealed = openIndices.includes(idx) || matchedIds.includes(card.pairId);
          const isMatched = matchedIds.includes(card.pairId);
          return (
            <FlipCard3D
              key={card.uid}
              flipped={isRevealed}
              onToggle={() => handleCardClick(idx)}
              className="h-28"
              front={
                <div className="h-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-[#0D161A] flex items-center justify-center p-3 hover:border-[#0369A1] transition-colors">
                  <span className="font-mono text-sm font-bold text-slate-400 dark:text-slate-500">
                    #{idx + 1}
                  </span>
                </div>
              }
              back={
                <div
                  className={`h-full rounded-xl border p-3 flex items-center justify-center text-center text-xs font-semibold leading-snug ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'bg-sky-50 border-[#0369A1] text-slate-900 dark:bg-sky-950/50 dark:text-white'
                  }`}
                >
                  {card.label[lang]}
                </div>
              }
            />
          );
        })}
      </div>

      {allDone && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          <span>{t.winTitle}</span>
        </div>
      )}
    </div>
  );
};

export const GameEmbedSwitch: React.FC<{
  kind: GameKind;
  onCompleteScore?: (score: number) => void;
}> = ({ kind, onCompleteScore }) => {
  switch (kind) {
    case 'moisture_balance':
      return <MoistureBalanceGame onCompleteScore={onCompleteScore} />;
    case 'seed_lab':
      return <SeedLabGame onCompleteScore={onCompleteScore} />;
    case 'field_quest':
      return <FieldQuestGame onCompleteScore={onCompleteScore} />;
    case 'term_duet':
      return <TermDuetGame onCompleteScore={onCompleteScore} />;
  }
};
