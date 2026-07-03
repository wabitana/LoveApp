import { Stack, useRouter } from 'expo-router';
import { useThemeColor } from '../../hooks/useThemeColor';
import { Pressable, Text } from 'react-native';

export default function FeaturesLayout() {
  const { colors } = useThemeColor();
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerShadowVisible: false,
        headerLeft: () => (
          <Pressable 
            onPress={() => router.back()}
            style={({ pressed }) => [
              { padding: 8, marginLeft: -8 },
              pressed && { opacity: 0.5 }
            ]}
          >
            <Text style={{ color: colors.primary, fontSize: 16, fontWeight: '500' }}>Back</Text>
          </Pressable>
        ),
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="letters" options={{ title: 'Love Letters' }} />
      <Stack.Screen name="memories" options={{ title: 'Memories' }} />
      <Stack.Screen name="reasons" options={{ title: 'Reasons I Love You' }} />
      <Stack.Screen name="music" options={{ title: 'Our Song' }} />
      <Stack.Screen name="dates" options={{ title: 'Special Dates' }} />
      <Stack.Screen name="openwhen" options={{ title: 'Open When...' }} />
      <Stack.Screen name="surprise" options={{ title: 'Surprise!' }} />
      <Stack.Screen name="bucketlist" options={{ title: 'Bucket List' }} />
    </Stack>
  );
}
