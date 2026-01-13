import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEntryStore } from '../store/entryStore.js';
import { useAuthStore } from '../store/authStore.js';
import { format } from 'date-fns';

export const EntryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentEntry, fetchEntry, deleteEntry, isLoading, clearCurrentEntry } = useEntryStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchEntry(id);
    return () => clearCurrentEntry();
  }, [id, fetchEntry, clearCurrentEntry]);

  const handleDelete = async () => {
    if (window.confirm('Bu günlüğü silmek istediğinize emin misiniz?')) {
      const result = await deleteEntry(id);
      if (result.success) {
        navigate('/');
      }
    }
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'dd MMMM yyyy, HH:mm');
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-lg text-gray-600">Yükleniyor...</div>
      </div>
    );
  }

  if (!currentEntry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-4">Günlük bulunamadı</p>
          <Link to="/" className="text-indigo-600 hover:text-indigo-800">
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-indigo-600">Günlük Uygulaması</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">{user?.username}</span>
              <Link
                to="/"
                className="text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Ana Sayfa
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl font-bold text-gray-800">{currentEntry.title}</h1>
            <div className="flex gap-2">
              <Link
                to={`/entries/${id}/edit`}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Düzenle
              </Link>
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Sil
              </button>
            </div>
          </div>

          <p className="text-sm text-gray-400 mb-6">
            {formatDate(currentEntry.created_at)}
            {currentEntry.updated_at && currentEntry.updated_at !== currentEntry.created_at && (
              <span className="ml-2">(Düzenlendi: {formatDate(currentEntry.updated_at)})</span>
            )}
          </p>

          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {currentEntry.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
