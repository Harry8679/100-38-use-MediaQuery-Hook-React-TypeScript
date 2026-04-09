import { BasicLocalStorageDemo } from './BasicLocalStorageDemo';
import { TodoListDemo } from './TodoListDemo';
import { UserPreferencesDemo } from './UserPreferencesDemo';
import { ShoppingCartDemo } from './ShoppingCartDemo';
import { FormPersistenceDemo } from './FormPersistenceDemo';
import { ThemeStorageDemo } from './ThemeStorageDemo';
import { CounterStorageDemo } from './CounterStorageDemo';

export const LocalStorageDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            🎨 useLocalStorage Hook
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">
            Projet 38/100 • Data Persistence
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            Persistance des données avec localStorage et synchronisation cross-tab
          </p>
        </div>

        {/* Demos */}
        <div className="space-y-8">
          {/* Row 1 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <BasicLocalStorageDemo />
            <TodoListDemo />
          </div>

          {/* Row 2 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <UserPreferencesDemo />
            <ShoppingCartDemo />
          </div>

          {/* Row 3 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <FormPersistenceDemo />
            <ThemeStorageDemo />
          </div>

          {/* Row 4 */}
          <CounterStorageDemo />

          {/* Features */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              ✨ Fonctionnalités
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Persistence</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Données sauvegardées
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Auto-sync</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Synchronisation auto
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Cross-tab</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Multi-onglets
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">JSON Support</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Objets complexes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Error Handling</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Gestion d'erreurs
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">SSR Safe</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Compatible SSR
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Generic Types</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Types génériques
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Type-Safe</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    100% TypeScript
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Code Examples */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              💻 Exemples d'utilisation
            </h2>

            <div className="space-y-6">
              {/* Basic Usage */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Utilisation basique :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`import { useLocalStorage } from './hooks';

const [name, setName] = useLocalStorage<string>('name', 'John');

// Utilisez comme useState normal
setName('Alice');

// Les données sont automatiquement sauvegardées dans localStorage`}
                </pre>
              </div>

              {/* Complex Objects */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Objets complexes :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`interface User {
  name: string;
  email: string;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
}

const [user, setUser] = useLocalStorage<User>('user', {
  name: '',
  email: '',
  preferences: {
    theme: 'light',
    notifications: true,
  },
});

// Mise à jour partielle
setUser({
  ...user,
  preferences: {
    ...user.preferences,
    theme: 'dark',
  },
});`}
                </pre>
              </div>

              {/* Arrays */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Tableaux :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);

// Ajouter un todo
const addTodo = (text: string) => {
  setTodos([...todos, {
    id: Date.now().toString(),
    text,
    completed: false,
  }]);
};

// Supprimer un todo
const removeTodo = (id: string) => {
  setTodos(todos.filter(todo => todo.id !== id));
};`}
                </pre>
              </div>

              {/* Shopping Cart */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Panier d'achat :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const [cart, setCart] = useLocalStorage<CartItem[]>('cart', []);

const addToCart = (product: Product) => {
  const existing = cart.find(item => item.id === product.id);
  
  if (existing) {
    setCart(cart.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  } else {
    setCart([...cart, { ...product, quantity: 1 }]);
  }
};`}
                </pre>
              </div>

              {/* Form Persistence */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Formulaire persistant :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [formData, setFormData] = useLocalStorage('form', {
  name: '',
  email: '',
  message: '',
});

const handleChange = (field: string, value: string) => {
  setFormData({ ...formData, [field]: value });
};

const handleSubmit = async () => {
  await sendForm(formData);
  // Réinitialiser après envoi
  setFormData({ name: '', email: '', message: '' });
};`}
                </pre>
              </div>

              {/* Theme Persistence */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Thème persistant :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');

useEffect(() => {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}, [theme]);

const toggleTheme = () => {
  setTheme(theme === 'light' ? 'dark' : 'light');
};`}
                </pre>
              </div>

              {/* Functional Updates */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Mises à jour fonctionnelles :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [count, setCount] = useLocalStorage<number>('count', 0);

// Comme useState, supporte les fonctions
setCount(prevCount => prevCount + 1);

// Utile pour éviter les problèmes de closure
const increment = () => {
  setCount(c => c + 1);
};`}
                </pre>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">🎯 Cas d'usage courants</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>⚙️</span> Préférences
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Thème (light/dark)</li>
                  <li>• Langue</li>
                  <li>• Taille de police</li>
                  <li>• Notifications</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>🛒</span> E-commerce
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Panier d'achat</li>
                  <li>• Wishlist</li>
                  <li>• Produits vus récemment</li>
                  <li>• Filtres de recherche</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>📝</span> Formulaires
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Brouillons auto-sauvegardés</li>
                  <li>• Données de formulaire</li>
                  <li>• Progression multi-étapes</li>
                  <li>• Champs pré-remplis</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>📊</span> État Application
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Todo lists</li>
                  <li>• Notes</li>
                  <li>• Historique de navigation</li>
                  <li>• Sessions utilisateur</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};