import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

const ThemeToggle = () => {
  const { isLight, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="hidden md:flex fixed bottom-24 right-6 z-50 w-12 h-12 rounded-full bg-primary text-primary-foreground items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 opacity-90 hover:opacity-100"
      aria-label="Toggle theme"
    >
      {isLight ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
};

export default ThemeToggle;
