import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useEntryStore } from '../store/entryStore.js';
import { useAuthStore } from '../store/authStore.js';
import { format } from 'date-fns';

export const Home = () => {
  const { entries, isLoading, fetchEntries } = useEntryStore();
  const { user, logout } = useAuthStore();

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'dd MMMM yyyy, HH:mm');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-indigo-600">Günlük Uygulaması</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">Hoş geldin, {user?.username}</span>
              <Link
                to="/entries/new"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Yeni Günlük
              </Link>
              <button
                onClick={logout}
                className="text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Çıkış Yap
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="text-lg text-gray-600">Yükleniyor...</div>
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <p className="text-gray-600 text-lg mb-4">Henüz günlük yazmadınız.</p>
            <Link
              to="/entries/new"
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              İlk Günlüğünüzü Yazın
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {entries.map((entry) => (
              <Link
                key={entry.id}
                to={`/entries/${entry.id}`}
                className="block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {entry.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {entry.content}
                </p>
                <p className="text-sm text-gray-400">
                  {formatDate(entry.created_at)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
