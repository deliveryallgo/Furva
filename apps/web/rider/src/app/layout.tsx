import "./globals.css";
import type { ReactNode } from "react";
import { WebRootLayout } from "@furva/ui-web/next";

export const metadata = {
  title: "Furva Rider",
  description: "Furva Rider application",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <WebRootLayout brand="rider">{children}</WebRootLayout>;
}
