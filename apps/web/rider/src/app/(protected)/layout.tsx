import type { ReactNode } from "react";
import { RiderShell } from "../../components/rider-shell";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return <RiderShell>{children}</RiderShell>;
}
