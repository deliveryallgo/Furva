import "../../global.css";
import { Stack } from "expo-router";
import { MobileProviders, useMobileStackScreenOptions } from "@furva/ui-mobile";

export default function RootLayout() {
  const stackScreenOptions = useMobileStackScreenOptions();

  return (
    <MobileProviders>
      <Stack screenOptions={stackScreenOptions}>
        <Stack.Screen name="(protected)" />
        <Stack.Screen name="(auth)" options={{ animation: "fade" }} />
      </Stack>
    </MobileProviders>
  );
}
