import { useLocalStorage } from '../hooks';

export const BasicLocalStorageDemo = () => {
  const [name, setName] = useLocalStorage<string>('demo-name', '');
  const [count, setCount] = useLocalStorage<number>('demo-count', 0);

  const handleReset = () => {
    setName('');
    setCount(0);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        LocalStorage Basique
      </h3>

      <div className="space-y-6">
        {/* Name Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Votre nom
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Entrez votre nom..."
            className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 rounded-lg text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
          />
        </div>

        {/* Counter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Compteur : {count}
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setCount(count - 1)}
              className="flex-1 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
            >
              - 1
            </button>
            <button
              onClick={() => setCount(count + 1)}
              className="flex-1 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
            >
              + 1
            </button>
          </div>
        </div>

        {/* Display */}
        <div className="p-6 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl text-center">
          <div className="text-lg text-gray-600 dark:text-gray-400 mb-2">
            Bonjour,
          </div>
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
            {name || 'Visiteur'}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-500">
            Vous avez cliqué {count} fois
          </div>
        </div>

        {/* Reset */}
        <button
          onClick={handleReset}
          className="w-full px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
        >
          🗑️ Réinitialiser
        </button>

        {/* Info */}
        <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg">
          <p className="text-sm text-green-700 dark:text-green-400">
            💡 Rafraîchissez la page ! Vos données sont sauvegardées automatiquement dans localStorage.
          </p>
        </div>
      </div>
    </div>
  );
};