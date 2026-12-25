import { Stack } from "expo-router";
import { useMobileStackScreenOptions } from "@furva/ui-mobile";

export default function AuthLayout() {
  const stackScreenOptions = useMobileStackScreenOptions();
  return <Stack screenOptions={stackScreenOptions} />;
}
