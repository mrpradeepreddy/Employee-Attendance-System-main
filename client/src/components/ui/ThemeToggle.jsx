import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-200 shadow-sm hover:shadow-md transition"
      type="button"
    >
      {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
      {theme === 'dark' ? 'Dark' : 'Light'}
    </button>
  );
};

export default ThemeToggle;



