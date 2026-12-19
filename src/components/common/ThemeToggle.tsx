'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Sun, Moon } from 'lucide-react';

const THEME_KEY = 'ropelink-theme';

export default function ThemeToggle() {
  const t = useTranslations('nav');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isLight = document.documentElement.classList.contains('light');
    setTheme(isLight ? 'light' : 'dark');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(next);
    document.documentElement.style.colorScheme = next;
  };

  const label = theme === 'dark' ? t('themeToggleLight') : t('themeToggleDark');

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-border bg-card/80 text-muted-text hover:text-theme-text hover:border-theme-accent/50 focus:outline-none focus:ring-2 focus:ring-theme-accent transition-colors cursor-pointer shrink-0"
    >
      {!mounted || theme === 'dark' ? (
        <Sun className="w-4 h-4 text-theme-accent" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-theme-accent" aria-hidden="true" />
      )}
    </button>
  );
}
