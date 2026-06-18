import { FiSun, FiMoon } from 'react-icons/fi';

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-text-light dark:text-text-dark">
          Todo App
        </h1>
        <p className="text-muted-light dark:text-muted-dark mt-1">
          Manage your tasks efficiently
        </p>
      </div>
      <button
        onClick={toggleTheme}
        className="p-3 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark text-text-light dark:text-text-dark hover:shadow-md transition-all duration-200"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
      </button>
    </header>
  );
}
