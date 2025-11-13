import React, { useEffect, useState } from 'react';
import { Trash2, CheckCircle2, Circle } from 'lucide-react';
import { useTodo } from '../context/TodoContext';
import { Todo } from '../types/todo';
import AddTodoModal from './AddTodoModal';

export default function TodoList() {
  const { todos, loading, fetchTodos, updateTodo, deleteTodo } = useTodo();
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleToggleComplete = async (todo: Todo) => {
    await updateTodo(todo.id, { completed: !todo.completed });
  };

  const handleDeleteTodo = async (id: string) => {
    if (window.confirm('このTodoを削除しますか？')) {
      await deleteTodo(id);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Todo List</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors"
          >
            + Add
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-blue-600 border-t-transparent"></div>
          </div>
        ) : todos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No todos yet</p>
          </div>
        ) : (
          <ul className="space-y-2">
            {todos.map(todo => (
              <li
                key={todo.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors group"
              >
                <button
                  onClick={() => handleToggleComplete(todo)}
                  className="flex-shrink-0 text-gray-400 hover:text-blue-600 transition-colors"
                >
                  {todo.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <Circle className="w-5 h-5" />
                  )}
                </button>
                <span
                  className={`flex-1 ${
                    todo.completed ? 'line-through text-gray-400' : 'text-gray-900'
                  }`}
                >
                  {todo.title}
                </span>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="flex-shrink-0 text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showAddModal && <AddTodoModal onClose={() => setShowAddModal(false)} />}
    </div>
  );
}
