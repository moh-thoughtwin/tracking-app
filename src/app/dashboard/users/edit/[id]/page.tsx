'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import 'react-phone-input-2/lib/style.css';
import TextEditor from '@/components/TextEditor';
import PageHeader from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useAuth } from '@/contexts/AuthContext';
import type { CountryData } from 'react-phone-input-2';

const PhoneInput = dynamic(() => import('react-phone-input-2'), {
  ssr: false,
});

export default function EditUserPage() {
  const params = useParams();
  const router = useRouter();
  const { token } = useAuth();
  const userId = useMemo(() => {
    const rawId = params?.id;
    return Array.isArray(rawId) ? rawId[0] : rawId;
  }, [params]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    content: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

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
        setFormData({
          name: data.user.name || '',
          phone: data.user.phone || '',
          email: data.user.email || '',
          address: data.user.address || '',
          content: data.user.content || '',
          country: data.user.country || '',
        });
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      setError('Unable to load user details. Please try again.');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('Name is required');
      return;
    }
    if (!userId) {
      setError('Missing user information');
      return;
    }
    if (!token) {
      setError('You are not authorized. Please login again.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update user');
      }

      router.push('/dashboard/users');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || 'An error occurred');
      } else {
        setError("An error occurred");
      }
      // setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-xl text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="Edit User"
        subtitle="Update Profile"
        actions={
          <Button variant="secondary" onClick={() => router.back()}>
            Back
          </Button>
        }
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="card-animate fade-up-1" padding="sm">
          <div className="section-heading">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Contact
              </p>
              <h3 className="text-2xl font-semibold text-[var(--color-text)]">Profile Details</h3>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--color-text)]">
                Name <span className="text-[#F15156]">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--color-text)]">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--color-text)]">Phone Number</label>
              {/* <PhoneInput
                country={'us'}
                value={formData.phone}
                onChange={(phone: string, country: CountryData | void) => {
                  const countryName = country?.name ?? formData.country;
                  setFormData({
                    ...formData,
                    phone,
                    country: countryName,
                  });
                }}
                inputClass="input-field"
                containerClass="phone-input-container"
              /> */}
              <PhoneInput
                country="us"
                value={formData.phone}
                onChange={(value: string, data: CountryData | object) => {
                  const countryName = (data as CountryData)?.name ?? formData.country;

                  setFormData(prev => ({
                    ...prev,
                    phone: value,
                    country: countryName,
                  }));
                }}
                inputClass="phone-input-field"
                containerClass="phone-input-container"
                buttonClass="phone-input-button"
              />

            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--color-text)]">Address</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="input-field textarea-field"
              />
            </div>
          </div>
        </Card>

        <Card className="card-animate fade-up-2" padding="sm">
          <div className="section-heading">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Notes
              </p>
              <h3 className="text-2xl font-semibold text-[var(--color-text)]">Briefing</h3>
            </div>
          </div>
          <TextEditor
            value={formData.content}
            onChange={(value) => setFormData({ ...formData, content: value })}
          />
        </Card>

        {error && (
          <div className="rounded-2xl border border-[#F15156]/30 bg-[#F15156]/10 px-4 py-3 text-sm font-semibold text-[#F15156]">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row">
          <Button type="submit" size="lg" disabled={loading}>
            {loading ? 'Updating...' : 'Update User'}
          </Button>
          <Button variant="secondary" size="lg" type="button" onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

