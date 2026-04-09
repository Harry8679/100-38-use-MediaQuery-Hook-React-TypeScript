import { useEffect } from 'react';
import { useLocalStorage } from '../hooks';

export const ThemeStorageDemo = () => {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('app-theme', 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Thème Persistant
      </h3>

      <div className="space-y-6">
        {/* Theme Display */}
        <div className={`p-12 rounded-xl text-center transition-all ${
          theme === 'dark'
            ? 'bg-gray-900 text-white'
            : 'bg-gray-100 text-gray-900'
        }`}>
          <div className="text-6xl mb-4">
            {theme === 'dark' ? '🌙' : '☀️'}
          </div>
          <div className="text-3xl font-bold mb-2">
            {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </div>
          <div className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
            Thème actuel
          </div>
        </div>

        {/* Theme Selector */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setTheme('light')}
            className={`p-6 rounded-xl transition-all ${
              theme === 'light'
                ? 'bg-yellow-100 dark:bg-yellow-900/20 scale-105 ring-4 ring-yellow-500'
                : 'bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <div className="text-5xl mb-3">☀️</div>
            <div className={`font-bold ${
              theme === 'light'
                ? 'text-yellow-700 dark:text-yellow-400'
                : 'text-gray-700 dark:text-gray-400'
            }`}>
              Light Mode
            </div>
          </button>

          <button
            onClick={() => setTheme('dark')}
            className={`p-6 rounded-xl transition-all ${
              theme === 'dark'
                ? 'bg-blue-100 dark:bg-blue-900/20 scale-105 ring-4 ring-blue-500'
                : 'bg-gray-100 dark:bg-gray-700/50 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <div className="text-5xl mb-3">🌙</div>
            <div className={`font-bold ${
              theme === 'dark'
                ? 'text-blue-700 dark:text-blue-400'
                : 'text-gray-700 dark:text-gray-400'
            }`}>
              Dark Mode
            </div>
          </button>
        </div>

        {/* Info */}
        <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-400">
            💾 Votre préférence de thème est sauvegardée et appliquée à toute l'application !
          </p>
        </div>
      </div>
    </div>
  );
};