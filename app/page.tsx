'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Redirect to concept-03 as the main landing page
export default function Home() {
  const router = useRouter();
  
  useEffect(() => {
    router.push('/concept-03');
  }, [router]);
  
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-gray-600">Loading...</div>
    </div>
  );
}
