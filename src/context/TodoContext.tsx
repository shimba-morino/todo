import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Todo, TodoInsert, TodoUpdate } from '../types/todo';

interface TodoContextType {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  addTodo: (todo: TodoInsert) => Promise<void>;
  updateTodo: (id: string, updates: TodoUpdate) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  fetchTodos: () => Promise<void>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // TODO: Implement Supabase fetch
      setTodos([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, []);

  const addTodo = useCallback(async (todo: TodoInsert) => {
    setError(null);
    try {
      // TODO: Implement Supabase insert
      const newTodo: Todo = {
        ...todo,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
      };
      setTodos(prev => [...prev, newTodo]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add todo');
    }
  }, []);

  const updateTodo = useCallback(async (id: string, updates: TodoUpdate) => {
    setError(null);
    try {
      // TODO: Implement Supabase update
      setTodos(prev =>
        prev.map(todo => (todo.id === id ? { ...todo, ...updates } : todo))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo');
    }
  }, []);

  const deleteTodo = useCallback(async (id: string) => {
    setError(null);
    try {
      // TODO: Implement Supabase delete
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete todo');
    }
  }, []);

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        error,
        addTodo,
        updateTodo,
        deleteTodo,
        fetchTodos,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
}
