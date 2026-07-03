import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat, 
  withSequence,
  Easing,
  runOnJS
} from 'react-native-reanimated';
import { useThemeColor } from '../hooks/useThemeColor';
import { Profile } from '../constants/profile';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const { colors } = useThemeColor();
  
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const heartScale = useSharedValue(1);

  useEffect(() => {
    // Fade and scale in text
    opacity.value = withTiming(1, { duration: 1500 });
    scale.value = withTiming(1, { duration: 1500, easing: Easing.out(Easing.exp) });

    // Heart beat animation
    heartScale.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 200 }),
        withTiming(1, { duration: 200 }),
        withTiming(1.2, { duration: 200 }),
        withTiming(1, { duration: 800 })
      ),
      -1, // infinite
      true
    );

    // Navigate to Lock Screen after 3.5 seconds
    const timeout = setTimeout(() => {
      opacity.value = withTiming(0, { duration: 800 }, () => {
        runOnJS(router.replace)('/lock');
      });
    }, 3500);

    return () => clearTimeout(timeout);
  }, []);

  const textStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.Text style={[styles.title, { color: colors.primary }, textStyle]}>
        {Profile.appTitle}
      </Animated.Text>
      <Animated.Text style={[styles.heart, heartStyle]}>
        ❤️
      </Animated.Text>
      <Animated.View style={[styles.glow, { backgroundColor: colors.primary }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    marginBottom: 20,
    letterSpacing: 1,
  },
  heart: {
    fontSize: 60,
    marginTop: 20,
  },
  glow: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width,
    opacity: 0.05,
    transform: [{ scale: 1.5 }],
  }
});
