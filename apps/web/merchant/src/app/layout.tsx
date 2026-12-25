import "./globals.css";
import type { ReactNode } from "react";
import { WebRootLayout } from "@furva/ui-web/next";

export const metadata = {
  title: "Furva Merchant",
  description: "Furva Merchant application",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <WebRootLayout brand="merchant">{children}</WebRootLayout>;
}
