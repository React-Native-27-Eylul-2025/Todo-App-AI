# RFC-002: Komponent Mimarisi

## Meta Bilgiler
- **RFC Numarası**: 002
- **Başlık**: TODO Uygulaması - Komponent Mimarisi
- **Yazar**: Development Team
- **Durum**: Taslak
- **Tarih**: 16 Kasım 2025
- **Bağlı RFC**: RFC-001

## Özet

Bu RFC, TODO uygulamasının komponent yapısını, her komponentin sorumluluklarını ve prop interface'lerini tanımlar.

## Komponent Hiyerarşisi

```
App
├── TodoProvider (Context)
├── NavigationContainer
    ├── TabNavigator
    │   ├── TodoStack
    │   │   ├── TodoListScreen
    │   │   │   ├── TodoItem (multiple)
    │   │   │   ├── EmptyState
    │   │   │   └── AddTodoButton
    │   │   └── TodoDetailScreen
    │   │       ├── TodoDetailHeader
    │   │       ├── TodoDetailContent
    │   │       └── TodoDetailActions
    │   └── HistoryStack
    │       └── HistoryScreen
    │           ├── TodoItem (read-only, multiple)
    │           └── EmptyState
```

## Detaylı Komponent Tasarımları

### 1. Core Components

#### 1.1 TodoItem

**Konum**: `components/TodoItem.tsx`

**Amaç**: Todo listesinde tek bir todo öğesini gösterir.

**Props Interface**:
```typescript
interface TodoItemProps {
  todo: Todo;
  onPress?: () => void;
  onToggleComplete?: (id: string) => void;
  readOnly?: boolean;
}
```

**Görsel Yapı**:
```
┌─────────────────────────────────────────┐
│ [✓] Alışveriş yap                       │
│     Created: 15 Kas 2025, 14:30        │
└─────────────────────────────────────────┘
```

**Stil Özellikleri**:
- Height: 80px
- Padding: 16px
- Border bottom: 1px solid #E0E0E0
- Background: #FFFFFF
- Active opacity: 0.7

**Davranış**:
- Checkbox tıklama: `onToggleComplete` çağrılır
- Item tıklama: `onPress` çağrılır (detay sayfasına gider)
- Read-only modda checkbox disabled

**Implementasyon Notları**:
```typescript
// Checkbox için Expo Checkbox veya custom checkbox
// Tarih formatı: "15 Kas 2025, 14:30"
// Tamamlanmış itemler için title'da line-through
```

#### 1.2 AddTodoButton

**Konum**: `components/AddTodoButton.tsx`

**Amaç**: Yeni todo ekleme modal'ını açan floating action button.

**Props Interface**:
```typescript
interface AddTodoButtonProps {
  onPress: () => void;
}
```

**Görsel Yapı**:
- Circular button (56x56px)
- Position: absolute, bottom-right
- Icon: "+" sembolü
- Background: #000000
- Icon color: #FFFFFF
- Shadow: elevation 4

**Davranış**:
- Tıklandığında yeni todo ekleme modal'ı açılır

#### 1.3 TodoForm

**Konum**: `components/TodoForm.tsx`

**Amaç**: Yeni todo oluşturma veya mevcut todo'yu düzenleme formu.

**Props Interface**:
```typescript
interface TodoFormProps {
  todo?: Todo; // Düzenleme için
  onSubmit: (data: { title: string; description?: string }) => void;
  onCancel: () => void;
  mode: 'create' | 'edit';
}
```

**Form Alanları**:
1. Title input (required)
2. Description textarea (optional)
3. Submit button
4. Cancel button

**Validasyon**:
- Title: minimum 1 karakter, maximum 100 karakter
- Description: maximum 500 karakter

### 2. Screen Components

#### 2.1 TodoListScreen

**Konum**: `app/(tabs)/index.tsx`

**Amaç**: Aktif (tamamlanmamış) todoların listesini gösterir.

**State Yönetimi**:
```typescript
const { todos, toggleComplete } = useTodos();
const activeTodos = todos.filter(t => !t.isCompleted);
```

**UI Elementleri**:
- Header: "Yapılacaklar" title
- FlatList: TodoItem components
- EmptyState: Todo yoksa gösterilir
- AddTodoButton: Yeni todo eklemek için
- Modal: TodoForm içeren

**Özellikler**:
- Pull to refresh (opsiyonel)
- Item press: Navigate to detail screen

#### 2.2 TodoDetailScreen

**Konum**: `app/todo-detail.tsx`

**Amaç**: Seçilen todo'nun detaylarını gösterir ve düzenleme imkanı sağlar.

**Route Params**:
```typescript
type TodoDetailParams = {
  todoId: string;
}
```

**UI Sections**:
1. **Header**: Back button, title
2. **Content**:
   - Title (büyük font)
   - Description
   - Created date
   - Completed date (varsa)
   - Completion status toggle
3. **Actions**:
   - Edit button
   - Delete button (destructive)

**Özellikler**:
- Edit mode: TodoForm modal açılır
- Delete: Confirmation alert gösterilir
- Toggle complete: Instant update

#### 2.3 HistoryScreen

**Konum**: `app/(tabs)/explore.tsx` → rename to `history.tsx`

**Amaç**: Tamamlanmış todoların listesini gösterir.

**State Yönetimi**:
```typescript
const { todos } = useTodos();
const completedTodos = todos.filter(t => t.isCompleted)
  .sort((a, b) => b.completedAt - a.completedAt);
```

**UI Elementleri**:
- Header: "Geçmiş" title
- FlatList: TodoItem components (read-only)
- EmptyState: Tamamlanmış todo yoksa

**Özellikler**:
- Read-only mode
- Tıklanabilir (detay gösterir ama düzenleme yok)
- Swipe to delete (opsiyonel)

### 3. Utility Components

#### 3.1 EmptyState

**Konum**: `components/EmptyState.tsx`

**Amaç**: Liste boşken gösterilecek placeholder.

**Props Interface**:
```typescript
interface EmptyStateProps {
  icon?: string;
  title: string;
  message?: string;
}
```

**Görsel**:
- Icon (optional)
- Title (bold)
- Message (light)
- Center aligned

#### 3.2 Checkbox

**Konum**: `components/ui/Checkbox.tsx`

**Amaç**: Custom checkbox component (Expo Checkbox alternatifi).

**Props Interface**:
```typescript
interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  disabled?: boolean;
  size?: number;
}
```

**Görsel**:
- Size: 24x24px (default)
- Border: 2px solid #000000
- Checked: Filled with black, white checkmark
- Unchecked: Empty with black border

### 4. Shared Styles

**Konum**: `constants/styles.ts`

```typescript
export const Colors = {
  background: '#FFFFFF',
  text: '#000000',
  textLight: '#666666',
  border: '#E0E0E0',
  accent: '#333333',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Typography = {
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.text,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.textLight,
  },
};

export const Layout = {
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listItem: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
};
```

## Komponent İletişimi

### 1. Parent-Child Props
- Çoğu veri props ile aşağı doğru akacak
- Callback fonksiyonlar event'leri yukarı gönderecek

### 2. Context API
- TodoContext: Global todo state'i sağlar
- Tüm ekranlar ve gerekli componentler bu context'i tüketir

### 3. Navigation
- Stack navigator ile ekranlar arası geçiş
- Params ile todo ID'leri geçilir

## Performans Optimizasyonları

### 1. Memoization
```typescript
// TodoItem optimize edilmeli
export const TodoItem = React.memo(TodoItemComponent);
```

### 2. FlatList Optimizations
```typescript
<FlatList
  data={todos}
  keyExtractor={(item) => item.id}
  renderItem={renderTodoItem}
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  windowSize={10}
/>
```

### 3. useCallback Hooks
```typescript
const handleToggle = useCallback((id: string) => {
  toggleComplete(id);
}, [toggleComplete]);
```

## Accessibility

Tüm interactive componentler şunları desteklemeli:
- `accessibilityLabel`
- `accessibilityHint`
- `accessibilityRole`
- Minimum touch target: 44x44px

**Örnek**:
```typescript
<TouchableOpacity
  accessibilityRole="checkbox"
  accessibilityLabel={`${todo.title} tamamlandı olarak işaretle`}
  accessibilityState={{ checked: todo.isCompleted }}
>
```

## Test Stratejisi

### 1. Unit Tests
- Her component için prop variations test edilmeli
- Callback fonksiyonların çağrıldığı doğrulanmalı

### 2. Integration Tests
- TodoItem + Context interaction
- Form validation
- Navigation flow

### 3. Snapshot Tests
- Visual regression için major componentler

## Açık Sorular

1. ❓ Swipe-to-delete özelliği eklenecek mi?
2. ❓ Todo sıralaması değiştirilebilir mi (drag & drop)?
3. ❓ Todo kategorileri veya etiketleri eklenecek mi?

## İleri Adımlar

1. Style constants dosyasını oluştur
2. Base componentleri implement et (Checkbox, EmptyState)
3. TodoItem componentini oluştur
4. Screen componentlerini implement et
5. Component testlerini yaz

---

**Güncellemeler:**
- v1.0 - İlk taslak oluşturuldu (16 Kasım 2025)
