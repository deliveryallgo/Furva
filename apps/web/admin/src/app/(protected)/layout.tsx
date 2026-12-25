import type { ReactNode } from "react";
import { AdminConsoleShell } from "../../components/admin-console-shell";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return <AdminConsoleShell>{children}</AdminConsoleShell>;
}
