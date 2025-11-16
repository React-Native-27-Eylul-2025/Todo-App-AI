import { Colors } from '@/constants/styles';
import { Todo, TodoFormData } from '@/types/todo';
import React from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import TodoForm from './TodoForm';

interface TodoFormModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: TodoFormData) => void;
  todo?: Todo;
  mode: 'create' | 'edit';
}

export default function TodoFormModal({
  visible,
  onClose,
  onSubmit,
  todo,
  mode,
}: TodoFormModalProps) {
  const handleSubmit = (data: TodoFormData) => {
    onSubmit(data);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <TodoForm
          todo={todo}
          onSubmit={handleSubmit}
          onCancel={onClose}
          mode={mode}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
