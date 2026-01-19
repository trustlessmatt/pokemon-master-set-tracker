'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { usePrivy } from '@privy-io/react-auth';
import { useAuthStore } from '@/lib/store/authStore';

export default function ShelfPage() {
  const router = useRouter();
  const { logout: privyLogout, authenticated, user: privyUser, ready } = usePrivy();
  const { user, isAuthenticated, setUser, setAuthenticated, setLoading, logout } = useAuthStore();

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
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const handleLogout = async () => {
    await privyLogout();
    logout();
    router.push('/login');
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Pokemon TCG Master Set Tracker
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {user?.email || user?.id}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Shelf Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Your Collection Shelf
          </h2>
          <p className="text-gray-600 mb-8">
            Your binders will appear here. Data seeding (US-002) is needed to populate sets.
          </p>

          {/* Placeholder shelf */}
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12">
              <svg
                className="mx-auto h-16 w-16 text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No sets yet
              </h3>
              <p className="text-gray-500">
                Complete US-002 to seed the database with Pokemon TCG Master Sets
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
