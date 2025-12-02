
'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Card from '@/components/ui/Card';
import PageHeader from '@/components/ui/PageHeader';

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapContainer = dynamic(
    () => import('react-leaflet').then((m) => m.MapContainer),
    { ssr: false }
);
const TileLayer = dynamic(
    () => import('react-leaflet').then((m) => m.TileLayer),
    { ssr: false }
);
const Marker = dynamic(
    () => import('react-leaflet').then((m) => m.Marker),
    { ssr: false }
);
const Popup = dynamic(
    () => import('react-leaflet').then((m) => m.Popup),
    { ssr: false }
);

interface UserPayload {
    _id: string;
    name: string;
    email?: string;
    phone?: string;
    address?: string;
    country?: string;
    content?: string;
}

interface TrackingPayload {
    latitude: number;
    longitude: number;
    city?: string | null;
    region?: string | null;
    country?: string | null;
    ipAddress?: string;
    clickedAt: string;
}

interface TrackResponse {
    success: boolean;
    user: UserPayload;
    tracking: TrackingPayload;
}

interface TrackPageProps {
    data: TrackResponse;
}

export default function TrackPage({ data }: TrackPageProps) {
    const { user, tracking } = data;
    const [liveCoords, setLiveCoords] = useState<{ lat: number; lng: number } | null>(null);

    // Live location tracking
    useEffect(() => {
        if (!navigator.geolocation) return;
        const watcher = navigator.geolocation.watchPosition(
            (pos) => setLiveCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
            (err) => console.warn('Geolocation blocked:', err),
            { enableHighAccuracy: true, maximumAge: 10000 }
        );

    }, []);

    const coordinates = useMemo(() => {
        if (liveCoords) return liveCoords;
        if (tracking && tracking.latitude && tracking.longitude) {
            return { lat: tracking.latitude, lng: tracking.longitude };
        }
        return { lat: 22.7196, lng: 75.8577 };
    }, [liveCoords, tracking]);

    const mapCenter = [coordinates.lat, coordinates.lng] as [number, number];
    const zoomLevel = coordinates ? 13 : 3;

    return (
        <div className="min-h-screen bg-[var(--color-bg)] py-10"> <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
            <PageHeader title={`Hi ${user.name}`} subtitle="Your private brief" />

            {/* USER DETAILS */}
            <div className="grid gap-5 lg:grid-cols-2">
                <Card padding="lg" className="space-y-4">
                    <div>
                        <p className="text-xs text-gray-400 uppercase">User</p>
                        <h2 className="text-lg font-semibold">{user.name}</h2>
                    </div>

                    <dl className="grid gap-2 text-sm">
                        {user.email && (
                            <div className="flex justify-between border-b pb-1 text-gray-700">
                                <dt className="text-gray-400">Email</dt>
                                <dd>{user.email}</dd>
                            </div>
                        )}
                        {user.phone && (
                            <div className="flex justify-between border-b pb-1 text-gray-700">
                                <dt className="text-gray-400">Phone</dt>
                                <dd>{user.phone}</dd>
                            </div>
                        )}
                        {user.address && (
                            <div className="flex justify-between border-b pb-1 text-gray-700">
                                <dt className="text-gray-400">Address</dt>
                                <dd>{user.address}</dd>
                            </div>
                        )}
                        {user.country && (
                            <div className="flex justify-between text-gray-700">
                                <dt className="text-gray-400">Country</dt>
                                <dd>{user.country}</dd>
                            </div>
                        )}
                    </dl>

                    <p className="text-xs text-gray-400">
                        This link is unique. Do not share it with anyone.
                    </p>
                </Card>

                {/* CONTENT CARD */}
                <Card padding="lg" className="space-y-4">
                    <div>
                        <p className="text-xs text-gray-400 uppercase">Content</p>
                        <h2 className="text-lg font-semibold">Your personalized brief</h2>
                    </div>

                    {user.content ? (
                        <div
                            className="prose text-sm"
                            dangerouslySetInnerHTML={{ __html: user.content }}
                        />
                    ) : (
                        <p className="text-sm text-gray-400">No content shared yet.</p>
                    )}
                </Card>
            </div>

            {/* MAP */}
            <Card padding="lg" className="space-y-4">
                <div className="flex flex-col md:flex-row md:justify-between">
                    <div>
                        <p className="text-xs uppercase text-gray-400">Live location</p>
                        <h2 className="text-base font-semibold">
                            {tracking?.city || 'Current Position'}
                        </h2>
                        <p className="text-xs text-gray-400">
                            {tracking?.country || 'Awaiting live update...'}
                        </p>
                    </div>

                    <div className="rounded-full px-4 py-1 text-xs bg-gray-100 text-gray-500">
                        {tracking?.clickedAt
                            ? `Updated ${new Date(tracking.clickedAt).toLocaleString()}`
                            : 'Loading...'}
                    </div>
                </div>

                <div className="h-[360px] rounded-xl overflow-hidden border">
                    <MapContainer center={mapCenter} zoom={zoomLevel} className="h-full w-full">
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution="&copy; OpenStreetMap contributors"
                        />
                        <Marker position={mapCenter}>
                            <Popup>
                                <strong>{user.name}</strong>
                                <br />
                                {tracking?.city}
                                <br />
                                {tracking?.country}
                            </Popup>
                        </Marker>
                    </MapContainer>
                </div>

                {/* FOOTER DETAILS */}
                <dl className="grid gap-3 text-xs md:grid-cols-3">
                    <div className="border p-3 rounded-lg">
                        <dt className="text-gray-400">IP Address</dt>
                        <dd className="font-semibold">{tracking?.ipAddress || 'Unknown'}</dd>
                    </div>
                    <div className="border p-3 rounded-lg">
                        <dt className="text-gray-400">City</dt>
                        <dd className="font-semibold">{tracking?.city || 'N/A'}</dd>
                    </div>
                    <div className="border p-3 rounded-lg">
                        <dt className="text-gray-400">Region</dt>
                        <dd className="font-semibold">{tracking?.region || 'N/A'}</dd>
                    </div>
                </dl>
            </Card>
        </div>
        </div>
    );
}
