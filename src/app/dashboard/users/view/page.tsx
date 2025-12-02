'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import Card from '@/components/ui/Card';

interface User {
  _id: string;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  country?: string;
  createdAt: string;
}

export default function ViewUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (data.success) {
        setUsers(data.users);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-xl text-[var(--color-text-muted)]">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="User Cards"
        subtitle="Browse Records"
        actions={
          <Link href="/dashboard/users/create">
            <Button size="md">Create User</Button>
          </Link>
        }
      />

      {users.length === 0 ? (
        <Card className="card-animate fade-up-1 text-center" padding="sm">
          <h3 className="text-xl font-semibold text-[var(--color-text)]">No users yet</h3>
          <p className="text-sm text-[var(--color-text-muted)]">
            Start by adding your first contact and they will appear here.
          </p>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {users.map((user, index) => (
            <Link
              key={user._id}
              href={`/dashboard/users/view/${user._id}`}
              className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551FF] focus-visible:ring-offset-2"
              prefetch={false}
            >
              <Card
                className={`card-animate fade-up-${(index % 4) + 1} h-full transition hover:-translate-y-1`}
                padding="sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                      {user.country || 'Unassigned'}
                    </p>
                    <h3 className="text-xl font-semibold text-[var(--color-text)]">{user.name}</h3>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-card-muted)] text-lg font-bold text-[var(--color-text)]">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-sm text-[var(--color-text-muted)]">
                  <p>📧 {user.email || 'No email provided'}</p>
                  <p>📱 {user.phone || 'No phone provided'}</p>
                  <p>📍 {user.address || 'Address missing'}</p>
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                  Created {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

