import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Gamepad2,
  MapPin,
  RotateCw,
  Sprout,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import { TOPICS_DATA } from '../data/topics';
import { HeroFieldCrossSectionSVG, TopicDiagramSVG } from '../components/svg/AgronomyIllustrations';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { Card3D, FlipCard3D } from '../components/ui/Card3D';

export const HomePage: React.FC = () => {
  const { lang, progress, totalStars, completedTopicsCount } = useApp();
  const t = translations[lang];

  // Interactive Soil & Irrigation Cross-Section Simulator state
  const [moisture, setMoisture] = useState(72);
  const [tillageDepth, setTillageDepth] = useState(28);
  const [temperature, setTemperature] = useState(18);
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const simStatus =
    moisture < 58
      ? {
          label: t.home.statusDry,
          tone: 'text-amber-700 dark:text-amber-400',
          icon: AlertTriangle,
        }
      : moisture > 84
      ? {
          label: t.home.statusWaterlogged,
          tone: 'text-[#0369A1] dark:text-sky-400',
          icon: Droplets,
        }
      : {
          label: t.home.statusOptimal,
          tone: 'text-[#0F5C4D] dark:text-emerald-400',
          icon: CheckCircle2,
        };

  const StatusIcon = simStatus.icon;
  const featuredTopics = [TOPICS_DATA[0], TOPICS_DATA[4], TOPICS_DATA[9]];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8 space-y-16">
      {/* Hero Section: 2-Column Balanced Split + 4-Column KPI Row Below */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Vocational Narrative & Primary CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10">
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-medium text-[#0369A1] dark:text-sky-400">
                {t.home.kicker}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.14] tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
                {t.home.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {t.home.heroSubtitle}
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/map"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl transition-colors whitespace-nowrap"
              >
                <span>{t.home.primaryBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/games"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl transition-colors whitespace-nowrap"
              >
                <Gamepad2 className="w-4 h-4 text-[#0369A1] dark:text-sky-400" />
                <span>{t.home.secondaryBtn}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Live Interactive Soil & Irrigation Cross-Section */}
          <div className="lg:col-span-6 bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-1.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {t.home.interactiveSimTitle}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t.home.interactiveSimDesc}
              </p>
            </div>

            <HeroFieldCrossSectionSVG
              moisture={moisture}
              tillageDepth={tillageDepth}
              temperature={temperature}
            />

            {/* Sliders with Explicit Units & Real-time State Feedback */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                  <span>{t.home.moistureLabel}</span>
                  <span className="font-mono font-semibold text-[#0369A1] dark:text-sky-400 tabular-nums">
                    {moisture}%
                  </span>
                </div>
                <input
                  type="range"
                  min={35}
                  max={96}
                  value={moisture}
                  onChange={(e) => setMoisture(Number(e.target.value))}
                  className="w-full accent-[#0369A1] cursor-pointer"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                  <span>{t.home.tillageLabel}</span>
                  <span className="font-mono font-semibold text-[#0F5C4D] dark:text-emerald-400 tabular-nums">
                    {tillageDepth} sm
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={35}
                  value={tillageDepth}
                  onChange={(e) => setTillageDepth(Number(e.target.value))}
                  className="w-full accent-[#0F5C4D] cursor-pointer"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                  <span>{t.home.tempLabel}</span>
                  <span className="font-mono font-semibold text-[#D97706] dark:text-amber-400 tabular-nums">
                    +{temperature}°C
                  </span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={32}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full accent-[#D97706] cursor-pointer"
                />
              </label>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
              <span className="text-slate-500 dark:text-slate-400">{t.home.cropHealthLabel}:</span>
              <span className={`inline-flex items-center gap-1.5 font-semibold ${simStatus.tone}`}>
                <StatusIcon className="w-4 h-4 shrink-0" />
                <span>{simStatus.label}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.home.kpiTopicsLabel}
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {completedTopicsCount}/10
            </div>
          </div>
          <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.home.kpiXpLabel}
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-[#0F5C4D] dark:text-emerald-400">
              <AnimatedCounter value={progress.totalXP} suffix=" XP" />
            </div>
          </div>
          <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.home.kpiStarsLabel}
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-[#D97706] dark:text-amber-400 flex items-center gap-1.5">
              <Star className="w-5 h-5 fill-[#D97706] text-[#D97706]" />
              <AnimatedCounter value={totalStars} suffix="/30" />
            </div>
          </div>
          <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.home.kpiGamesLabel}
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-[#0369A1] dark:text-sky-400">
              {t.home.kpiGamesValue}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Real Workplace 3D Flip Cards */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
            {t.home.situationsHeading}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.home.situationsLead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredTopics.map((topic) => {
            const isFlipped = !!flippedCards[topic.id];
            return (
              <FlipCard3D
                key={topic.id}
                flipped={isFlipped}
                onToggle={() => toggleFlip(topic.id)}
                className="h-[310px]"
                front={
                  <div className="h-full bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-[#0F5C4D]/60 dark:hover:border-emerald-500/60 transition-colors">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          {String(topic.id).padStart(2, '0')}. {topic.shortTitle[lang]}
                        </span>
                        <span className="font-mono">{topic.durationMinutes} min</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {topic.workplaceRole[lang]}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-4 leading-relaxed">
                        {topic.realSituation[lang]}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-[#0369A1] dark:text-sky-400">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="truncate max-w-[180px]">{topic.fieldLocation[lang]}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>{t.home.flipPrompt}</span>
                      </span>
                    </div>
                  </div>
                }
                back={
                  <div className="h-full bg-[#0F5C4D] dark:bg-[#0D3D33] text-white rounded-2xl p-6 flex flex-col justify-between border border-emerald-700">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-emerald-200">
                        <span>{topic.shortTitle[lang]}</span>
                        <span>{t.home.flipBackPrompt}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold leading-snug">
                        {t.workspace.learningObjective}
                      </h3>
                      <p className="text-sm text-emerald-50 leading-relaxed">
                        {topic.objective[lang]}
                      </p>
                      <p className="text-xs font-mono bg-black/20 rounded-lg px-3 py-2 text-emerald-100">
                        {topic.lessonBlocks[0].fieldNorm[lang]}
                      </p>
                    </div>

                    <div className="pt-3 flex items-center justify-between">
                      <Link
                        to={`/topic/${topic.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white text-[#0F5C4D] hover:bg-emerald-50 rounded-lg transition-colors"
                      >
                        <span>{t.home.openStation}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-xs text-emerald-200 font-mono">+{topic.maxXP} XP</span>
                    </div>
                  </div>
                }
              />
            );
          })}
        </div>
      </section>

      {/* Section 3: 10-Station Route Preview */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {t.home.routeHeading}
            </h2>
            <p className="text-slate-600 dark:text-slate-300">{t.home.routeLead}</p>
          </div>
          <Link
            to="/map"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5C4D] dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
          >
            <span>{t.home.viewAllMap}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TOPICS_DATA.map((topic) => {
            const tp = progress.topics[topic.id];
            const stars = tp?.stars ?? 0;
            return (
              <Card3D key={topic.id}>
                <Link
                  to={`/topic/${topic.id}`}
                  className="block h-full bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 hover:border-[#0369A1] dark:hover:border-sky-500 rounded-xl p-4 transition-colors"
                >
                  <div className="h-20 mb-3 rounded-lg bg-slate-50 dark:bg-[#0D161A] p-2">
                    <TopicDiagramSVG topicId={topic.id} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span className="font-mono font-semibold">
                      {String(topic.id).padStart(2, '0')}
                    </span>
                    <span className="inline-flex items-center gap-0.5">
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={`w-3 h-3 ${
                            n <= stars
                              ? 'text-[#D97706] fill-[#D97706]'
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                      ))}
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                    {topic.title[lang]}
                  </h3>
                </Link>
              </Card3D>
            );
          })}
        </div>
      </section>

      {/* Section 4: Games Arena Callout */}
      <section className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0369A1] dark:text-sky-400">
            <Sprout className="w-4 h-4" />
            <span>{t.games.kicker}</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {t.home.arenaBannerTitle}
          </h2>
          <p className="text-slate-600 dark:text-slate-300">{t.home.arenaBannerDesc}</p>
        </div>
        <Link
          to="/games"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-xl transition-colors whitespace-nowrap shrink-0"
        >
          <Gamepad2 className="w-4 h-4" />
          <span>{t.home.arenaBannerBtn}</span>
        </Link>
      </section>
    </div>
  );
};
