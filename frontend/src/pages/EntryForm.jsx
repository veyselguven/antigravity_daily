import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useEntryStore } from '../store/entryStore.js';

export const EntryForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  const { 
    currentEntry, 
    fetchEntry, 
    createEntry, 
    updateEntry, 
    isLoading,
    error,
    clearError 
  } = useEntryStore();
  
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();

  useEffect(() => {
    if (isEdit) {
      fetchEntry(id);
    }
    return () => clearError();
  }, [id, isEdit, fetchEntry, clearError]);

  useEffect(() => {
    if (isEdit && currentEntry) {
      setValue('title', currentEntry.title);
      setValue('content', currentEntry.content);
    }
  }, [currentEntry, isEdit, setValue]);

  const onSubmit = async (data) => {
    let result;
    if (isEdit) {
      result = await updateEntry(id, data.title, data.content);
    } else {
      result = await createEntry(data.title, data.content);
    }

    if (result.success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {isEdit ? 'Günlüğü Düzenle' : 'Yeni Günlük'}
          </h1>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Başlık
              </label>
              <input
                id="title"
                type="text"
                {...register('title', {
                  required: 'Başlık gereklidir',
                  maxLength: {
                    value: 200,
                    message: 'Başlık en fazla 200 karakter olabilir',
                  },
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Günlük başlığı..."
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                İçerik
              </label>
              <textarea
                id="content"
                rows={15}
                {...register('content', {
                  required: 'İçerik gereklidir',
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                placeholder="Günlük içeriğinizi buraya yazın..."
              />
              {errors.content && (
                <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
              )}
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading 
                  ? (isEdit ? 'Güncelleniyor...' : 'Kaydediliyor...') 
                  : (isEdit ? 'Güncelle' : 'Kaydet')
                }
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              >
                İptal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
