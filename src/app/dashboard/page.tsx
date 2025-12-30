'use client';

import React, { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import PageHeader from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import StatCard from '@/components/dashboard/StatCard';

interface DashboardStats {
  totalUsers: number;
  totalTrackings: number;
  totalEmails: number;
  sentEmails: number;
  trackingByDate: Record<string, number>;
  userActivity: Array<{ userName: string; count: number }>;
  countryDistribution: Array<{ _id: string; count: number }>;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
const highlightStats = [
  { title: 'Earnings', value: '$350.4', delta: '+12%', caption: 'vs last week' },
  { title: 'Spend this month', value: '$642.39', delta: '+8%', caption: 'processing' },
  { title: 'Sales', value: '$574.34', delta: '+32%', caption: 'since last month' },
  { title: 'Balance', value: '$1,000', caption: 'USD Wallet', icon: '🇺🇸' },
  { title: 'New Tasks', value: '154', caption: 'pending reviews' },
  { title: 'Total Projects', value: '2935', caption: 'all time' },
];

const monthlySpend = [
  { month: 'Oct', amount: 24 },
  { month: 'Nov', amount: 32 },
  { month: 'Dec', amount: 40 },
  { month: 'Jan', amount: 36 },
  { month: 'Feb', amount: 45 },
];

const weeklyRevenueData = [
  { day: 17, mobile: 8, desktop: 5, other: 2 },
  { day: 18, mobile: 10, desktop: 6, other: 3 },
  { day: 19, mobile: 9, desktop: 7, other: 2 },
  { day: 20, mobile: 11, desktop: 6, other: 3 },
  { day: 21, mobile: 12, desktop: 5, other: 2 },
  { day: 22, mobile: 10, desktop: 6, other: 3 },
  { day: 23, mobile: 11, desktop: 7, other: 4 },
  { day: 24, mobile: 13, desktop: 6, other: 3 },
  { day: 25, mobile: 12, desktop: 7, other: 3 },
];

const dailyTrafficData = [
  { hour: '00', value: 10 },
  { hour: '04', value: 14 },
  { hour: '08', value: 16 },
  { hour: '12', value: 22 },
  { hour: '14', value: 20 },
  { hour: '16', value: 18 },
  { hour: '18', value: 15 },
];

const pieChartData = [
  { name: 'Your files', value: 63, color: '#7551FF' },
  { name: 'System', value: 25, color: '#39B8FF' },
  { name: 'Other', value: 12, color: '#05CD99' },
];

const checkTable = [
  { name: 'Horizon UI PRO', progress: '17.5%', quantity: 2458, date: '24.Jun.2021' },
  { name: 'Horizon UI Free', progress: '10.8%', quantity: 1485, date: '12.Jun.2021' },
  { name: 'Weekly Update', progress: '21.9%', quantity: 1024, date: '5.Jun.2021' },
  { name: 'Venus 3D Asset', progress: '31.5%', quantity: 986, date: '7.Mar.2021' },
  { name: 'Marketplace', progress: '12.2%', quantity: 258, date: '17.Dec.2021' },
];

const complexTable = [
  { name: 'Horizon UI PRO', status: 'Approved', date: '18 Apr 2021', progress: 90 },
  { name: 'Horizon UI Free', status: 'Disable', date: '12 Apr 2021', progress: 30 },
  { name: 'Marketplace', status: 'Error', date: '20 May 2021', progress: 45 },
  { name: 'Weekly Updates', status: 'Approved', date: '12 Jul 2021', progress: 70 },
];

const tasks = [
  { label: 'Landing Page Design', done: true },
  { label: 'Dashboard Builder', done: true },
  { label: 'Mobile App Design', done: false },
  { label: 'Illustrations', done: false },
  { label: 'Promotional LP', done: false },
];

const teamMembers = [
  { name: 'Adela Parkson', role: 'Creative Director' },
  { name: 'Christian Mad', role: 'Product Designer' },
  { name: 'Jason Statham', role: 'Junior Graphic Designer' },
];

const calendarWeeks = [
  ['26', '27', '28', '29', '30', '31', '01'],
  ['02', '03', '04', '05', '06', '07', '08'],
  ['09', '10', '11', '12', '13', '14', '15'],
  ['16', '17', '18', '19', '20', '21', '22'],
  ['23', '24', '25', '26', '27', '28', '29'],
];

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/dashboard/stats', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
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

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-xl text-red-600 dark:text-red-400">Failed to load stats</div>
      </div>
    );
  }

  const trackingData = Object.entries(stats.trackingByDate).map(([date, count]) => ({
    date,
    count,
  }));

  const countryData = stats.countryDistribution.map((item) => ({
    name: item._id || 'Unknown',
    value: item.count,
  }));

  return (
    <div className="space-y-10 page-enter">
      <PageHeader
        title="Horizon Dashboard"
        subtitle="Tracking Overview"
        actions={
          <Button variant="secondary" size="md">
            Export Report
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {highlightStats.map((stat, idx) => (
          <Card
            key={stat.title}
            className={`card-animate fade-up-${(idx % 4) + 1} text-[var(--color-text)]`}
            padding="sm"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
              {stat.title}
            </p>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                {stat.caption && (
                  <p className="text-sm text-[var(--color-text-muted)]">{stat.caption}</p>
                )}
              </div>
              <div className="text-right text-sm font-semibold text-[#05CD99]">
                {stat.delta}
              </div>
              {stat.icon && (
                <span className="text-2xl" role="img" aria-label="flag">
                  {stat.icon}
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="card-animate fade-up-1 lg:col-span-2" padding="sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                This Month
              </p>
              <h3 className="text-3xl font-bold text-[var(--color-text)]">$37.5K</h3>
              <p className="text-sm text-[#05CD99] font-semibold">Total Spent · +2.45%</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-[var(--color-card-muted)] px-4 py-2 text-sm font-semibold">
              <span className="h-3 w-3 rounded-full bg-[#05CD99]" /> On track
            </div>
          </div>
          <div className="chart-frame mt-6">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={monthlySpend}>
                <defs>
                  <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7551FF" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#7551FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fill: 'var(--color-text-muted)' }} axisLine={false} />
                <YAxis hide />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#7551FF"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorSpend)"
                />
                <Line type="monotone" dataKey="amount" stroke="#05CD99" strokeWidth={2} dot />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="card-animate fade-up-2" padding="sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Weekly Revenue
              </p>
              <h3 className="text-2xl font-semibold text-[var(--color-text)]">$15.4K</h3>
            </div>
            <button className="rounded-full bg-[var(--color-card-muted)] px-3 py-1 text-xs font-semibold text-[var(--color-text-muted)]">
              View
            </button>
          </div>
          <div className="chart-frame mt-4">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={weeklyRevenueData} barGap={6}>
                <XAxis dataKey="day" tick={{ fill: 'var(--color-text-muted)' }} axisLine={false} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="mobile" stackId="a" fill="#7551FF" radius={[10, 10, 0, 0]} />
                <Bar dataKey="desktop" stackId="a" fill="#39B8FF" radius={[10, 10, 0, 0]} />
                <Bar dataKey="other" stackId="a" fill="#05CD99" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="card-animate fade-up-1" padding="sm">
          <div className="section-heading mb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Check Table
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {checkTable.map((row) => (
              <div key={row.name} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-semibold text-[var(--color-text)]">{row.name}</p>
                  <p className="text-[var(--color-text-muted)]">{row.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[#7551FF]">{row.progress}</p>
                  <p className="text-[var(--color-text-muted)]">{row.quantity}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="card-animate fade-up-2" padding="sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Daily Traffic
              </p>
              <h3 className="text-3xl font-bold text-[var(--color-text)]">2.579</h3>
              <p className="text-sm font-semibold text-[#05CD99]">Visitors · +2.45%</p>
            </div>
          </div>
          <div className="chart-frame mt-4">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={dailyTrafficData}>
                <XAxis dataKey="hour" tick={{ fill: 'var(--color-text-muted)' }} axisLine={false} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="value" fill="#7551FF" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="card-animate fade-up-3" padding="sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Your Pie Chart
              </p>
              <h3 className="text-2xl font-semibold text-[var(--color-text)]">Monthly</h3>
            </div>
          </div>
          <div className="chart-frame mt-4">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieChartData.map((entry, idx) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-around text-sm font-semibold">
            {pieChartData.map((entry) => (
              <div key={entry.name} className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: entry.color }}
                ></span>
                <span className="text-[var(--color-text)]">{entry.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="card-animate fade-up-1" padding="sm">
          <div className="section-heading mb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Complex Table
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {complexTable.map((row) => (
              <div key={row.name} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-semibold text-[var(--color-text)]">{row.name}</p>
                  <p className="text-[var(--color-text-muted)]">{row.date}</p>
                </div>
                <div className="w-32">
                  <div className="h-2 rounded-full bg-[var(--color-card-muted)]">
                    <div
                      className="h-full rounded-full bg-[#7551FF]"
                      style={{ width: `${row.progress}%` }}
                    ></div>
                  </div>
                </div>
                <div
                  className={`rounded-2xl px-3 py-1 text-xs font-semibold ${
                    row.status === 'Approved'
                      ? 'bg-[#05CD99]/15 text-[#05CD99]'
                      : row.status === 'Error'
                      ? 'bg-[#F15156]/15 text-[#F15156]'
                      : 'bg-[#FFB547]/15 text-[#FFB547]'
                  }`}
                >
                  {row.status}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-5 md:grid-cols-2">
          <Card className="card-animate fade-up-2" padding="sm">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Tasks
              </p>
              <button className="text-sm font-semibold text-[#7551FF]">...</button>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              {tasks.map((task) => (
                <label key={task.label} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.done}
                    readOnly
                    className="h-4 w-4 accent-[#7551FF]"
                  />
                  <span
                    className={`font-semibold ${
                      task.done ? 'text-[var(--color-text-muted)] line-through' : ''
                    }`}
                  >
                    {task.label}
                  </span>
                </label>
              ))}
            </div>
          </Card>

          <Card className="card-animate fade-up-3" padding="sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                  April · 2021
                </p>
              </div>
              <button className="text-sm font-semibold text-[#7551FF]">...</button>
            </div>
            <div className="mt-4 space-y-2 text-center text-sm font-semibold">
              {calendarWeeks.map((week, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  {week.map((day) => (
                    <span
                      key={day}
                      className={`flex h-8 w-8 items-center justify-center rounded-2xl ${
                        ['27', '28'].includes(day)
                          ? 'bg-[#7551FF] text-white'
                          : 'text-[var(--color-text)]'
                      }`}
                    >
                      {day}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        <Card className="card-animate fade-up-1" padding="sm">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
            Business Design
          </p>
          <h3 className="mt-3 text-xl font-semibold text-[var(--color-text)]">
            What do you need to know to create better products?
          </h3>
          <div className="mt-4 flex gap-3 text-sm text-[var(--color-text-muted)]">
            <span>85 mins</span>·<span>Video format</span>
          </div>
          <Button className="mt-6 w-full" size="md">
            Get Started
          </Button>
        </Card>

        <Card className="card-animate fade-up-2" padding="sm">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
            Team Members
          </p>
          <div className="mt-4 space-y-4">
            {teamMembers.map((member) => (
              <div key={member.name} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[var(--color-text)]">{member.name}</p>
                  <p className="text-sm text-[var(--color-text-muted)]">{member.role}</p>
                </div>
                <button className="text-sm font-semibold text-[#7551FF]">...</button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="card-animate fade-up-3 bg-gradient-to-br from-[#7551FF]/20 via-[#3311DB]/20 to-[#05CD99]/10 text-white" padding="sm" shadow={false}>
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            Control card security
          </p>
          <h3 className="mt-4 text-2xl font-bold">In-app with a tap</h3>
          <p className="mt-2 text-sm text-white/80">
            Discover our cards benefits, with one tap.
          </p>
          <Button className="mt-6 w-full" size="md">
            Cards
          </Button>
        </Card>

        <Card className="card-animate fade-up-4 overflow-hidden p-0">
          <div
            className="h-32 w-full bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=60)',
            }}
          />
          <div className="p-5">
            <div className="flex items-center gap-3">
              <img
                src="https://upload.wikimedia.org/wikipedia/sco/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1024px-Starbucks_Corporation_Logo_2011.svg.png"
                alt="Starbucks"
                className="h-10 w-10 rounded-full object-contain bg-white p-1"
              />
              <div>
                <p className="text-lg font-semibold text-[var(--color-text)]">Starbucks</p>
                <p className="text-sm text-[var(--color-text-muted)]">10% cashback & off</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Users" value={stats.totalUsers} icon="👥" />
        <StatCard label="Total Trackings" value={stats.totalTrackings} icon="🛰️" accent="success" />
        <StatCard label="Total Emails" value={stats.totalEmails} icon="✉️" accent="warning" />
        <StatCard label="Sent Emails" value={stats.sentEmails} icon="✅" />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="card-animate fade-up-2 lg:col-span-2" padding="sm">
          <div className="section-heading">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Activity
              </p>
              <h3 className="text-2xl font-semibold text-[var(--color-text)]">
                Tracking Activity (30 days)
              </h3>
            </div>
          </div>
          <div className="chart-frame">
            <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trackingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(226,232,240,0.5)" />
              <XAxis dataKey="date" tick={{ fill: 'var(--color-text-muted)' }} />
              <YAxis tick={{ fill: 'var(--color-text-muted)' }} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#7551FF" strokeWidth={3} dot={false} />
            </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="card-animate fade-up-3" padding="sm">
          <div className="section-heading">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Geography
              </p>
              <h3 className="text-2xl font-semibold text-[var(--color-text)]">
                Country Distribution
              </h3>
            </div>
          </div>
          <div className="chart-frame">
            <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={countryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : '0'}%`}
                outerRadius={100}
                dataKey="value"
              >
                {countryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="card-animate fade-up-4" padding="sm">
        <div className="section-heading">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">Users</p>
            <h3 className="text-2xl font-semibold text-[var(--color-text)]">Top User Activity</h3>
          </div>
        </div>
        <div className="chart-frame">
          <ResponsiveContainer width="100%" height={260}>
          <BarChart data={stats.userActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(226,232,240,0.5)" />
            <XAxis dataKey="userName" tick={{ fill: 'var(--color-text-muted)' }} />
            <YAxis tick={{ fill: 'var(--color-text-muted)' }} />
            <Tooltip />
            <Bar dataKey="count" fill="#7551FF" radius={[8, 8, 0, 0]} />
          </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

