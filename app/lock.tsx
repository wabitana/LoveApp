import React from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withSequence,
  withTiming,
  runOnJS
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useThemeColor } from '../hooks/useThemeColor';
import { Profile } from '../constants/profile';

export default function LockScreen() {
  const router = useRouter();
  const { colors } = useThemeColor();
  
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const handlePressIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    scale.value = withSpring(0.9);
  };

  const handlePressOut = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    scale.value = withSequence(
      withSpring(1.1),
      withSpring(1, {}, () => {
        opacity.value = withTiming(0, { duration: 500 }, () => {
          runOnJS(router.replace)('/welcome');
        });
      })
    );
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, { backgroundColor: colors.background }, containerStyle]}>
      <Text style={[styles.title, { color: colors.text }]}>My Heart Opens Only For You ❤️</Text>
      
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Animated.View style={[styles.fingerprintContainer, { borderColor: colors.primary }, animatedStyle]}>
          <Text style={styles.fingerprintIcon}>👆</Text>
        </Animated.View>
      </Pressable>
      
      <Text style={[styles.subtitle, { color: colors.subtext }]}>Touch to unlock</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 60,
    lineHeight: 40,
  },
  fingerprintContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 129, 0.1)',
  },
  fingerprintIcon: {
    fontSize: 50,
  },
  subtitle: {
    marginTop: 40,
    fontSize: 16,
  }
});
