import { Tabs } from "expo-router";
import { MobileTabBar, TabBarIcon, useMobileTabScreenOptions } from "@furva/ui-mobile";

export default function MerchantTabLayout() {
  const tabScreenOptions = useMobileTabScreenOptions();

  return (
    <Tabs screenOptions={tabScreenOptions} tabBar={(props) => <MobileTabBar {...props} />}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ focused }) => <TabBarIcon label="dashboard" focused={focused} />,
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
        name="products/index"
        options={{
          title: "Products",
          tabBarIcon: ({ focused }) => <TabBarIcon label="products" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="store/index"
        options={{
          title: "Store",
          tabBarIcon: ({ focused }) => <TabBarIcon label="store" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="account/index"
        options={{
          title: "Account",
          tabBarIcon: ({ focused }) => <TabBarIcon label="account" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
