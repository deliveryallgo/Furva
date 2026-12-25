'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '../utils/cn';
import { ThemeSwitch } from './theme-switch';

export interface AdminSidebarNavItem {
  href: string;
  label: string;
  matchPrefixes?: string[];
}

export interface AdminSidebarNavGroup {
  title: string;
  items: AdminSidebarNavItem[];
}

export interface AdminSidebarShellProps {
  appName: string;
  brandSubtitle?: string;
  currentPath: string;
  groups: AdminSidebarNavGroup[];
  pageTitle: string;
  pageDescription?: string;
  headerActions?: ReactNode;
  children: ReactNode;
}

function isItemActive(currentPath: string, item: AdminSidebarNavItem): boolean {
  if (item.href === '/') {
    if (currentPath === '/') return true;
    return (item.matchPrefixes ?? []).some((prefix) => currentPath.startsWith(prefix));
  }
  if (currentPath === item.href || currentPath.startsWith(`${item.href}/`)) return true;
  return (item.matchPrefixes ?? []).some((prefix) => currentPath.startsWith(prefix));
}

export function AdminSidebarShell({
  appName,
  brandSubtitle,
  currentPath,
  groups,
  pageTitle,
  pageDescription,
  headerActions,
  children,
}: AdminSidebarShellProps) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar md:flex">
        <div className="flex h-14 flex-col justify-center border-b border-border px-4">
          <span className="text-sm font-semibold tracking-tight">{appName}</span>
          {brandSubtitle ? <span className="text-xs text-muted">{brandSubtitle}</span> : null}
        </div>
        <nav aria-label="Sidebar navigation" className="flex-1 space-y-5 overflow-y-auto p-3">
          {groups.map((group) => (
            <div key={group.title} className="space-y-1">
              <p className="px-2 text-xs font-medium text-muted uppercase tracking-wider">
                {group.title}
              </p>
              {group.items.map((item) => {
                const active = isItemActive(currentPath, item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block rounded-md px-3 py-2 text-sm transition-colors',
                      active
                        ? 'bg-primary text-primary-foreground font-medium'
                        : 'text-foreground hover:bg-secondary',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between gap-4 border-b border-border bg-surface px-4 md:px-6">
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold">{pageTitle}</h1>
            {pageDescription ? (
              <p className="hidden truncate text-xs text-muted sm:block">{pageDescription}</p>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            {headerActions}
            <ThemeSwitch />
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
