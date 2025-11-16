import AddTodoButton from '@/components/AddTodoButton';
import EmptyState from '@/components/EmptyState';
import TodoFormModal from '@/components/TodoFormModal';
import TodoItem from '@/components/TodoItem';
import { Layout } from '@/constants/styles';
import { useTodos } from '@/contexts/TodoContext';
import { TodoFormData } from '@/types/todo';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

export default function TodoListScreen() {
  const router = useRouter();
  const { todos, addTodo, toggleComplete } = useTodos();
  const [modalVisible, setModalVisible] = useState(false);

  const activeTodos = todos.filter(t => !t.isCompleted);


  const handleTodoPress = (todoId: string) => {
    router.push(`/todo/${todoId}`);
  };

  const handleAddTodo = (data: TodoFormData) => {
    addTodo(data);
  };

  const renderTodoItem = ({ item }: { item: typeof activeTodos[0] }) => (
    <TodoItem
      todo={item}
      onPress={() => handleTodoPress(item.id)}
      onToggleComplete={toggleComplete}
    />
  );

  return (
    <View style={styles.container}>
      {activeTodos.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          title="Henüz todo eklemediniz"
          message="Yeni bir todo eklemek için + butonuna tıklayın"
        />
      ) : (
        <FlatList
          data={activeTodos}
          renderItem={renderTodoItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
        />
      )}

      <AddTodoButton onPress={() => setModalVisible(true)} />

      <TodoFormModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleAddTodo}
        mode="create"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...Layout.container,
  },
});
