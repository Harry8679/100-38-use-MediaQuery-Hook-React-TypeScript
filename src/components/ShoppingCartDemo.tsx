import { useLocalStorage } from '../hooks';
import type { CartItem } from '../types';

export const ShoppingCartDemo = () => {
  const [cart, setCart] = useLocalStorage<CartItem[]>('shopping-cart', []);

  const products = [
    { id: '1', name: 'iPhone 15 Pro', price: 1199, image: '📱' },
    { id: '2', name: 'MacBook Pro', price: 2499, image: '💻' },
    { id: '3', name: 'AirPods Pro', price: 249, image: '🎧' },
    { id: '4', name: 'iPad Air', price: 599, image: '📱' },
  ];

  const addToCart = (product: typeof products[0]) => {
    const existingItem = cart.find((item) => item.id === product.id);
    
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Panier Persistant
      </h3>

      <div className="space-y-6">
        {/* Products */}
        <div>
          <h4 className="font-bold text-gray-800 dark:text-white mb-4">
            Produits disponibles
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
              >
                <div className="text-4xl text-center mb-2">{product.image}</div>
                <div className="font-semibold text-gray-800 dark:text-white text-sm mb-1 text-center">
                  {product.name}
                </div>
                <div className="text-blue-600 dark:text-blue-400 font-bold text-center mb-3">
                  ${product.price}
                </div>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-semibold transition-colors"
                >
                  ➕ Ajouter
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Summary */}
        <div className="p-4 bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-gray-800 dark:text-white">
              Articles dans le panier :
            </span>
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {itemCount}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-800 dark:text-white">
              Total :
            </span>
            <span className="text-2xl font-bold text-green-600 dark:text-green-400">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Cart Items */}
        {cart.length > 0 ? (
          <div className="space-y-3">
            <h4 className="font-bold text-gray-800 dark:text-white">
              Votre panier
            </h4>
            {cart.map((item) => (
              <div
                key={item.id}
                className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg flex items-center gap-4"
              >
                <div className="text-3xl">{item.image}</div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-800 dark:text-white">
                    {item.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    ${item.price} × {item.quantity}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 rounded-lg font-bold transition-colors"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-bold text-gray-800 dark:text-white">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-8 h-8 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 rounded-lg font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
                <div className="font-bold text-blue-600 dark:text-blue-400 w-20 text-right">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  🗑️
                </button>
              </div>
            ))}
            
            <button
              onClick={clearCart}
              className="w-full px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
            >
              🗑️ Vider le panier
            </button>
          </div>
        ) : (
          <div className="p-12 text-center text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            Votre panier est vide
          </div>
        )}

        <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg">
          <p className="text-sm text-green-700 dark:text-green-400">
            💾 Votre panier est sauvegardé automatiquement !
          </p>
        </div>
      </div>
    </div>
  );
};