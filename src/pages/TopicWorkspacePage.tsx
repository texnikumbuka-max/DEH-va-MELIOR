import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Gamepad2,
  HelpCircle,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import { TOPICS_DATA } from '../data/topics';
import { TopicDiagramSVG } from '../components/svg/AgronomyIllustrations';
import { GameEmbedSwitch } from '../components/games/MethodologicalGames';

type WorkspaceTab = 'lesson' | 'practice' | 'game' | 'test';

export const TopicWorkspacePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const topicId = Number(id) || 1;
  const topic = TOPICS_DATA.find((t) => t.id === topicId) ?? TOPICS_DATA[0];

  const {
    lang,
    progress,
    markLessonDone,
    markPracticeDone,
    recordTopicGame,
    recordQuizResult,
  } = useApp();
  const t = translations[lang];

  const tp = progress.topics[topic.id];
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('lesson');

  // Practice simulator state
  const [practiceValue, setPracticeValue] = useState(topic.practiceTask.defaultVal);
  const [showHint, setShowHint] = useState(false);
  const [practiceStatus, setPracticeStatus] = useState<'idle' | 'ok' | 'retry'>('idle');

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setActiveTab('lesson');
    setPracticeValue(topic.practiceTask.defaultVal);
    setShowHint(false);
    setPracticeStatus('idle');
    setAnswers({});
    setQuizSubmitted(false);
  }, [topic.id, topic.practiceTask.defaultVal]);

  const handleCheckPractice = () => {
    const diff = Math.abs(practiceValue - topic.practiceTask.targetValue);
    if (diff <= topic.practiceTask.tolerance) {
      setPracticeStatus('ok');
      markPracticeDone(topic.id);
    } else {
      setPracticeStatus('retry');
    }
  };

  const correctCount = topic.quiz.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    recordQuizResult(topic.id, correctCount);
  };

  const prevTopic = TOPICS_DATA.find((item) => item.id === topic.id - 1);
  const nextTopic = TOPICS_DATA.find((item) => item.id === topic.id + 1);

  const tabList: { key: WorkspaceTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: 'lesson', label: t.workspace.tabs.lesson, icon: BookOpen },
    { key: 'practice', label: t.workspace.tabs.practice, icon: Calculator },
    { key: 'game', label: t.workspace.tabs.game, icon: Gamepad2 },
    { key: 'test', label: t.workspace.tabs.test, icon: ClipboardCheck },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-14 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/map"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F5C4D] dark:hover:text-emerald-400"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.workspace.backToMap}</span>
        </Link>

        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-4 h-4 ${
                  n <= (tp?.stars ?? 0)
                    ? 'text-[#D97706] fill-[#D97706]'
                    : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>
          <span className="font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            {tp?.xpEarned ?? 0} / {topic.maxXP} XP
          </span>
        </div>
      </div>

      {/* Topic Header Banner */}
      <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-9 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-[#0369A1] dark:text-sky-400">
              {t.map.stationPrefix} {String(topic.id).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{topic.workplaceRole[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{topic.durationMinutes} min</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white [text-wrap:balance]">
            {topic.title[lang]}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {topic.objective[lang]}
          </p>
        </div>

        <div className="lg:col-span-3 h-28 rounded-xl bg-slate-50 dark:bg-[#0D161A] border border-slate-100 dark:border-slate-800 p-3 flex items-center justify-center">
          <TopicDiagramSVG topicId={topic.id} />
        </div>
      </div>

      {/* 4-Tab Segmented Navigation: Dars | Mashq | O'yin | Test */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/75 dark:bg-slate-800/75 w-fit">
        {tabList.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-[#111C21] text-[#0F5C4D] dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
        {activeTab === 'lesson' && (
          <div className="space-y-6">
            <div className="p-5 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60 space-y-1.5">
              <div className="text-xs font-semibold text-[#0369A1] dark:text-sky-400">
                {t.workspace.workplaceSituation} · {topic.fieldLocation[lang]}
              </div>
              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                {topic.realSituation[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {topic.lessonBlocks.map((block, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0D161A] space-y-3"
                >
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    0{i + 1}. {block.heading[lang]}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {block.summary[lang]}
                  </p>
                  {block.keyFormula && (
                    <div className="font-mono text-xs sm:text-sm bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-[#0369A1] dark:text-sky-400">
                      {block.keyFormula}
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-[#0F5C4D] dark:text-emerald-400">
                      {t.workspace.fieldNormLabel}:{' '}
                    </span>
                    {block.fieldNorm[lang]}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => markLessonDone(topic.id)}
                disabled={tp?.lessonDone}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                  tp?.lessonDone
                    ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{tp?.lessonDone ? t.workspace.lessonCompleted : t.workspace.markLessonDone}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('practice')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] dark:text-sky-400 hover:underline cursor-pointer"
              >
                <span>{t.workspace.tabs.practice}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'practice' && (
          <div className="space-y-6 max-w-2xl">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#0369A1] dark:text-sky-400">
                {t.workspace.practiceTitle}
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {topic.practiceTask.title[lang]}
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0D161A] border border-slate-200 dark:border-slate-800 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {topic.practiceTask.scenario[lang]}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4 text-sm font-medium text-slate-800 dark:text-slate-100">
                <span>{topic.practiceTask.prompt[lang]}</span>
                <span className="font-mono text-lg font-bold text-[#0F5C4D] dark:text-emerald-400 tabular-nums shrink-0">
                  {practiceValue} {topic.practiceTask.unit}
                </span>
              </div>
              <input
                type="range"
                min={topic.practiceTask.min}
                max={topic.practiceTask.max}
                step={topic.practiceTask.step}
                value={practiceValue}
                onChange={(e) => {
                  setPracticeValue(Number(e.target.value));
                  setPracticeStatus('idle');
                }}
                className="w-full accent-[#0F5C4D] cursor-pointer"
              />
              <div className="flex justify-between text-xs font-mono text-slate-400">
                <span>
                  {topic.practiceTask.min} {topic.practiceTask.unit}
                </span>
                <span>{topic.practiceTask.formulaLabel}</span>
                <span>
                  {topic.practiceTask.max} {topic.practiceTask.unit}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCheckPractice}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl cursor-pointer"
              >
                {t.workspace.practiceCheckBtn}
              </button>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-[#0369A1]" />
                <span>{t.workspace.practiceHintBtn}</span>
              </button>
            </div>

            {showHint && (
              <div className="p-3.5 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-sm text-sky-900 dark:text-sky-200 font-mono">
                {topic.practiceTask.hint[lang]}
              </div>
            )}

            {practiceStatus === 'ok' && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                {t.workspace.practiceSuccess}
              </div>
            )}
            {practiceStatus === 'retry' && (
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-sm font-medium text-amber-800 dark:text-amber-300">
                {t.workspace.practiceTryAgain}
              </div>
            )}
          </div>
        )}

        {activeTab === 'game' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="text-xs font-semibold text-[#0369A1] dark:text-sky-400">
                  {t.workspace.gameTabTitle}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {topic.gameObjective[lang]}
                </p>
              </div>
              <Link
                to="/games"
                className="text-xs font-semibold text-[#0369A1] dark:text-sky-400 hover:underline whitespace-nowrap"
              >
                {t.workspace.openArenaBtn}
              </Link>
            </div>

            <GameEmbedSwitch
              kind={topic.recommendedGame}
              onCompleteScore={(score) => recordTopicGame(topic.id, topic.recommendedGame, score)}
            />
          </div>
        )}

        {activeTab === 'test' && (
          <div className="space-y-6 max-w-3xl">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {t.workspace.quizTitle}
            </h2>

            <div className="space-y-5">
              {topic.quiz.map((q, qIdx) => (
                <div
                  key={q.id}
                  className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0D161A] space-y-3"
                >
                  <div className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                    {qIdx + 1}. {q.question[lang]}
                  </div>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const chosen = answers[q.id] === optIdx;
                      const isCorrect = optIdx === q.correctIndex;
                      let cls =
                        'bg-white dark:bg-[#111C21] border-slate-200 dark:border-slate-700 hover:border-[#0369A1]';
                      if (quizSubmitted) {
                        if (isCorrect) {
                          cls =
                            'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                        } else if (chosen) {
                          cls =
                            'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-900 dark:text-amber-200';
                        }
                      } else if (chosen) {
                        cls =
                          'bg-sky-50 dark:bg-sky-950/40 border-[#0369A1] text-slate-900 dark:text-white';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${cls}`}
                        >
                          {opt[lang]}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                      {q.explanation[lang]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl cursor-pointer"
                >
                  {t.workspace.quizSubmitBtn}
                </button>
              ) : (
                <>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.workspace.quizScoreLabel}:{' '}
                    <span className="font-mono">
                      {correctCount} / {topic.quiz.length}
                    </span>{' '}
                    —{' '}
                    <span className={correctCount >= 2 ? 'text-emerald-600' : 'text-amber-600'}>
                      {correctCount >= 2 ? t.workspace.quizPassed : t.workspace.quizNeedsReview}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="px-4 py-2 text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {t.workspace.quizRetryBtn}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Station Prev / Next Bar */}
      <div className="flex items-center justify-between gap-4 pt-2">
        {prevTopic ? (
          <Link
            to={`/topic/${prevTopic.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C21] text-sm font-medium hover:border-[#0369A1]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {t.workspace.prevStation}: {String(prevTopic.id).padStart(2, '0')}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextTopic && (
          <Link
            to={`/topic/${nextTopic.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C21] text-sm font-medium hover:border-[#0F5C4D]"
          >
            <span>
              {t.workspace.nextStation}: {String(nextTopic.id).padStart(2, '0')}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
};
