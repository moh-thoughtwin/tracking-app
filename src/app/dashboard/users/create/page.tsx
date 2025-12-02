'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import 'react-phone-input-2/lib/style.css';
import TextEditor from '@/components/TextEditor';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import dynamic from 'next/dynamic';
import PageHeader from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import type { CountryData } from 'react-phone-input-2';

const PhoneInput = dynamic(() => import('react-phone-input-2'), {
  ssr: false,
});

export default function CreateUserPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    content: '',
    country: '',
  });
  const [sendType, setSendType] = useState<'immediate' | 'scheduled'>('immediate');
  const [scheduledDate, setScheduledDate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    console.log("form", formData.name)
    if (!formData.name.trim()) {
      setError('Name is required');
      setIsError(true);
    }
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create user');
      }

      // Send email if email is provided
      if (formData.email && sendType) {
        const emailResponse = await fetch(`/api/users/${data.user._id}/send-email`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            sendType,
            scheduledDate: sendType === 'scheduled' && scheduledDate ? scheduledDate.toISOString() : null,
          }),
        });

        if (!emailResponse.ok) {
          console.error('Failed to send email');
        }
      }

      router.push('/dashboard/users');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || 'An error occured');
      } else {
        setError("An unexpected error occurred");
      }
      // setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="Create User"
        subtitle="New Contact"
        actions={
          <Button variant="secondary" onClick={() => router.back()}>
            Back to List
          </Button>
        }
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="card-animate fade-up-1" padding="sm">
          <div className="section-heading">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Profile
              </p>
              <h3 className="text-2xl font-semibold text-[var(--color-text)]">Basic Information</h3>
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
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value })
                  setError('');
                  setIsError(false);
                }}
                className={`input-field ${isError ? 'input-error' : ''}`}
              // required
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
              <label className="text-sm font-semibold text-[var(--color-text)]">
                Phone Number
              </label>

              <PhoneInput
                country={"us"}
                value={formData.phone}
                onChange={(value: string, data: CountryData, _event, _formattedValue) => {
                  setFormData({
                    ...formData,
                    phone: value,
                    country: data?.name || formData.country,
                  });
                }}
                inputClass="phone-input-field"
                containerClass="phone-input-container"
                buttonClass="phone-input-button"
              />
              
              {/* <PhoneInput
                country={'us'}
                value={formData.phone}
                onChange={(phone: string, country: CountryData | void) => {
                  setFormData({
                    ...formData,
                    phone,
                    country: country?.name || formData.country,
                  });
                }}
                inputClass="phone-input-field"
                containerClass="phone-input-container"
                buttonClass="phone-input-button"
              /> */}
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
                Content
              </p>
              <h3 className="text-2xl font-semibold text-[var(--color-text)]">User Briefing</h3>
            </div>
          </div>
          <TextEditor
            value={formData.content}
            onChange={(value) => setFormData({ ...formData, content: value })}
          />
        </Card>

        {formData.email && (
          <Card className="card-animate fade-up-3" padding="sm">
            <div className="section-heading">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                  Automation
                </p>
                <h3 className="text-2xl font-semibold text-[var(--color-text)]">Email Delivery</h3>
              </div>
            </div>
            <div className="space-y-5">
              <div className="flex flex-col gap-4 md:flex-row">
                <label className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] px-4 py-3 text-sm font-semibold text-[var(--color-text)]">
                  <input
                    type="radio"
                    name="sendType"
                    value="immediate"
                    checked={sendType === 'immediate'}
                    onChange={() => setSendType('immediate')}
                    className="h-4 w-4 accent-[#7551FF]"
                  />
                  Send Immediately
                </label>
                <label className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] px-4 py-3 text-sm font-semibold text-[var(--color-text)]">
                  <input
                    type="radio"
                    name="sendType"
                    value="scheduled"
                    checked={sendType === 'scheduled'}
                    onChange={() => setSendType('scheduled')}
                    className="h-4 w-4 accent-[#7551FF]"
                  />
                  Send on Specific Date
                </label>
              </div>

              {sendType === 'scheduled' && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[var(--color-text)]">
                    Scheduled Date & Time
                  </label>
                  <DatePicker
                    selected={scheduledDate}
                    onChange={(date) => setScheduledDate(date)}
                    showTimeSelect
                    dateFormat="MMMM d, yyyy h:mm aa"
                    className="input-field"
                  />
                </div>
              )}
            </div>
          </Card>
        )}

        {error && (
          <div className="rounded-2xl border border-[#F15156]/30 bg-[#F15156]/10 px-4 py-3 text-sm font-semibold text-[#F15156]">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row">
          <Button type="submit" disabled={loading} size="lg" fullWidth={false}>
            {loading ? 'Creating...' : 'Create User'}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => router.back()}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

