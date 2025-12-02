'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';

type IconDefaultPrototype = typeof L.Icon.Default.prototype & {
  _getIconUrl?: () => string;
};

delete (L.Icon.Default.prototype as IconDefaultPrototype)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), {
  ssr: false,
});
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), {
  ssr: false,
});
const Marker = dynamic(() => import('react-leaflet').then((mod) => mod.Marker), {
  ssr: false,
});
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), {
  ssr: false,
});

interface TrackingData {
  _id: string;
  userId: {
    name: string;
    email?: string;
  };
  ipAddress: string;
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
  clickedAt: string;
}

export default function MapPage() {
  const [trackings, setTrackings] = useState<TrackingData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrackings();
  }, []);

  const fetchTrackings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/tracking', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (data.success) {
        setTrackings(data.trackings);
      }
    } catch (error) {
      console.error('Error fetching trackings:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-xl text-gray-600 dark:text-gray-400">Loading map...</div>
      </div>
    );
  }

  const validTrackings = trackings.filter((t) => t.latitude !== 0 && t.longitude !== 0);

  const FALLBACK_LATITUDE = 22.69184;
  const FALLBACK_LONGITUDE = 75.8972416;

  const hasTrackings = validTrackings.length > 0;
  const centerLat = hasTrackings
    ? validTrackings.reduce((sum, t) => sum + t.latitude, 0) / validTrackings.length
    : FALLBACK_LATITUDE;
  const centerLng = hasTrackings
    ? validTrackings.reduce((sum, t) => sum + t.longitude, 0) / validTrackings.length
    : FALLBACK_LONGITUDE;
  const defaultZoom = hasTrackings ? 3 : 2;

  return (
    <div className="space-y-6 page-enter">
      <PageHeader title="Live Map" subtitle="User Pings" />

      <Card className="p-0 card-animate fade-up-1" shadow>
        <div className="section-heading px-6 pt-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
              Map
            </p>
            <h3 className="text-2xl font-semibold text-[var(--color-text)]">User Locations</h3>
          </div>
          <div className="rounded-2xl bg-[var(--color-card-muted)] px-4 py-2 text-sm font-semibold text-[var(--color-text)]">
            {validTrackings.length} tracked visits
          </div>
        </div>
        <div className="px-6 pb-6">
          <div className="relative h-[70vh] rounded-3xl overflow-hidden">
            <MapContainer center={[centerLat, centerLng]} zoom={defaultZoom} className="h-full w-full">
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              {validTrackings.map((tracking) => (
                <Marker key={tracking._id} position={[tracking.latitude, tracking.longitude]}>
                  <Popup>
                    <div className="text-sm">
                      <p className="font-semibold">{tracking.userId.name}</p>
                      {tracking.userId.email && <p>{tracking.userId.email}</p>}
                      <p className="text-[var(--color-text-muted)]">IP: {tracking.ipAddress}</p>
                      {tracking.city && <p>City: {tracking.city}</p>}
                      {tracking.country && <p>Country: {tracking.country}</p>}
                      <p>Date: {new Date(tracking.clickedAt).toLocaleString()}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
            {!hasTrackings && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--color-card)]/90 text-center backdrop-blur-sm">
                <p className="text-lg font-semibold text-[var(--color-text)]">No tracking data yet</p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Send a tracking link to start collecting geolocations.
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
