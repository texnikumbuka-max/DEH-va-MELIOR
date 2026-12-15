import React, { useState } from 'react';
import { Compass, Droplets, Layers, Sprout } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import { GameKind } from '../types/curriculum';
import { GameEmbedSwitch } from '../components/games/MethodologicalGames';
import { Card3D } from '../components/ui/Card3D';

export const GamesArenaPage: React.FC = () => {
  const { lang, progress } = useApp();
  const t = translations[lang];
  const [activeGame, setActiveGame] = useState<GameKind>('moisture_balance');

  const gamesList: {
    kind: GameKind;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      kind: 'moisture_balance',
      title: t.games.moistureGame.title,
      desc: t.games.moistureGame.desc,
      icon: Droplets,
    },
    {
      kind: 'seed_lab',
      title: t.games.seedGame.title,
      desc: t.games.seedGame.desc,
      icon: Sprout,
    },
    {
      kind: 'field_quest',
      title: t.games.questGame.title,
      desc: t.games.questGame.desc,
      icon: Compass,
    },
    {
      kind: 'term_duet',
      title: t.games.duetGame.title,
      desc: t.games.duetGame.desc,
      icon: Layers,
    },
  ];

  const currentMeta = gamesList.find((g) => g.kind === activeGame) ?? gamesList[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 space-y-8">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs sm:text-sm font-medium text-[#0369A1] dark:text-sky-400">
          {t.games.kicker}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white [text-wrap:balance]">
          {t.games.title}
        </h1>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{t.games.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {gamesList.map((g) => {
          const Icon = g.icon;
          const isSelected = activeGame === g.kind;
          const best = progress.arenaHighScores[g.kind] || 0;
          return (
            <Card3D key={g.kind}>
              <button
                type="button"
                onClick={() => setActiveGame(g.kind)}
                className={`w-full h-full text-left rounded-2xl p-5 border transition-colors flex flex-col justify-between gap-4 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F5C4D] text-white border-[#0F5C4D] dark:bg-emerald-700 dark:border-emerald-600'
                    : 'bg-white dark:bg-[#111C21] border-slate-200 dark:border-slate-800 hover:border-[#0369A1]'
                }`}
              >
                <div className="space-y-2">
                  <Icon
                    className={`w-5 h-5 ${
                      isSelected ? 'text-emerald-200' : 'text-[#0369A1] dark:text-sky-400'
                    }`}
                  />
                  <h2 className="font-display text-base font-bold leading-snug">{g.title}</h2>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? 'text-emerald-100' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {g.desc}
                  </p>
                </div>

                <div
                  className={`pt-3 border-t text-xs font-mono font-semibold flex items-center justify-between ${
                    isSelected
                      ? 'border-emerald-600 text-emerald-100'
                      : 'border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <span>{t.games.bestScore}</span>
                  <span>{best}/100</span>
                </div>
              </button>
            </Card3D>
          );
        })}
      </div>

      {/* Active Game Workbench */}
      <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {currentMeta.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{currentMeta.desc}</p>
        </div>

        <GameEmbedSwitch kind={activeGame} />
      </div>
    </div>
  );
};
