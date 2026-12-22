import { useContext } from 'react';
import { AppContext } from '../_app';

const options = [
  { value: 'light', label: 'Light', icon: '☀' },
  { value: 'dark', label: 'Dark', icon: '◐' },
  { value: 'system', label: 'System', icon: '⌘' },
];

export default function ThemeToggle({ compact = false }) {
  const { themePreference, setThemePreference } = useContext(AppContext);

  if (compact) {
    return (
      <select
        aria-label="Theme"
        value={themePreference}
        onChange={(event) => setThemePreference(event.target.value)}
        className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-950 outline-none transition focus:border-sky-500 dark:border-white/10 dark:bg-slate-900 dark:text-white"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="flex items-center rounded-xl border border-slate-200 bg-white/70 p-1 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={themePreference === option.value}
          title={`${option.label} theme`}
          onClick={() => setThemePreference(option.value)}
          className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition ${
            themePreference === option.value
              ? 'bg-slate-900 text-white shadow dark:bg-white dark:text-slate-900'
              : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
          }`}
        >
          <span aria-hidden="true" className="text-sm">{option.icon}</span>
          <span className="hidden sm:inline">{option.label}</span>
        </button>
      ))}
    </div>
  );
}
