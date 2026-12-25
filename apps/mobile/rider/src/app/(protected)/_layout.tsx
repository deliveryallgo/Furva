import { Stack } from "expo-router";
import { useMobileStackScreenOptions } from "@furva/ui-mobile";

export default function ProtectedLayout() {
  const stackScreenOptions = useMobileStackScreenOptions();

  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
