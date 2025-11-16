import Checkbox from '@/components/ui/Checkbox';
import { Colors, Layout, Spacing, Typography } from '@/constants/styles';
import { Todo } from '@/types/todo';
import { formatDate } from '@/utils/helpers';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface TodoItemProps {
  todo: Todo;
  onPress?: () => void;
  onToggleComplete?: (id: string) => void;
  readOnly?: boolean;
}

export default function TodoItem({ 
  todo, 
  onPress, 
  onToggleComplete,
  readOnly = false 
}: TodoItemProps) {
  const handleCheckboxToggle = () => {
    if (!readOnly && onToggleComplete) {
      onToggleComplete(todo.id);
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={`${todo.title}, ${todo.isCompleted ? 'tamamlandı' : 'tamamlanmadı'}`}
    >
      <View style={styles.checkboxContainer}>
        <Checkbox
          checked={todo.isCompleted}
          onToggle={handleCheckboxToggle}
          disabled={readOnly}
        />
      </View>
      
      <View style={styles.contentContainer}>
        <Text 
          style={[
            styles.title,
            todo.isCompleted && styles.titleCompleted
          ]}
          numberOfLines={2}
        >
          {todo.title}
        </Text>
        <Text style={styles.date}>
          {todo.isCompleted && todo.completedAt
            ? `Tamamlandı: ${formatDate(todo.completedAt)}`
            : `Oluşturuldu: ${formatDate(todo.createdAt)}`
          }
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    ...Layout.listItem,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    minHeight: 80,
  },
  checkboxContainer: {
    marginRight: Spacing.md,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    ...Typography.body,
    marginBottom: Spacing.xs,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: Colors.textLight,
  },
  date: {
    ...Typography.caption,
  },
});
