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

export default function UsersListPage() {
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
        <div className="text-xl text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="User Directory"
        subtitle="Manage Profiles"
        actions={
          <Link href="/dashboard/users/create">
            <Button>Create New User</Button>
          </Link>
        }
      />

      <Card className="overflow-hidden p-0 card-animate fade-up-1" padding="sm">
        <div className="flex flex-col gap-4 px-6 pb-4 pt-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-semibold text-[var(--color-text)]">All Users</h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              {users.length} total records synced with database
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" size="md">
              Filter
            </Button>
            <Button variant="secondary" size="md">
              Export CSV
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Country</th>
                <th>Created</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[var(--color-text-muted)]">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id}>
                    <td className="text-sm font-semibold text-[var(--color-text)]">{user.name}</td>
                    <td className="text-sm text-[var(--color-text-muted)]">{user.email || '-'}</td>
                    <td className="text-sm text-[var(--color-text-muted)]">{user.phone || '-'}</td>
                    <td className="text-sm text-[var(--color-text-muted)]">{user.address || '-'}</td>
                    <td className="text-sm text-[var(--color-text-muted)]">{user.country || '-'}</td>
                    <td className="text-sm text-[var(--color-text-muted)]">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="text-right text-sm font-semibold">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          href={`/dashboard/users/view/${user._id}`}
                          className="text-[#7551FF] hover:underline"
                        >
                          View
                        </Link>
                        <Link
                          href={`/dashboard/users/edit/${user._id}`}
                          className="text-[#05CD99] hover:underline"
                        >
                          Edit
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

