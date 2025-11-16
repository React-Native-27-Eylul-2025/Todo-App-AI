# RFC-003: State Yönetimi

## Meta Bilgiler
- **RFC Numarası**: 003
- **Başlık**: TODO Uygulaması - State Yönetimi
- **Yazar**: Development Team
- **Durum**: Taslak
- **Tarih**: 16 Kasım 2025
- **Bağlı RFC**: RFC-001, RFC-002

## Özet

Bu RFC, TODO uygulamasının state yönetimi stratejisini, Context API kullanımını ve data flow'unu detaylandırır. Uygulama, harici state management kütüphaneleri (Redux, MobX) kullanmadan React Context API ile yönetilecektir.

## Motivasyon

Basit bir TODO uygulaması için Redux gibi ağır kütüphaneler gereksizdir. React Context API, bu uygulamanın ihtiyaçlarını karşılamak için yeterli esneklik ve performans sağlar.

## State Yapısı

### 1. Global State (TodoContext)

```typescript
interface TodoState {
  todos: Todo[];
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleComplete: (id: string) => void;
  getTodoById: (id: string) => Todo | undefined;
}
```

### 2. Todo Data Model

```typescript
interface Todo {
  id: string;              // UUID
  title: string;           // Max 100 char
  description?: string;    // Max 500 char, optional
  createdAt: Date;         // Auto-generated
  completedAt?: Date;      // Set when isCompleted = true
  isCompleted: boolean;    // Default: false
}
```

## Context Implementation

### 1. TodoContext & Provider

**Konum**: `contexts/TodoContext.tsx`

```typescript
import React, { createContext, useContext, useState, useCallback } from 'react';

// Context Type
interface TodoContextType {
  todos: Todo[];
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'isCompleted'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleComplete: (id: string) => void;
  getTodoById: (id: string) => Todo | undefined;
}

// Context Creation
const TodoContext = createContext<TodoContextType | undefined>(undefined);

// Provider Component
export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Add new todo
  const addTodo = useCallback((todoData: Omit<Todo, 'id' | 'createdAt' | 'isCompleted'>) => {
    const newTodo: Todo = {
      id: generateUUID(),
      ...todoData,
      createdAt: new Date(),
      isCompleted: false,
    };
    
    setTodos(prev => [newTodo, ...prev]); // Newest first
  }, []);

  // Update existing todo
  const updateTodo = useCallback((id: string, updates: Partial<Todo>) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id ? { ...todo, ...updates } : todo
      )
    );
  }, []);

  // Delete todo
  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  // Toggle completion status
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

  // Get single todo by ID
  const getTodoById = useCallback((id: string) => {
    return todos.find(todo => todo.id === id);
  }, [todos]);

  return (
    <TodoContext.Provider 
      value={{ 
        todos, 
        addTodo, 
        updateTodo, 
        deleteTodo, 
        toggleComplete,
        getTodoById
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

// Custom Hook
export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within TodoProvider');
  }
  return context;
}
```

### 2. Helper Functions

**Konum**: `utils/helpers.ts`

```typescript
// UUID Generator (simple version)
export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Date formatter
export function formatDate(date: Date, locale: string = 'tr-TR'): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

// Get relative time (opsiyonel)
export function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Şimdi';
  if (diffMins < 60) return `${diffMins} dakika önce`;
  if (diffHours < 24) return `${diffHours} saat önce`;
  if (diffDays < 7) return `${diffDays} gün önce`;
  
  return formatDate(date);
}
```

## State Flow Diyagramları

### 1. Todo Oluşturma Flow

```
User Action (AddTodoButton press)
    ↓
Open TodoForm Modal
    ↓
User fills form & submits
    ↓
TodoForm calls addTodo()
    ↓
TodoContext updates state
    ↓
All consuming components re-render
    ↓
TodoListScreen shows new item
```

### 2. Todo Tamamlama Flow

```
User taps Checkbox on TodoItem
    ↓
TodoItem calls onToggleComplete(id)
    ↓
Screen calls toggleComplete(id)
    ↓
TodoContext updates state
    ↓
Todo moves to completed (isCompleted=true, completedAt=now)
    ↓
TodoListScreen removes item
    ↓
HistoryScreen shows item
```

### 3. Todo Düzenleme Flow

```
User taps TodoItem
    ↓
Navigate to TodoDetailScreen
    ↓
User taps Edit button
    ↓
Open TodoForm Modal (edit mode)
    ↓
User edits & submits
    ↓
TodoForm calls updateTodo(id, updates)
    ↓
TodoContext updates state
    ↓
TodoDetailScreen shows updated data
```

## Local State Kullanımı

Context'ten ayrı olarak, bazı componentler local state kullanacak:

### 1. Form State

```typescript
// TodoForm component
const [title, setTitle] = useState(todo?.title || '');
const [description, setDescription] = useState(todo?.description || '');
const [errors, setErrors] = useState<FormErrors>({});
```

### 2. Modal State

```typescript
// TodoListScreen
const [isAddModalVisible, setIsAddModalVisible] = useState(false);
const [isEditModalVisible, setIsEditModalVisible] = useState(false);
```

### 3. Loading/Error State (Future)

```typescript
// For async operations in the future
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
```

## Computed Values (Derived State)

Context'ten türetilen değerler:

```typescript
// Hooks veya component içinde
const activeTodos = todos.filter(t => !t.isCompleted);
const completedTodos = todos.filter(t => t.isCompleted)
  .sort((a, b) => (b.completedAt?.getTime() || 0) - (a.completedAt?.getTime() || 0));

const activeTodoCount = activeTodos.length;
const completionRate = todos.length > 0 
  ? (completedTodos.length / todos.length) * 100 
  : 0;
```

### Custom Hooks for Derived State

**Konum**: `hooks/useTodoStats.ts`

```typescript
export function useTodoStats() {
  const { todos } = useTodos();

  const stats = useMemo(() => {
    const active = todos.filter(t => !t.isCompleted);
    const completed = todos.filter(t => t.isCompleted);
    
    return {
      total: todos.length,
      active: active.length,
      completed: completed.length,
      completionRate: todos.length > 0 
        ? Math.round((completed.length / todos.length) * 100) 
        : 0,
    };
  }, [todos]);

  return stats;
}
```

## Performance Optimizations

### 1. Memoization

```typescript
// Context value memoization
const contextValue = useMemo(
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
```

### 2. Callback Memoization

```typescript
// All context methods use useCallback
const addTodo = useCallback((todoData) => {
  // ...
}, []); // Dependencies array empty since we use functional setState
```

### 3. Selector Pattern

```typescript
// useTodoById hook - prevents unnecessary re-renders
export function useTodoById(id: string) {
  const { todos } = useTodos();
  
  return useMemo(
    () => todos.find(t => t.id === id),
    [todos, id]
  );
}
```

## Initial Data (Development)

Development sırasında test için initial data:

```typescript
const INITIAL_TODOS: Todo[] = [
  {
    id: '1',
    title: 'Uygulamayı bitir',
    description: 'Todo uygulamasını tamamla',
    createdAt: new Date('2025-11-15T10:00:00'),
    isCompleted: false,
  },
  {
    id: '2',
    title: 'Alışveriş yap',
    description: 'Ekmek, süt, yumurta',
    createdAt: new Date('2025-11-14T15:30:00'),
    completedAt: new Date('2025-11-15T09:00:00'),
    isCompleted: true,
  },
];

// Provider'da kullanım (sadece development)
const [todos, setTodos] = useState<Todo[]>(__DEV__ ? INITIAL_TODOS : []);
```

## Error Handling

### 1. Context Provider Error

```typescript
export function useTodos() {
  const context = useContext(TodoContext);
  
  if (!context) {
    throw new Error(
      'useTodos must be used within a TodoProvider. ' +
      'Wrap your app with <TodoProvider>.'
    );
  }
  
  return context;
}
```

### 2. Invalid Todo Operations

```typescript
const updateTodo = useCallback((id: string, updates: Partial<Todo>) => {
  setTodos(prev => {
    const todoExists = prev.some(t => t.id === id);
    
    if (!todoExists) {
      console.warn(`Todo with id ${id} not found`);
      return prev;
    }
    
    return prev.map(todo => 
      todo.id === id ? { ...todo, ...updates } : todo
    );
  });
}, []);
```

## Testing Strategy

### 1. Context Tests

```typescript
// TodoContext.test.tsx
describe('TodoContext', () => {
  test('addTodo creates new todo', () => {
    const { result } = renderHook(() => useTodos(), {
      wrapper: TodoProvider,
    });
    
    act(() => {
      result.current.addTodo({ title: 'Test Todo' });
    });
    
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe('Test Todo');
  });
  
  test('toggleComplete marks todo as completed', () => {
    // ...
  });
});
```

### 2. Hook Tests

```typescript
// useTodoStats.test.ts
describe('useTodoStats', () => {
  test('calculates correct statistics', () => {
    // Mock TodoProvider with sample data
    // Test stats calculations
  });
});
```

## Migration Path (Future)

Gelecekte AsyncStorage veya backend eklenirse:

```typescript
// Phase 1: Add persistence layer
const [todos, setTodos] = useState<Todo[]>([]);

useEffect(() => {
  loadTodosFromStorage().then(setTodos);
}, []);

useEffect(() => {
  saveTodosToStorage(todos);
}, [todos]);

// Phase 2: Add API layer
// Replace local state with API calls + optimistic updates
```

## Alternatibler

### 1. Redux Toolkit
**Red**: Over-engineering for this simple app. Context API is sufficient.

### 2. Zustand
**Red**: While lighter than Redux, still unnecessary for this scope.

### 3. Jotai/Recoil
**Red**: Atomic state management overkill for single todo list.

### 4. useReducer
**Kararsız**: Context + useReducer combination could work, but useState is simpler for this case.

## Açık Sorular

1. ❓ Undo/Redo functionality eklenecek mi? (requires state history)
2. ❓ Todo filtreleme/arama özelliği? (requires additional state)
3. ❓ Offline support gelecekte eklenecek mi? (affects architecture)

## Başarı Kriterleri

1. ✅ Context tüm gerekli operasyonları sağlıyor
2. ✅ Re-render performansı optimize edilmiş
3. ✅ Type safety tam sağlanmış (TypeScript)
4. ✅ Error handling robust
5. ✅ Test coverage yeterli

---

**Güncellemeler:**
- v1.0 - İlk taslak oluşturuldu (16 Kasım 2025)
