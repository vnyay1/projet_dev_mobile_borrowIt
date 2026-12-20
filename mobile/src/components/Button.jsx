import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../constants/theme';

export default function Button({ title, onPress, variant = 'primary', loading, disabled, style }) {
  const bg = { primary: colors.primary, danger: colors.danger, success: colors.success, outline: 'transparent' }[variant];
  const textColor = variant === 'outline' ? colors.primary : '#fff';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.btn, { backgroundColor: bg, opacity: disabled ? 0.5 : 1 }, variant === 'outline' && styles.outline, style]}
    >
      {loading ? <ActivityIndicator color={textColor} /> : <Text style={[styles.text, { color: textColor }]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { paddingVertical: 14, borderRadius: radius.md, alignItems: 'center' },
  outline: { borderWidth: 1.5, borderColor: colors.primary },
  text: { fontSize: 16, fontWeight: '600' },
});
