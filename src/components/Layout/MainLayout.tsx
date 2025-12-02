'use client';

import React from 'react';
import Sidebar from './Sidebar';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] lg:flex-row">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-transparent px-6 py-10 sm:px-10">
        <div className="mx-auto max-w-[1400px] space-y-8">{children}</div>
      </main>
    </div>
  );
}

