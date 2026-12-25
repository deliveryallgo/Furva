"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AppShell, type AppShellNavItem } from "@furva/ui-web";

const NAV_ITEMS: AppShellNavItem[] = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard" },
];

export function CustomerShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const active = NAV_ITEMS.find((item) => pathname.startsWith(item.href))?.id ?? NAV_ITEMS[0]?.id ?? "";
  return (
    <AppShell appName="Furva Customer" badgeText="Customer" navItems={NAV_ITEMS} activeNav={active}>
      {children}
    </AppShell>
  );
}
