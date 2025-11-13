export interface Todo {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  priority?: 'low' | 'medium' | 'high';
  completed: boolean;
  created_at: string;
  user_id: string;
}

export type TodoInsert = Omit<Todo, 'id' | 'created_at'>;
export type TodoUpdate = Partial<Omit<Todo, 'id' | 'created_at' | 'user_id'>>;
