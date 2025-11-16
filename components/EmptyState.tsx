import { Colors, Spacing, Typography } from '@/constants/styles';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
}

export default function EmptyState({ 
  icon = 'document-text-outline', 
  title, 
  message 
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Ionicons 
        name={icon} 
        size={64} 
        color={Colors.border} 
        style={styles.icon}
      />
      <Text style={styles.title}>{title}</Text>
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  icon: {
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.subtitle,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  message: {
    ...Typography.caption,
    textAlign: 'center',
  },
});
