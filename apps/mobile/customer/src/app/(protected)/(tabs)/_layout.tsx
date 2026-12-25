import { Tabs } from "expo-router";
import { MobileTabBar, TabBarIcon, useMobileTabScreenOptions } from "@furva/ui-mobile";

export default function CustomerTabLayout() {
  const tabScreenOptions = useMobileTabScreenOptions();

  return (
    <Tabs screenOptions={tabScreenOptions} tabBar={(props) => <MobileTabBar {...props} />}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => <TabBarIcon label="home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="orders/index"
        options={{
          title: "Orders",
          tabBarIcon: ({ focused }) => <TabBarIcon label="orders" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="track/index"
        options={{
          title: "Track",
          tabBarIcon: ({ focused }) => <TabBarIcon label="track" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="wallet/index"
        options={{
          title: "Wallet",
          tabBarIcon: ({ focused }) => <TabBarIcon label="wallet" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile/index"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => <TabBarIcon label="profile" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
