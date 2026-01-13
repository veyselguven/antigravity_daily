import api from './api.js';

export const entryService = {
  getAllEntries: async () => {
    const response = await api.get('/entries');
    return response.data;
  },

  getEntry: async (id) => {
    const response = await api.get(`/entries/${id}`);
    return response.data;
  },

  createEntry: async (title, content) => {
    const response = await api.post('/entries', {
      title,
      content,
    });
    return response.data;
  },

  updateEntry: async (id, title, content) => {
    const response = await api.put(`/entries/${id}`, {
      title,
      content,
    });
    return response.data;
  },

  deleteEntry: async (id) => {
    const response = await api.delete(`/entries/${id}`);
    return response.data;
  },
};
