import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Monitor, Star, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { translations } from '../../i18n/translations';
import { TOPICS_DATA } from '../../data/topics';
import { Language } from '../../types/curriculum';
import { AnimatedCounter } from '../ui/AnimatedCounter';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang, theme, toggleTheme, projectorMode, toggleProjectorMode, progress, totalStars } =
    useApp();
  const t = translations[lang];
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const nextTopic =
    TOPICS_DATA.find((topic) => (progress.topics[topic.id]?.stars ?? 0) < 2) ?? TOPICS_DATA[0];

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/map', label: t.nav.map, end: false },
    { to: '/games', label: t.nav.games, end: false },
    { to: '/teacher', label: t.nav.teacher, end: false },
    { to: '/results', label: t.nav.results, end: false },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'uz', label: "O'Z" },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#0B1215] dark:text-slate-100 transition-colors duration-200">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0E181D]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-xl font-extrabold tracking-tight text-[#0F5C4D] dark:text-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded"
          >
            {t.brand}
          </Link>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded ${
                    isActive
                      ? 'text-[#0F5C4D] dark:text-emerald-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#0F5C4D] dark:bg-emerald-400 rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA on desktop + mobile drawer button */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={`/topic/${nextTopic.id}`}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0F5C4D] hover:bg-[#0B473B] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
            >
              {t.nav.startCta}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E181D] px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-50 text-[#0F5C4D] dark:bg-emerald-950/50 dark:text-emerald-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <Link
                to={`/topic/${nextTopic.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#0F5C4D] dark:bg-emerald-600 rounded-lg"
              >
                {t.nav.startCta}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Non-sticky Workspace Utility Bar: Language, Theme, Projector, Live XP & Stars */}
      <div className="border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#0D161A] print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label={t.toolbar.language}
              className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/80 dark:bg-slate-800/90"
            >
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === item.code
                      ? 'bg-white dark:bg-slate-900 text-[#0F5C4D] dark:text-emerald-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Theme Switch */}
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111C21] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#0369A1]" />
                  <span>{t.toolbar.themeDark}</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.toolbar.themeLight}</span>
                </>
              )}
            </button>

            {/* Projector Mode */}
            <button
              type="button"
              onClick={toggleProjectorMode}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                projectorMode
                  ? 'border-[#0369A1] bg-sky-50 text-[#0369A1] dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-700'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111C21] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>{projectorMode ? t.toolbar.projectorOn : t.toolbar.projectorOff}</span>
            </button>
          </div>

          {/* Live XP & Stars Readout (unboxed clean typography) */}
          <Link
            to="/results"
            className="flex items-center gap-4 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#0F5C4D] dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
          >
            <span className="inline-flex items-center gap-1">
              <span className="text-slate-500 dark:text-slate-400">{t.toolbar.xpLabel}:</span>
              <AnimatedCounter
                value={progress.totalXP}
                className="font-bold text-[#0F5C4D] dark:text-emerald-400"
              />
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706]" />
              <AnimatedCounter value={totalStars} suffix="/30" className="font-bold text-slate-900 dark:text-slate-100" />
            </span>
          </Link>
        </div>
      </div>

      {/* Smooth Route Content */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E181D] mt-16 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
          <p className="max-w-xl">{t.footer.tagline}</p>
          <p className="text-xs">{t.footer.localNotice}</p>
        </div>
      </footer>
    </div>
  );
};
