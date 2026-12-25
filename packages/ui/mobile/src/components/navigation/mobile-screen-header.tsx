import { Text, View } from 'react-native';

export interface MobileScreenHeaderProps {
  title: string;
  subtitle?: string;
}

export function MobileScreenHeader({ title, subtitle }: MobileScreenHeaderProps) {
  return (
    <View className="border-b border-border bg-surface px-4 py-3">
      <Text className="text-base font-semibold text-foreground">{title}</Text>
      {subtitle ? <Text className="mt-0.5 text-xs text-muted">{subtitle}</Text> : null}
    </View>
  );
}
