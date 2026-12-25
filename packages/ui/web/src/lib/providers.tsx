'use client';

import type { ReactNode } from 'react';
import { ThemeProvider } from './theme-provider';

export function WebProviders({ children }: { children: ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
