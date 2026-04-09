import { useLocalStorage } from '../hooks';

export const CounterStorageDemo = () => {
  const [count, setCount] = useLocalStorage<number>('persistent-counter', 0);
  const [step, setStep] = useLocalStorage<number>('counter-step', 1);

  const handleReset = () => {
    setCount(0);
    setStep(1);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Compteur Persistant
      </h3>

      <div className="space-y-6">
        {/* Counter Display */}
        <div className="p-12 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl text-center">
          <div className="text-8xl font-bold text-purple-600 dark:text-purple-400 mb-4">
            {count}
          </div>
          <div className="text-gray-600 dark:text-gray-400">
            Incréments de {step}
          </div>
        </div>

        {/* Step Selector */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Pas d'incrément : {step}
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[1, 5, 10, 50, 100].map((value) => (
              <button
                key={value}
                onClick={() => setStep(value)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  step === value
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setCount(count - step)}
            className="px-6 py-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold text-xl transition-colors"
          >
            − {step}
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-4 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-bold text-xl transition-colors"
          >
            🔄 Reset
          </button>
          <button
            onClick={() => setCount(count + step)}
            className="px-6 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-xl transition-colors"
          >
            + {step}
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setCount(0)}
            className="px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors"
          >
            Mettre à 0
          </button>
          <button
            onClick={() => setCount(count * 2)}
            className="px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            × 2 Doubler
          </button>
        </div>

        <div className="p-4 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
          <p className="text-sm text-purple-700 dark:text-purple-400">
            💾 Le compteur et le pas sont sauvegardés automatiquement !
          </p>
        </div>
      </div>
    </div>
  );
};