import { Todo, TodoFormData } from '@/types/todo';
import { generateUUID } from '@/utils/helpers';
import React, { createContext, ReactNode, useCallback, useContext, useState } from 'react';

interface TodoContextType {
  todos: Todo[];
  addTodo: (todoData: TodoFormData) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleComplete: (id: string) => void;
  getTodoById: (id: string) => Todo | undefined;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

// Initial todos for development


export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = useCallback((todoData: TodoFormData) => {
    const newTodo: Todo = {
      id: generateUUID(),
      ...todoData,
      createdAt: new Date(),
      isCompleted: false,
    };
    
    setTodos(prev => [newTodo, ...prev]);
  }, []);

  const updateTodo = useCallback((id: string, updates: Partial<Todo>) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id ? { ...todo, ...updates } : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const toggleComplete = useCallback((id: string) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id 
          ? { 
              ...todo, 
              isCompleted: !todo.isCompleted,
              completedAt: !todo.isCompleted ? new Date() : undefined
            }
          : todo
      )
    );
  }, []);

  const getTodoById = useCallback((id: string) => {
    return todos.find(todo => todo.id === id);
  }, [todos]);

  const contextValue = React.useMemo(
    () => ({
      todos,
      addTodo,
      updateTodo,
      deleteTodo,
      toggleComplete,
      getTodoById,
    }),
    [todos, addTodo, updateTodo, deleteTodo, toggleComplete, getTodoById]
  );

  return (
    <TodoContext.Provider value={contextValue}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within TodoProvider');
  }
  return context;
}
