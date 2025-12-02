'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import TrackPage from './trackPage';

export default function Page() {
  const params = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(`/api/track/${params.id}`);
      const json = await res.json();
      setData(json);
    }

    if (params?.id) {
      fetchData();
    }
  }, [params?.id]);

  if (!data) return <div>Loading...</div>;

  return <TrackPage data={data} />;
}
