import { useLocalStorage } from '../hooks';
import type { UserPreferences } from '../types';

export const UserPreferencesDemo = () => {
  const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
    'user-preferences',
    {
      theme: 'light',
      language: 'fr',
      notifications: true,
      fontSize: 'medium',
    }
  );

  const handleReset = () => {
    setPreferences({
      theme: 'light',
      language: 'fr',
      notifications: true,
      fontSize: 'medium',
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Préférences Utilisateur
      </h3>

      <div className="space-y-6">
        {/* Theme */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Thème
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['light', 'dark', 'auto'] as const).map((theme) => (
              <button
                key={theme}
                onClick={() => setPreferences({ ...preferences, theme })}
                className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                  preferences.theme === theme
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {theme === 'light' && '☀️ Clair'}
                {theme === 'dark' && '🌙 Sombre'}
                {theme === 'auto' && '🔄 Auto'}
              </button>
            ))}
          </div>
        </div>

        {/* Language */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Langue
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['fr', 'en', 'es'] as const).map((language) => (
              <button
                key={language}
                onClick={() => setPreferences({ ...preferences, language })}
                className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                  preferences.language === language
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {language === 'fr' && '🇫🇷 Français'}
                {language === 'en' && '🇬🇧 English'}
                {language === 'es' && '🇪🇸 Español'}
              </button>
            ))}
          </div>
        </div>

        {/* Font Size */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Taille de police
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['small', 'medium', 'large'] as const).map((fontSize) => (
              <button
                key={fontSize}
                onClick={() => setPreferences({ ...preferences, fontSize })}
                className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                  preferences.fontSize === fontSize
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {fontSize === 'small' && 'Petit'}
                {fontSize === 'medium' && 'Moyen'}
                {fontSize === 'large' && 'Grand'}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔔</span>
            <div>
              <div className="font-semibold text-gray-800 dark:text-white">
                Notifications
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Recevoir des notifications
              </div>
            </div>
          </div>
          <button
            onClick={() =>
              setPreferences({
                ...preferences,
                notifications: !preferences.notifications,
              })
            }
            className={`relative w-14 h-8 rounded-full transition-colors ${
              preferences.notifications ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <div
              className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                preferences.notifications ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Preview */}
        <div className="p-6 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl">
          <h4 className="font-bold text-gray-800 dark:text-white mb-4">
            Aperçu des préférences :
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Thème :</span>
              <span className="font-semibold text-gray-800 dark:text-white">
                {preferences.theme}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Langue :</span>
              <span className="font-semibold text-gray-800 dark:text-white">
                {preferences.language}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Police :</span>
              <span className="font-semibold text-gray-800 dark:text-white">
                {preferences.fontSize}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Notifications :</span>
              <span className="font-semibold text-gray-800 dark:text-white">
                {preferences.notifications ? 'Activées' : 'Désactivées'}
              </span>
            </div>
          </div>
        </div>

        {/* Reset */}
        <button
          onClick={handleReset}
          className="w-full px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
        >
          🔄 Réinitialiser les préférences
        </button>
      </div>
    </div>
  );
};