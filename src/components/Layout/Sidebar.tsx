'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: '📊' },
  { name: 'Users', path: '/dashboard/users', icon: '👥' },
  { name: 'Create', path: '/dashboard/users/create', icon: '➕' },
  { name: 'View Cards', path: '/dashboard/users/view', icon: '🗂️' },
  { name: 'Map View', path: '/dashboard/map', icon: '🗺️' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="lg:hidden border-b border-[var(--color-border)] bg-[var(--color-card)] px-4 py-4 text-[var(--color-text)] shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">Tracking HQ</p>
            <h1 className="text-2xl font-bold">Dashboard</h1>
          </div>
          <button
            onClick={toggleTheme}
            className="rounded-2xl border border-[var(--color-border)] px-3 py-2 text-xs font-semibold text-[var(--color-text)] transition hover:border-[#7551FF] hover:text-[#7551FF]"
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-white shadow-lg'
                    : 'bg-[var(--color-card-muted)] text-[var(--color-text)]'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </header>
      <aside className="hidden min-h-screen w-72 flex-col border-r border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] shadow-2xl lg:flex">
        <div className="border-b border-[var(--color-border)] px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-card-muted)] text-2xl">
              🚀
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[var(--color-text)]">Tracking HQ</h1>
              {user && <p className="text-sm text-[var(--color-text-muted)]">{user.name}</p>}
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/30'
                    : 'text-[var(--color-text-muted)] hover:bg-[var(--color-card-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 px-4 pb-8">
          <button
            onClick={toggleTheme}
            className="w-full rounded-2xl border border-[var(--color-border)] px-4 py-3 text-sm font-semibold text-[var(--color-text)] transition hover:border-[#7551FF] hover:text-[#7551FF]"
          >
            {theme === 'light' ? 'Switch to Dark' : 'Switch to Light'}
          </button>
          <button
            onClick={logout}
            className="w-full rounded-2xl bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

