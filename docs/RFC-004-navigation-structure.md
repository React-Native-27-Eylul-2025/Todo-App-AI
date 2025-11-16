# RFC-004: Navigasyon Yapısı

## Meta Bilgiler
- **RFC Numarası**: 004
- **Başlık**: TODO Uygulaması - Navigasyon Yapısı
- **Yazar**: Development Team
- **Durum**: Taslak
- **Tarih**: 16 Kasım 2025
- **Bağlı RFC**: RFC-001, RFC-002

## Özet

Bu RFC, TODO uygulamasının navigasyon mimarisini, React Navigation kullanımını ve ekranlar arası geçiş akışlarını detaylandırır.

## Motivasyon

React Native uygulamalarında ekranlar arası geçiş ve tab-based navigation için React Navigation en yaygın ve güvenilir çözümdür. Expo ile mükemmel entegrasyon sağlar ve TypeScript desteği vardır.

## Navigasyon Hiyerarşisi

```
NavigationContainer
├── RootTabs (Bottom Tab Navigator)
    ├── TodoStack (Stack Navigator)
    │   ├── TodoList (index)
    │   └── TodoDetail (modal/push)
    └── HistoryStack (Stack Navigator)
        └── HistoryList (index)
```

## Detaylı Navigasyon Yapısı

### 1. Navigator Types

#### 1.1 Root Tab Navigator

**Type**: Bottom Tabs
**Konum**: `app/(tabs)/_layout.tsx`

```typescript
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#000000',
        tabBarInactiveTintColor: '#999999',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
        },
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTintColor: '#000000',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Yapılacaklar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'Geçmiş',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="checkmark-done-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
```

**Özellikler**:
- 2 tab: "Yapılacaklar" ve "Geçmiş"
- Siyah-beyaz tema
- Icon'lar Ionicons kullanarak
- Active tab: siyah, Inactive tab: gri

#### 1.2 Stack Navigators

Her tab içinde stack navigator olacak (detay ekranları için).

**TodoStack**:
- TodoList (default)
- TodoDetail (push navigation)

**HistoryStack**:
- HistoryList (default)
- (Opsiyonel) HistoryDetail (read-only detail)

### 2. Screen Definitions

#### 2.1 TodoList Screen

**Route**: `/` (app/index.tsx)
**Type**: Tab Screen + Stack Root

```typescript
// app/(tabs)/index.tsx
import { View, FlatList } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { useTodos } from '@/contexts/TodoContext';
import TodoItem from '@/components/TodoItem';
import AddTodoButton from '@/components/AddTodoButton';
import TodoFormModal from '@/components/TodoFormModal';

export default function TodoListScreen() {
  const { todos, toggleComplete } = useTodos();
  const [modalVisible, setModalVisible] = useState(false);
  
  const activeTodos = todos.filter(t => !t.isCompleted);

  const handleTodoPress = (todoId: string) => {
    router.push(`/todo/${todoId}`);
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={activeTodos}
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            onPress={() => handleTodoPress(item.id)}
            onToggleComplete={toggleComplete}
          />
        )}
        keyExtractor={item => item.id}
      />
      
      <AddTodoButton onPress={() => setModalVisible(true)} />
      
      <TodoFormModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        mode="create"
      />
    </View>
  );
}
```

**Navigation Options**:
- Title: "Yapılacaklar"
- Header visible: Yes
- Tab bar visible: Yes

#### 2.2 TodoDetail Screen

**Route**: `/todo/[id]` (app/todo/[id].tsx)
**Type**: Modal or Push Screen

```typescript
// app/todo/[id].tsx
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useTodos } from '@/contexts/TodoContext';
import { Ionicons } from '@expo/vector-icons';

export default function TodoDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTodoById, updateTodo, deleteTodo, toggleComplete } = useTodos();
  
  const todo = getTodoById(id);

  if (!todo) {
    return <Text>Todo bulunamadı</Text>;
  }

  const handleDelete = () => {
    Alert.alert(
      'Todo Sil',
      'Bu todo silinecek. Emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        { 
          text: 'Sil', 
          style: 'destructive',
          onPress: () => {
            deleteTodo(id);
            router.back();
          }
        },
      ]
    );
  };

  return (
    <ScrollView>
      {/* Todo details */}
    </ScrollView>
  );
}
```

**Navigation Options**:
```typescript
// app/todo/[id].tsx içinde
export const screenOptions = {
  presentation: 'card', // or 'modal'
  headerShown: true,
  title: 'Todo Detayı',
  headerRight: () => (
    <TouchableOpacity onPress={handleEdit}>
      <Ionicons name="pencil" size={20} color="#000" />
    </TouchableOpacity>
  ),
};
```

**Özellikler**:
- Back button (otomatik)
- Edit button (header right)
- Delete button (content içinde)
- Toggle complete button

#### 2.3 History Screen

**Route**: `/history` (app/(tabs)/history.tsx)
**Type**: Tab Screen

```typescript
// app/(tabs)/history.tsx
import { View, FlatList, Text } from 'react-native';
import { useTodos } from '@/contexts/TodoContext';
import TodoItem from '@/components/TodoItem';
import EmptyState from '@/components/EmptyState';

export default function HistoryScreen() {
  const { todos } = useTodos();
  
  const completedTodos = todos
    .filter(t => t.isCompleted)
    .sort((a, b) => 
      (b.completedAt?.getTime() || 0) - (a.completedAt?.getTime() || 0)
    );

  if (completedTodos.length === 0) {
    return (
      <EmptyState
        icon="checkmark-done-outline"
        title="Henüz tamamlanmış todo yok"
        message="Tamamladığınız todolar burada görünecek"
      />
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={completedTodos}
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            readOnly
            onPress={() => {/* Optionally show detail */}}
          />
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
}
```

**Navigation Options**:
- Title: "Geçmiş"
- Header visible: Yes
- Tab bar visible: Yes

### 3. Navigation Patterns

#### 3.1 Navigation Methods

```typescript
// Navigate to detail
import { router } from 'expo-router';

router.push(`/todo/${todoId}`); // Push to stack
router.replace(`/todo/${todoId}`); // Replace current screen
router.back(); // Go back

// Navigate to tab
router.push('/(tabs)/history'); // Switch to history tab
```

#### 3.2 Passing Parameters

```typescript
// Dynamic route params
// /todo/[id].tsx
const { id } = useLocalSearchParams<{ id: string }>();

// Query params (if needed)
router.push({
  pathname: '/todo/[id]',
  params: { id: todoId, mode: 'edit' }
});
```

#### 3.3 Modal Navigation

```typescript
// For create/edit forms - use component-level modals
import { Modal } from 'react-native';

<Modal
  visible={modalVisible}
  animationType="slide"
  presentationStyle="pageSheet"
  onRequestClose={() => setModalVisible(false)}
>
  <TodoForm ... />
</Modal>
```

### 4. Navigation Guards

#### 4.1 Unsaved Changes Warning

```typescript
// TodoDetailScreen'de edit mode varsa
import { usePreventRemove } from '@react-navigation/native';

usePreventRemove(hasUnsavedChanges, ({ data }) => {
  Alert.alert(
    'Kaydedilmemiş Değişiklikler',
    'Değişiklikleriniz kaydedilmedi. Çıkmak istediğinizden emin misiniz?',
    [
      { text: 'Kal', style: 'cancel', onPress: () => {} },
      {
        text: 'Çık',
        style: 'destructive',
        onPress: () => navigation.dispatch(data.action),
      },
    ]
  );
});
```

### 5. Deep Linking (Future)

Gelecekte deep linking desteği için:

```typescript
// app/_layout.tsx
const linking = {
  prefixes: ['todoapp://', 'https://todoapp.com'],
  config: {
    screens: {
      '(tabs)': {
        screens: {
          index: 'todos',
          history: 'history',
        },
      },
      'todo/[id]': 'todo/:id',
    },
  },
};
```

**Example deep links**:
- `todoapp://todos` → Todo list
- `todoapp://history` → History screen
- `todoapp://todo/123` → Todo detail for id 123

### 6. Navigation Configuration

#### 6.1 Screen Options Theming

```typescript
// constants/navigation.ts
export const defaultScreenOptions = {
  headerStyle: {
    backgroundColor: '#FFFFFF',
  },
  headerTintColor: '#000000',
  headerTitleStyle: {
    fontWeight: '600',
    fontSize: 18,
  },
  headerShadowVisible: false,
  headerTitleAlign: 'center' as const,
  contentStyle: {
    backgroundColor: '#FFFFFF',
  },
};

export const tabBarOptions = {
  tabBarActiveTintColor: '#000000',
  tabBarInactiveTintColor: '#999999',
  tabBarStyle: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabBarLabelStyle: {
    fontSize: 12,
    fontWeight: '500',
  },
};
```

#### 6.2 Gestures & Animations

```typescript
// Stack Navigator options
const stackOptions = {
  animation: 'default', // 'slide_from_right' on iOS
  gestureEnabled: true,
  gestureDirection: 'horizontal',
  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
};
```

### 7. Navigation Flow Diagrams

#### 7.1 User Journeys

**Create New Todo**:
```
TodoList → [Press FAB] → Modal opens → Fill form → Submit → Modal closes → TodoList updates
```

**View Todo Detail**:
```
TodoList → [Press TodoItem] → Push TodoDetail → View/Edit/Delete
```

**Complete Todo**:
```
TodoList → [Press Checkbox] → Todo marked complete → Item animates out → Appears in History tab
```

**View History**:
```
TodoList → [Tap History Tab] → HistoryScreen → List of completed todos
```

#### 7.2 Back Navigation

```
TodoDetail → [Press Back] → TodoList
TodoDetail → [Delete Todo] → Navigate back → TodoList
Modal → [Press Cancel/Outside] → Close modal → Same screen
```

### 8. Accessibility

#### 8.1 Screen Reader Support

```typescript
<Tabs.Screen
  name="index"
  options={{
    title: 'Yapılacaklar',
    tabBarAccessibilityLabel: 'Yapılacaklar sekmesi',
    tabBarIcon: ({ color, size }) => (
      <Ionicons 
        name="list-outline" 
        size={size} 
        color={color}
        accessible={false} // Icon is decorative
      />
    ),
  }}
/>
```

#### 8.2 Focus Management

```typescript
// TodoDetailScreen'de
import { useFocusEffect } from 'expo-router';

useFocusEffect(
  useCallback(() => {
    // Screen focused
    return () => {
      // Screen unfocused - cleanup
    };
  }, [])
);
```

### 9. Performance Optimization

#### 9.1 Lazy Loading

```typescript
// For large screens (future)
import { lazy, Suspense } from 'react';

const TodoDetailScreen = lazy(() => import('./screens/TodoDetail'));

<Suspense fallback={<LoadingScreen />}>
  <TodoDetailScreen />
</Suspense>
```

#### 9.2 Screen Preloading

```typescript
// Preload TodoDetail screen assets
useFocusEffect(
  useCallback(() => {
    // Prefetch data or assets for detail screen
  }, [])
);
```

### 10. Testing Strategy

#### 10.1 Navigation Tests

```typescript
// Navigation.test.tsx
describe('Navigation', () => {
  test('navigates to detail screen on item press', () => {
    const { getByText } = render(<TodoListScreen />);
    
    fireEvent.press(getByText('Test Todo'));
    
    expect(mockRouter.push).toHaveBeenCalledWith('/todo/1');
  });

  test('goes back from detail screen', () => {
    render(<TodoDetailScreen />);
    
    fireEvent.press(screen.getByLabelText('Back'));
    
    expect(mockRouter.back).toHaveBeenCalled();
  });
});
```

## File Structure

```
app/
├── _layout.tsx              # Root layout
├── (tabs)/
│   ├── _layout.tsx          # Tab navigator
│   ├── index.tsx            # TodoList screen
│   └── history.tsx          # History screen
├── todo/
│   └── [id].tsx             # TodoDetail screen
└── +not-found.tsx           # 404 screen
```

## Dependencies

```json
{
  "dependencies": {
    "expo-router": "~3.5.0",
    "@react-navigation/native": "^6.1.0",
    "@react-navigation/bottom-tabs": "^6.5.0",
    "react-native-screens": "~3.31.0",
    "react-native-safe-area-context": "4.10.0",
    "@expo/vector-icons": "^14.0.0"
  }
}
```

## Alternatibler

### 1. React Navigation (Manual Setup)
**Red**: Expo Router provides better file-based routing and TypeScript support.

### 2. React Native Navigation (Wix)
**Red**: More complex setup, native modules required. Expo Router is simpler.

### 3. No Router (Manual State)
**Red**: Would require custom navigation logic, error-prone.

## Açık Sorular

1. ❓ TodoDetail modal mı yoksa push navigation mı olmalı?
2. ❓ History'de todo detail gösterilmeli mi?
3. ❓ Swipe-back gesture enabled mi olacak?

## Başarı Kriterleri

1. ✅ Smooth navigation transitions
2. ✅ Back button her zaman doğru çalışıyor
3. ✅ Tab state korunuyor (tab değiştirince scroll position kaybolmuyor)
4. ✅ Deep linking çalışıyor (future)
5. ✅ Accessibility standartlarına uygun

---

**Güncellemeler:**
- v1.0 - İlk taslak oluşturuldu (16 Kasım 2025)
