'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { usePrivy } from '@privy-io/react-auth';
import { useAuthStore } from '@/lib/store/authStore';

export default function HomePage() {
  const router = useRouter();
  const { authenticated, user: privyUser, ready } = usePrivy();
  const { isAuthenticated, setUser, setAuthenticated, setLoading } = useAuthStore();

  useEffect(() => {
    // Sync Privy auth state with Zustand store
    if (ready) {
      setLoading(false);
      if (authenticated && privyUser) {
        setUser({
          id: privyUser.id,
          email: privyUser.email?.address,
        });
        setAuthenticated(true);
      } else {
        setUser(null);
        setAuthenticated(false);
      }
    }
  }, [ready, authenticated, privyUser, setUser, setAuthenticated, setLoading]);

  useEffect(() => {
    if (ready) {
      if (isAuthenticated) {
        router.replace('/shelf');
      } else {
        router.replace('/login');
      }
    }
  }, [isAuthenticated, ready, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
    </div>
  );
}
