import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Compass, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import { TOPICS_DATA } from '../data/topics';
import { TopicModuleGroup } from '../types/curriculum';
import { TopicDiagramSVG } from '../components/svg/AgronomyIllustrations';
import { Card3D } from '../components/ui/Card3D';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';

type MapFilter = 'all' | TopicModuleGroup | 'completed';

export const TopicsMapPage: React.FC = () => {
  const { lang, progress, totalStars, completedTopicsCount } = useApp();
  const t = translations[lang];
  const [filter, setFilter] = useState<MapFilter>('all');

  const filteredTopics = useMemo(() => {
    return TOPICS_DATA.filter((topic) => {
      if (filter === 'all') return true;
      if (filter === 'completed') {
        return (progress.topics[topic.id]?.stars ?? 0) >= 2;
      }
      return topic.moduleGroup === filter;
    });
  }, [filter, progress]);

  const nextTopic =
    TOPICS_DATA.find((topic) => (progress.topics[topic.id]?.stars ?? 0) < 2) ?? TOPICS_DATA[0];

  const completionPercent = Math.round((completedTopicsCount / TOPICS_DATA.length) * 100);

  const filterButtons: { key: MapFilter; label: string }[] = [
    { key: 'all', label: t.map.filterAll },
    { key: 'foundations', label: t.map.filterFoundations },
    { key: 'soil_water', label: t.map.filterSoilWater },
    { key: 'tillage_sowing', label: t.map.filterTillageSowing },
    { key: 'completed', label: t.map.filterCompleted },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 space-y-8">
      {/* Header & Route Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
          <p className="text-xs sm:text-sm font-medium text-[#0369A1] dark:text-sky-400">
            {t.map.kicker}
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white [text-wrap:balance]">
            {t.map.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {t.map.subtitle}
          </p>
        </div>

        <div className="lg:col-span-4 bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{t.map.routeSummaryTitle}</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                {completionPercent}%
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#0F5C4D] dark:bg-emerald-500 transition-all duration-300"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between pt-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">
                <AnimatedCounter value={progress.totalXP} suffix=" XP" className="font-bold text-[#0F5C4D] dark:text-emerald-400" />
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-slate-900 dark:text-white">
                <Star className="w-4 h-4 text-[#D97706] fill-[#D97706]" />
                <AnimatedCounter value={totalStars} suffix="/30" />
              </span>
            </div>
          </div>

          <Link
            to={`/topic/${nextTopic.id}`}
            className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
          >
            <span className="truncate">
              {String(nextTopic.id).padStart(2, '0')}. {nextTopic.shortTitle[lang]}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>

      {/* Filter Segmented Bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/70 dark:bg-slate-800/70 w-fit max-w-full">
        {filterButtons.map((btn) => (
          <button
            key={btn.key}
            type="button"
            onClick={() => setFilter(btn.key)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === btn.key
                ? 'bg-white dark:bg-[#111C21] text-slate-900 dark:text-white shadow-xs font-semibold'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Winding Irrigation Canal Station Route */}
      <div className="relative">
        {/* Vertical Canal Connector Line on Desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-[#0369A1] via-[#0F5C4D] to-[#D97706] opacity-30"
        />

        <div className="space-y-5">
          {filteredTopics.map((topic) => {
            const tp = progress.topics[topic.id];
            const stars = tp?.stars ?? 0;
            const xp = tp?.xpEarned ?? 0;
            const isCompleted = stars >= 2;
            const isStarted = xp > 0 && !isCompleted;

            const statusConfig = isCompleted
              ? {
                  label: t.map.completedLabel,
                  color: 'text-[#0F5C4D] dark:text-emerald-400',
                  icon: CheckCircle2,
                  cta: t.map.reviewStation,
                }
              : isStarted
              ? {
                  label: t.map.inProgressLabel,
                  color: 'text-[#0369A1] dark:text-sky-400',
                  icon: Clock,
                  cta: t.map.continueStation,
                }
              : {
                  label: t.map.readyLabel,
                  color: 'text-slate-500 dark:text-slate-400',
                  icon: Compass,
                  cta: t.map.enterStation,
                };

            const StatusIcon = statusConfig.icon;

            return (
              <div key={topic.id} className="relative md:pl-20">
                {/* Station Node Marker along Canal */}
                <div
                  className={`hidden md:flex absolute left-3.5 top-8 w-9 h-9 rounded-full items-center justify-center font-mono text-sm font-bold border-2 transition-colors ${
                    isCompleted
                      ? 'bg-[#0F5C4D] border-[#0F5C4D] text-white'
                      : isStarted
                      ? 'bg-[#0369A1] border-[#0369A1] text-white'
                      : 'bg-white dark:bg-[#111C21] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {String(topic.id).padStart(2, '0')}
                </div>

                <Card3D>
                  <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 hover:border-[#0369A1] dark:hover:border-sky-500 rounded-2xl p-5 sm:p-6 transition-colors">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                      {/* Vector Technical Miniature */}
                      <div className="lg:col-span-2 h-24 rounded-xl bg-slate-50 dark:bg-[#0D161A] border border-slate-100 dark:border-slate-800 p-2.5 flex items-center justify-center">
                        <TopicDiagramSVG topicId={topic.id} />
                      </div>

                      {/* Station Details & Unboxed Metadata */}
                      <div className="lg:col-span-7 space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                            {t.map.stationPrefix} {String(topic.id).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{t.map.modules[topic.moduleGroup]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{topic.durationMinutes} min</span>
                        </div>

                        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                          {topic.title[lang]}
                        </h2>

                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {topic.realSituation[lang]}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
                          <span className={`inline-flex items-center gap-1.5 ${statusConfig.color}`}>
                            <StatusIcon className="w-3.5 h-3.5" />
                            <span>{statusConfig.label}</span>
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                            ·
                          </span>
                          <span className="text-slate-600 dark:text-slate-300">
                            {topic.workplaceRole[lang]}
                          </span>
                        </div>
                      </div>

                      {/* XP, Stars, and Station Action */}
                      <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-0.5" aria-label={`${stars} / 3`}>
                            {[1, 2, 3].map((n) => (
                              <Star
                                key={n}
                                className={`w-4 h-4 ${
                                  n <= stars
                                    ? 'text-[#D97706] fill-[#D97706]'
                                    : 'text-slate-300 dark:text-slate-700'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="font-mono text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                            {xp} / {topic.maxXP} {t.map.stationXpUnit}
                          </span>
                        </div>

                        <Link
                          to={`/topic/${topic.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-xl text-white bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{statusConfig.cta}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
