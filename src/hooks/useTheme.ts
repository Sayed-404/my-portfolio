import { useCallback, useEffect, useState } from 'react';

const THEME_EVENT = 'portfolio-theme-change';

const isLightNow = () => document.documentElement.classList.contains('light');

export const useTheme = () => {
  const [isLight, setIsLight] = useState(isLightNow);

  useEffect(() => {
    if (localStorage.getItem('theme') === 'light') {
      document.documentElement.classList.add('light');
    }
    setIsLight(isLightNow());

    const sync = () => setIsLight(isLightNow());
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = !isLightNow();
    document.documentElement.classList.toggle('light', next);
    localStorage.setItem('theme', next ? 'light' : 'dark');
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return { isLight, toggleTheme };
};
