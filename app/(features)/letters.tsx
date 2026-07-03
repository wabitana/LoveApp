import React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { useThemeColor } from '../../hooks/useThemeColor';
import { Profile } from '../../constants/profile';

const LETTERS = [
  { id: '1', title: 'The Day We Met', date: 'Jan 1, 2022', content: `My dearest ${Profile.recipientName},\n\nI still remember the first time I saw you...` },
  { id: '2', title: 'Thinking of You', date: 'Feb 14, 2023', content: `Just wanted to say I love you more than words can express...` },
];

export default function LettersScreen() {
  const { colors } = useThemeColor();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {LETTERS.map(letter => (
          <View key={letter.id} style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.primary }]}>
            <Text style={[styles.title, { color: colors.primary }]}>{letter.title}</Text>
            <Text style={[styles.date, { color: colors.subtext }]}>{letter.date}</Text>
            <Text style={[styles.content, { color: colors.text }]} numberOfLines={3}>{letter.content}</Text>
            <Text style={[styles.signature, { color: colors.primary }]}>- {Profile.senderName}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    padding: 20,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    marginBottom: 16,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  signature: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'right',
  }
});
