import { useState } from 'react';
import { useLocalStorage } from '../hooks';
import type { Todo } from '../types';

export const TodoListDemo = () => {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [newTodo, setNewTodo] = useState('');

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      const todo: Todo = {
        id: Date.now().toString(),
        text: newTodo.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTodos([...todos, todo]);
      setNewTodo('');
    }
  };

  const handleToggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const activeTodos = todos.filter((t) => !t.completed).length;
  const completedTodos = todos.filter((t) => t.completed).length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Todo List Persistante
      </h3>

      <div className="space-y-6">
        {/* Add Todo */}
        <div className="flex gap-3">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
            placeholder="Nouvelle tâche..."
            className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 rounded-lg text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
          />
          <button
            onClick={handleAddTodo}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            ➕ Ajouter
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg text-center">
            <div className="text-sm text-blue-700 dark:text-blue-400 mb-1">
              Total
            </div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-300">
              {todos.length}
            </div>
          </div>

          <div className="p-4 bg-orange-100 dark:bg-orange-900/20 rounded-lg text-center">
            <div className="text-sm text-orange-700 dark:text-orange-400 mb-1">
              Actives
            </div>
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-300">
              {activeTodos}
            </div>
          </div>

          <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg text-center">
            <div className="text-sm text-green-700 dark:text-green-400 mb-1">
              Terminées
            </div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-300">
              {completedTodos}
            </div>
          </div>
        </div>

        {/* Todo List */}
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`p-4 rounded-lg flex items-center gap-3 transition-colors ${
                  todo.completed
                    ? 'bg-gray-100 dark:bg-gray-700/50'
                    : 'bg-gray-50 dark:bg-gray-700/30'
                }`}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span
                  className={`flex-1 ${
                    todo.completed
                      ? 'line-through text-gray-500 dark:text-gray-500'
                      : 'text-gray-800 dark:text-white'
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  🗑️
                </button>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-gray-400 dark:text-gray-500">
              Aucune tâche. Ajoutez-en une !
            </div>
          )}
        </div>

        {/* Actions */}
        {completedTodos > 0 && (
          <button
            onClick={handleClearCompleted}
            className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
          >
            Supprimer les tâches terminées ({completedTodos})
          </button>
        )}

        <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-400">
            💾 Vos tâches sont sauvegardées automatiquement !
          </p>
        </div>
      </div>
    </div>
  );
};