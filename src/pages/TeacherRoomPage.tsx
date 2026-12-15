import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Dices, Monitor, RotateCcw, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import { TOPICS_DATA } from '../data/topics';

export const TeacherRoomPage: React.FC = () => {
  const {
    lang,
    projectorMode,
    toggleProjectorMode,
    loadDemoProgress,
    resetAllProgress,
  } = useApp();
  const t = translations[lang];

  const [pickedTopicId, setPickedTopicId] = useState<number>(1);
  const pickedTopic = TOPICS_DATA.find((item) => item.id === pickedTopicId) ?? TOPICS_DATA[0];

  const handleSpin = () => {
    const next = Math.floor(Math.random() * TOPICS_DATA.length) + 1;
    setPickedTopicId(next);
  };

  const gameLabelMap = {
    moisture_balance: t.games.moistureGame.title,
    seed_lab: t.games.seedGame.title,
    field_quest: t.games.questGame.title,
    term_duet: t.games.duetGame.title,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 space-y-8">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs sm:text-sm font-medium text-[#0369A1] dark:text-sky-400">
          {t.teacher.kicker}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white [text-wrap:balance]">
          {t.teacher.title}
        </h1>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{t.teacher.subtitle}</p>
      </div>

      {/* Top Facilitation Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Classroom Projector Toggle */}
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <Monitor className="w-5 h-5 text-[#0369A1] dark:text-sky-400" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.teacher.projectorCardTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {t.teacher.projectorCardDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleProjectorMode}
            className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
              projectorMode
                ? 'bg-[#0369A1] text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {projectorMode ? t.teacher.projectorToggleOn : t.teacher.projectorToggleOff}
          </button>
        </div>

        {/* Random Station Picker for Classroom Warm-ups */}
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <Dices className="w-5 h-5 text-[#0F5C4D] dark:text-emerald-400" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.teacher.pickerTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">{t.teacher.pickerDesc}</p>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D161A] border border-slate-200 dark:border-slate-800 text-xs">
              <div className="text-slate-500 dark:text-slate-400">{t.teacher.selectedStation}</div>
              <div className="font-display font-bold text-sm text-slate-900 dark:text-white mt-0.5">
                {String(pickedTopic.id).padStart(2, '0')}. {pickedTopic.title[lang]}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSpin}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl cursor-pointer"
            >
              {t.teacher.spinBtn}
            </button>
            <Link
              to={`/topic/${pickedTopic.id}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <span>{t.teacher.openSelected}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Demo & Reset Controls */}
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <Sparkles className="w-5 h-5 text-[#D97706]" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.teacher.demoControlsTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {t.teacher.demoControlsDesc}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.teacher.demoNotice}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={loadDemoProgress}
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-xl cursor-pointer"
            >
              {t.teacher.fillDemoBtn}
            </button>
            <button
              type="button"
              onClick={resetAllProgress}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.teacher.resetAllBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 10-Topic Syllabus Matrix Table */}
      <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {t.teacher.syllabusTitle}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D161A] text-xs font-semibold text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4">{t.teacher.syllabusColNum}</th>
                <th className="py-3 px-4">{t.teacher.syllabusColTopic}</th>
                <th className="py-3 px-4">{t.teacher.syllabusColRole}</th>
                <th className="py-3 px-4">{t.teacher.syllabusColGame}</th>
                <th className="py-3 px-4 text-right">{t.teacher.syllabusColAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {TOPICS_DATA.map((topic) => (
                <tr
                  key={topic.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <td className="py-3.5 px-4 font-mono font-semibold text-slate-500 tabular-nums">
                    {String(topic.id).padStart(2, '0')}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white">
                    {topic.title[lang]}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                    {topic.workplaceRole[lang]}
                  </td>
                  <td className="py-3.5 px-4 text-[#0369A1] dark:text-sky-400 font-medium">
                    {gameLabelMap[topic.recommendedGame]}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <Link
                      to={`/topic/${topic.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5C4D] dark:text-emerald-400 hover:underline"
                    >
                      <span>{t.map.enterStation}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
