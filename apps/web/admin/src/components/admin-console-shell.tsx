"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebarShell, type AdminSidebarNavGroup } from "@furva/ui-web";

const ADMIN_NAV_GROUPS: AdminSidebarNavGroup[] = [
  {
    title: "Overview",
    items: [{ href: "/", label: "Analytics", matchPrefixes: ["/dashboard"] }],
  },
  {
    title: "Management",
    items: [{ href: "/users", label: "Users" }],
  },
  {
    title: "System",
    items: [{ href: "/settings", label: "Settings" }],
  },
];

export function AdminConsoleShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  return (
    <AdminSidebarShell
      appName="Furva Admin"
      brandSubtitle="Platform Console"
      currentPath={pathname}
      groups={ADMIN_NAV_GROUPS}
      pageTitle="Furva Admin"
      pageDescription="Placeholder console shell"
    >
      {children}
    </AdminSidebarShell>
  );
}
