'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useAuth } from '@/contexts/AuthContext';

interface User {
  _id: string;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  content?: string;
  country?: string;
  createdAt: string;
  updatedAt: string;
}

export default function ViewUserPage() {
  const params = useParams();
  const { token } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const userId = useMemo(() => {
    const rawId = params?.id;
    return Array.isArray(rawId) ? rawId[0] : rawId;
  }, [params]);

  useEffect(() => {
    if (userId && token) {
      fetchUser(userId, token);
    }
  }, [userId, token]);

  const fetchUser = async (id: string, authToken: string) => {
    try {
      const response = await fetch(`/api/users/${id}`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      const data = await response.json();
      if (data.success) {
        setUser(data.user);
        setError('');
      } else {
        setError(data.error || 'User not found');
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      setError('We could not load this user. Please try again.');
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

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-xl text-red-600 dark:text-red-400">{error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="User Profile"
        subtitle="Identity & Activity"
        actions={
          <div className="flex gap-3">
            <Link href="/dashboard/users">
              <Button variant="secondary">Back to List</Button>
            </Link>
            <Link href={`/dashboard/users/edit/${user!._id}`}>
              <Button>Edit User</Button>
            </Link>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="card-animate fade-up-1 bg-gradient-to-br from-[#7551FF]/15 via-[#3311DB]/20 to-[#05CD99]/10 text-[var(--color-text)]" padding="sm" shadow={false}>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/30 text-3xl font-bold text-[#050816]">
              {user!.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">Active User</p>
              <h2 className="text-3xl font-bold text-white">{user!.name}</h2>
            </div>
          </div>
          <div className="mt-8 space-y-4 text-white">
            <p className="text-sm text-white/80">Email</p>
            <p className="text-lg font-semibold">{user!.email || 'Not provided'}</p>
            <p className="text-sm text-white/80">Phone</p>
            <p className="text-lg font-semibold">{user!.phone || 'Not provided'}</p>
            <p className="text-sm text-white/80">Country</p>
            <p className="text-lg font-semibold">{user!.country || 'Not provided'}</p>
          </div>
        </Card>

        <Card className="card-animate fade-up-2 lg:col-span-2" padding="sm">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Address
              </p>
              <p className="text-lg font-semibold text-[var(--color-text)]">{user!.address || '-'}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Last Updated
              </p>
              <p className="text-lg font-semibold text-[var(--color-text)]">
                {new Date(user!.updatedAt).toLocaleString()}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Created
              </p>
              <p className="text-lg font-semibold text-[var(--color-text)]">
                {new Date(user!.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
          {user!.content && (
            <div className="mt-8">
              <div className="section-heading mb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                    Notes
                  </p>
                  <h3 className="text-2xl font-semibold text-[var(--color-text)]">User Brief</h3>
                </div>
              </div>
              <div
                className="prose dark:prose-invert max-w-none rounded-2xl border border-[var(--color-border)] bg-[var(--color-card-muted)] p-6"
                dangerouslySetInnerHTML={{ __html: user!.content }}
              />
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

