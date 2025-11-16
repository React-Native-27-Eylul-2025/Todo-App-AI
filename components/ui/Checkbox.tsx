import { Colors } from '@/constants/styles';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  disabled?: boolean;
  size?: number;
}

export default function Checkbox({ 
  checked, 
  onToggle, 
  disabled = false,
  size = 24 
}: CheckboxProps) {
  return (
    <TouchableOpacity
      onPress={onToggle}
      disabled={disabled}
      activeOpacity={0.7}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      style={[
        styles.container,
        { width: size, height: size },
        checked && styles.checked,
        disabled && styles.disabled,
      ]}
    >
      {checked && (
        <Ionicons 
          name="checkmark" 
          size={size * 0.7} 
          color={Colors.background} 
        />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderColor: Colors.text,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  checked: {
    backgroundColor: Colors.text,
  },
  disabled: {
    opacity: 0.5,
  },
});
