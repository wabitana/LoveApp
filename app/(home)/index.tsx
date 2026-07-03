import React from 'react';
import { View, StyleSheet, Text, ScrollView, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { useThemeColor } from '../../hooks/useThemeColor';
import { Profile } from '../../constants/profile';

const { width } = Dimensions.get('window');

const FEATURES = [
  { id: 'letters', title: 'Love Letters', icon: '💌', route: '/(features)/letters' },
  { id: 'memories', title: 'Memories', icon: '📸', route: '/(features)/memories' },
  { id: 'reasons', title: 'Reasons I Love You', icon: '🌹', route: '/(features)/reasons' },
  { id: 'music', title: 'Our Song', icon: '🎵', route: '/(features)/music' },
  { id: 'dates', title: 'Special Dates', icon: '📅', route: '/(features)/dates' },
  { id: 'openwhen', title: 'Open When...', icon: '💕', route: '/(features)/openwhen' },
  { id: 'surprise', title: 'Surprise', icon: '🎁', route: '/(features)/surprise' },
  { id: 'bucketlist', title: 'Bucket List', icon: '⭐', route: '/(features)/bucketlist' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { colors, isDark } = useThemeColor();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView 
        contentContainerStyle={[
          styles.scrollContent, 
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 40 }
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.greeting, { color: colors.subtext }]}>Good Morning, {Profile.recipientName}</Text>
          <Text style={[styles.title, { color: colors.text }]}>My Heart</Text>
        </View>

        <View style={styles.grid}>
          {FEATURES.map((feature, index) => (
            <Pressable 
              key={feature.id}
              style={({ pressed }) => [
                styles.cardWrapper,
                pressed && { opacity: 0.8, transform: [{ scale: 0.96 }] }
              ]}
              onPress={() => router.push(feature.route as any)}
            >
              <BlurView 
                intensity={isDark ? 30 : 60} 
                tint={isDark ? 'dark' : 'light'} 
                style={styles.card}
              >
                <Text style={styles.cardIcon}>{feature.icon}</Text>
                <Text style={[styles.cardTitle, { color: colors.text }]}>{feature.title}</Text>
              </BlurView>
            </Pressable>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.subtext }]}>
            Made with ❤️ by {Profile.senderName}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 30,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: (width - 60) / 2,
    height: (width - 60) / 2,
    marginBottom: 20,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  card: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  cardIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.7,
  }
});
