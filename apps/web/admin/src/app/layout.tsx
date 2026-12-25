import "./globals.css";
import type { ReactNode } from "react";
import { WebRootLayout } from "@furva/ui-web/next";

export const metadata = {
  title: "Furva Admin",
  description: "Furva Admin application",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <WebRootLayout brand="admin">{children}</WebRootLayout>;
}
