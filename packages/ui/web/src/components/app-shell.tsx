'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '../utils/cn';
import { ThemeSwitch } from './theme-switch';

export interface AppShellNavItem {
  id: string;
  label: string;
  href: string;
}

export interface AppShellProps {
  appName: string;
  badgeText?: string;
  navItems: AppShellNavItem[];
  activeNav: string;
  children: ReactNode;
}

export function AppShell({ appName, badgeText, navItems, activeNav, children }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-surface">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold tracking-tight">{appName}</span>
            {badgeText ? (
              <span className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs text-muted">
                {badgeText}
              </span>
            ) : null}
          </div>
          <nav aria-label="Primary navigation" className="flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = item.id === activeNav;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'rounded-md px-3 py-1.5 text-sm whitespace-nowrap transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground font-medium'
                      : 'text-muted hover:bg-secondary hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <ThemeSwitch />
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">{children}</main>
    </div>
  );
}
