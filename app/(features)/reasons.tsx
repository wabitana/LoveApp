import React from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import { useThemeColor } from '../../hooks/useThemeColor';

const { width } = Dimensions.get('window');

const REASONS = [
  "I love your smile.",
  "I love your kindness.",
  "I love how you make me laugh.",
];

export default function ReasonsScreen() {
  const { colors } = useThemeColor();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.primary }]}>
        <Text style={[styles.text, { color: colors.text }]}>{REASONS[0]}</Text>
      </View>
      <Text style={[styles.instruction, { color: colors.subtext }]}>Swipe left/right for more (Coming Soon)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: width - 80,
    height: 400,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 24,
    padding: 30,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  text: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 34,
  },
  instruction: {
    marginTop: 40,
    fontSize: 14,
  }
});
