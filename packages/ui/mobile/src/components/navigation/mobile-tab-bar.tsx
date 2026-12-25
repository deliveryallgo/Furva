import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface MobileTabBarRoute {
  key: string;
  name: string;
  params?: object;
}

export interface MobileTabBarDescriptor {
  options: {
    title?: string;
    tabBarLabel?: unknown;
    tabBarAccessibilityLabel?: string;
    tabBarIcon?: (props: { focused: boolean; color: string; size: number }) => React.ReactNode;
  };
}

export interface MobileTabBarProps {
  state: {
    index: number;
    routes: MobileTabBarRoute[];
  };
  descriptors: Record<string, MobileTabBarDescriptor>;
  navigation: {
    emit: (event: { type: 'tabPress'; target: string; canPreventDefault: boolean }) => {
      defaultPrevented: boolean;
    };
    navigate: (name: string, params?: object) => void;
  };
}

export function MobileTabBar({ state, descriptors, navigation }: MobileTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-row border-t border-border bg-surface px-2 pt-2"
      style={{ paddingBottom: Math.max(insets.bottom, 8) }}
    >
      {state.routes.map((route, index) => {
        const descriptor = descriptors[route.key];
        const options = descriptor?.options ?? {};
        const label =
          typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : typeof options.title === 'string'
              ? options.title
              : route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
            onPress={onPress}
            className="min-h-11 flex-1 items-center justify-center rounded-lg px-1"
          >
            {options.tabBarIcon
              ? options.tabBarIcon({ focused: isFocused, color: '', size: 20 })
              : null}
            <Text
              numberOfLines={1}
              className={
                isFocused
                  ? 'mt-0.5 text-xs font-semibold text-accent'
                  : 'mt-0.5 text-xs text-muted'
              }
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
