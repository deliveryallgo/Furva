import type { ReactNode } from 'react';
import { WebProviders } from './providers';

export type WebBrand = 'admin' | 'customer' | 'merchant' | 'rider';

export function WebRootLayout({
  brand,
  children,
}: {
  brand: WebBrand;
  children: ReactNode;
}) {
  return (
    <html lang="en" data-brand={brand} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <WebProviders>{children}</WebProviders>
      </body>
    </html>
  );
}
