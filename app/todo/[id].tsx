import TodoFormModal from '@/components/TodoFormModal';
import { Colors, Layout, Spacing, Typography } from '@/constants/styles';
import { useTodos } from '@/contexts/TodoContext';
import { TodoFormData } from '@/types/todo';
import { formatDate } from '@/utils/helpers';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function TodoDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTodoById, updateTodo, deleteTodo, toggleComplete } = useTodos();
  const [editModalVisible, setEditModalVisible] = useState(false);

  const todo = getTodoById(id);

  if (!todo) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Todo bulunamadı</Text>
      </View>
    );
  }

  const handleEdit = (data: TodoFormData) => {
    updateTodo(id as string, data);
  };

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
            deleteTodo(id as string);
            router.back();
          },
        },
      ]
    );
  };

  const handleToggleComplete = () => {
    toggleComplete(id as string);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => setEditModalVisible(true)}
            accessibilityLabel="Düzenle"
          >
            <Ionicons name="pencil" size={20} color={Colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{todo.title}</Text>

          {todo.description && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Açıklama</Text>
              <Text style={styles.description}>{todo.description}</Text>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Detaylar</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Oluşturulma:</Text>
              <Text style={styles.detailValue}>{formatDate(todo.createdAt)}</Text>
            </View>
            {todo.completedAt && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Tamamlanma:</Text>
                <Text style={styles.detailValue}>{formatDate(todo.completedAt)}</Text>
              </View>
            )}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Durum:</Text>
              <Text style={[
                styles.detailValue,
                todo.isCompleted ? styles.statusCompleted : styles.statusActive
              ]}>
                {todo.isCompleted ? 'Tamamlandı' : 'Aktif'}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              todo.isCompleted && styles.toggleButtonCompleted
            ]}
            onPress={handleToggleComplete}
            activeOpacity={0.7}
          >
            <Ionicons
              name={todo.isCompleted ? 'close-circle-outline' : 'checkmark-circle-outline'}
              size={24}
              color={Colors.background}
            />
            <Text style={styles.toggleButtonText}>
              {todo.isCompleted ? 'Tamamlanmadı Olarak İşaretle' : 'Tamamlandı Olarak İşaretle'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={24} color="#FF3B30" />
            <Text style={styles.deleteButtonText}>Todo'yu Sil</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <TodoFormModal
        visible={editModalVisible}
        onClose={() => setEditModalVisible(false)}
        onSubmit={handleEdit}
        todo={todo}
        mode="edit"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...Layout.container,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  editButton: {
    padding: Spacing.sm,
  },
  content: {
    padding: Spacing.lg,
  },
  title: {
    ...Typography.title,
    marginBottom: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.subtitle,
    fontSize: 16,
    marginBottom: Spacing.sm,
  },
  description: {
    ...Typography.body,
    color: Colors.textLight,
    lineHeight: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  detailLabel: {
    ...Typography.body,
    color: Colors.textLight,
  },
  detailValue: {
    ...Typography.body,
    fontWeight: '600',
  },
  statusActive: {
    color: Colors.accent,
  },
  statusCompleted: {
    color: '#34C759',
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.text,
    padding: Spacing.md,
    borderRadius: 8,
    marginTop: Spacing.xl,
    gap: Spacing.sm,
  },
  toggleButtonCompleted: {
    backgroundColor: Colors.accent,
  },
  toggleButtonText: {
    ...Typography.body,
    color: Colors.background,
    fontWeight: '600',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: '#FF3B30',
    padding: Spacing.md,
    borderRadius: 8,
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
  deleteButtonText: {
    ...Typography.body,
    color: '#FF3B30',
    fontWeight: '600',
  },
  errorText: {
    ...Typography.body,
    color: Colors.textLight,
    textAlign: 'center',
    marginTop: Spacing.xl,
  },
});
