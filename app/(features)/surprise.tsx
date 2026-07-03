import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, withSequence, Easing } from 'react-native-reanimated';
import { useThemeColor } from '../../hooks/useThemeColor';
import { Profile } from '../../constants/profile';

export default function SurpriseScreen() {
  const { colors } = useThemeColor();
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withTiming(1, { duration: 1500, easing: Easing.out(Easing.exp) });
    opacity.value = withTiming(1, { duration: 1500 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.View style={[styles.content, animatedStyle]}>
        <Text style={[styles.title, { color: colors.primary }]}>A Special Surprise</Text>
        <Text style={[styles.message, { color: colors.text }]}>
          I wanted to create something truly unique for you, because you are truly unique to me.
        </Text>
        <Text style={[styles.message, { color: colors.text }]}>
          You are the best thing that has ever happened to me.
        </Text>
        
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.primary }]}>
            I love you today, tomorrow, and forever. ❤️
          </Text>
          <Text style={[styles.footerText, { color: colors.primary }]}>
            — {Profile.senderName}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  message: {
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'center',
    marginBottom: 20,
  },
  footer: {
    marginTop: 60,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  }
});
