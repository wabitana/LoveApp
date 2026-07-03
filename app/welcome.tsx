import React, { useEffect } from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withDelay,
  withSpring,
  Easing
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useThemeColor } from '../hooks/useThemeColor';
import { Profile } from '../constants/profile';

export default function WelcomeScreen() {
  const router = useRouter();
  const { colors } = useThemeColor();
  
  const opacity1 = useSharedValue(0);
  const opacity2 = useSharedValue(0);
  const buttonOpacity = useSharedValue(0);
  const buttonScale = useSharedValue(0.9);

  useEffect(() => {
    opacity1.value = withTiming(1, { duration: 1000 });
    opacity2.value = withDelay(1000, withTiming(1, { duration: 1500 }));
    buttonOpacity.value = withDelay(2500, withTiming(1, { duration: 1000 }));
    buttonScale.value = withDelay(2500, withSpring(1));
  }, []);

  const handleOpenHeart = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace('/(home)');
  };

  const style1 = useAnimatedStyle(() => ({ opacity: opacity1.value }));
  const style2 = useAnimatedStyle(() => ({ opacity: opacity2.value }));
  const buttonStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ scale: buttonScale.value }]
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.Text style={[styles.title, { color: colors.primary }, style1]}>
        Hi, {Profile.recipientName} ❤️
      </Animated.Text>
      
      <Animated.Text style={[styles.message, { color: colors.text }, style2]}>
        Every heartbeat reminds me how lucky I am to have you.
      </Animated.Text>
      
      <Animated.View style={[styles.buttonContainer, buttonStyle]}>
        <Pressable 
          onPress={handleOpenHeart}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: colors.primary },
            pressed && { opacity: 0.8, transform: [{ scale: 0.95 }] }
          ]}
        >
          <Text style={styles.buttonText}>Open My Heart ❤️</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  message: {
    fontSize: 24,
    lineHeight: 36,
    fontWeight: '300',
    marginBottom: 60,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: '#FF6B81',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  }
});
