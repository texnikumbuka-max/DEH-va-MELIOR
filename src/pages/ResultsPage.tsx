import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Printer, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import { TOPICS_DATA } from '../data/topics';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';

export const ResultsPage: React.FC = () => {
  const { lang, progress, totalStars, completedTopicsCount } = useApp();
  const t = translations[lang];

  const quizTopics = Object.values(progress.topics).filter((item) => item.quizCompleted);
  const avgQuiz =
    quizTopics.length > 0
      ? Math.round(
          (quizTopics.reduce((sum, item) => sum + item.quizBestScore, 0) /
            (quizTopics.length * 3)) *
            100
        )
      : 0;

  const badgeCatalog = [
    {
      id: 'first_sprout',
      uz: 'Ilk Maysa (100+ XP)',
      ru: 'Первый Росток (100+ XP)',
      en: 'First Sprout (100+ XP)',
    },
    {
      id: 'water_steward',
      uz: 'Suv Boshqaruvchisi (3+ bekat)',
      ru: 'Мастер Воды (3+ станции)',
      en: 'Water Steward (3+ stations)',
    },
    {
      id: 'lab_master',
      uz: 'Laboratoriya Mutaxassisi (80+ ball)',
      ru: 'Мастер Лаборатории (80+ баллов)',
      en: 'Lab Specialist (80+ score)',
    },
    {
      id: 'field_agronomist',
      uz: 'Dala Agronomi (5 ta 3-yulduz)',
      ru: 'Полевой Агроном (5×3 звезды)',
      en: 'Field Agronomist (5×3 stars)',
    },
    {
      id: 'irrigation_champion',
      uz: 'Sug‘orish Ustasi (10/10 bekat)',
      ru: 'Мастер Орошения (10/10)',
      en: 'Irrigation Master (10/10)',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs sm:text-sm font-medium text-[#0369A1] dark:text-sky-400">
            {t.results.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {t.results.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-300">{t.results.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111C21] hover:bg-slate-50 dark:hover:bg-slate-800 print:hidden cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>{t.results.printBtn}</span>
        </button>
      </div>

      {/* 4 Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.results.totalXp}</div>
          <div className="mt-1 font-display text-2xl font-bold text-[#0F5C4D] dark:text-emerald-400">
            <AnimatedCounter value={progress.totalXP} suffix=" XP" />
          </div>
        </div>
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.results.totalStars}</div>
          <div className="mt-1 font-display text-2xl font-bold text-[#D97706] flex items-center gap-1.5">
            <Star className="w-5 h-5 fill-[#D97706] text-[#D97706]" />
            <AnimatedCounter value={totalStars} suffix="/30" />
          </div>
        </div>
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {t.results.completedStations}
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {completedTopicsCount} / 10
          </div>
        </div>
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.results.avgQuizScore}</div>
          <div className="mt-1 font-display text-2xl font-bold text-[#0369A1] dark:text-sky-400 tabular-nums">
            {avgQuiz}%
          </div>
        </div>
      </div>

      {/* Vocational Badges */}
      <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {t.results.badgesTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {badgeCatalog.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border text-sm font-medium flex items-center gap-3 ${
                  unlocked
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-900 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200'
                    : 'bg-slate-50 dark:bg-[#0D161A] border-slate-200 dark:border-slate-800 text-slate-400'
                }`}
              >
                <Award
                  className={`w-5 h-5 shrink-0 ${
                    unlocked ? 'text-[#D97706]' : 'text-slate-300 dark:text-slate-700'
                  }`}
                />
                <span className="leading-snug">{badge[lang]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Empty State Prompt or Detailed Breakdown */}
      {progress.totalXP === 0 ? (
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-3">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {t.results.noProgressTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            {t.results.noProgressDesc}
          </p>
          <div className="pt-2">
            <Link
              to="/map"
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5C4D] rounded-xl"
            >
              {t.results.goMapBtn}
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.results.breakdownTitle}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D161A] text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">{t.teacher.syllabusColTopic}</th>
                  <th className="py-3 px-4">{t.results.lessonCol}</th>
                  <th className="py-3 px-4">{t.results.practiceCol}</th>
                  <th className="py-3 px-4">{t.results.gameCol}</th>
                  <th className="py-3 px-4">{t.results.quizCol}</th>
                  <th className="py-3 px-4">{t.results.starsCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {TOPICS_DATA.map((topic) => {
                  const tp = progress.topics[topic.id];
                  return (
                    <tr key={topic.id}>
                      <td className="py-3 px-4 font-mono text-slate-500 tabular-nums">
                        {String(topic.id).padStart(2, '0')}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">
                        <Link to={`/topic/${topic.id}`} className="hover:underline">
                          {topic.shortTitle[lang]}
                        </Link>
                      </td>
                      <td className="py-3 px-4 text-xs">
                        {tp?.lessonDone ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{t.results.doneText}</span>
                          </span>
                        ) : (
                          <span className="text-slate-400">{t.results.pendingText}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-xs">
                        {tp?.practiceDone ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            {t.results.doneText}
                          </span>
                        ) : (
                          <span className="text-slate-400">{t.results.pendingText}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums">
                        {tp?.gameCompleted ? `${tp.gameBestScore}/100` : '—'}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums">
                        {tp?.quizCompleted ? `${tp.quizBestScore}/3` : '—'}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3].map((n) => (
                            <Star
                              key={n}
                              className={`w-3.5 h-3.5 ${
                                n <= (tp?.stars ?? 0)
                                  ? 'text-[#D97706] fill-[#D97706]'
                                  : 'text-slate-300 dark:text-slate-700'
                              }`}
                            />
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
