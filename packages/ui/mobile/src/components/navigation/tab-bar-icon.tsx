import { HugeiconsIcon } from '@hugeicons/react-native';
import {
  DashboardSquare01Icon,
  DeliveryTruck01Icon,
  Home01Icon,
  Location01Icon,
  MapsIcon,
  Money01Icon,
  PackageIcon,
  ShoppingBag01Icon,
  Store01Icon,
  UserIcon,
  Wallet01Icon,
} from '@hugeicons/core-free-icons';
import { useThemeColor } from 'heroui-native';

export type TabIconName =
  | 'home'
  | 'orders'
  | 'track'
  | 'wallet'
  | 'profile'
  | 'dashboard'
  | 'products'
  | 'store'
  | 'account'
  | 'deliveries'
  | 'map'
  | 'earnings';

const TAB_ICONS = {
  home: Home01Icon,
  orders: ShoppingBag01Icon,
  track: Location01Icon,
  wallet: Wallet01Icon,
  profile: UserIcon,
  dashboard: DashboardSquare01Icon,
  products: PackageIcon,
  store: Store01Icon,
  account: UserIcon,
  deliveries: DeliveryTruck01Icon,
  map: MapsIcon,
  earnings: Money01Icon,
} as const;

export interface TabBarIconProps {
  label: TabIconName | string;
  focused: boolean;
  size?: number;
}

export function TabBarIcon({ label, focused, size = 20 }: TabBarIconProps) {
  const accentColor = useThemeColor('accent');
  const mutedColor = useThemeColor('muted');
  const icon = TAB_ICONS[label as TabIconName] ?? Home01Icon;

  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      color={focused ? accentColor : mutedColor}
      strokeWidth={focused ? 2 : 1.75}
    />
  );
}
