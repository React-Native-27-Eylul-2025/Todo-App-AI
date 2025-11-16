import EmptyState from '@/components/EmptyState';
import TodoItem from '@/components/TodoItem';
import { Layout } from '@/constants/styles';
import { useTodos } from '@/contexts/TodoContext';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

export default function HistoryScreen() {
  const { todos } = useTodos();

  const completedTodos = todos
    .filter(t => t.isCompleted)
    .sort((a, b) => {
      const dateA = a.completedAt?.getTime() || 0;
      const dateB = b.completedAt?.getTime() || 0;
      return dateB - dateA;
    });

  const renderTodoItem = ({ item }: { item: typeof completedTodos[0] }) => (
    <TodoItem
      todo={item}
      readOnly
    />
  );

  if (completedTodos.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="checkmark-done-outline"
          title="Henüz tamamlanmış todo yok"
          message="Tamamladığınız todolar burada görünecek"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={completedTodos}
        renderItem={renderTodoItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...Layout.container,
  },
});
