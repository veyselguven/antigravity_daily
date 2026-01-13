import { validationResult } from 'express-validator';
import {
  getAllEntriesByUserId,
  getEntryById,
  createEntry,
  updateEntry,
  deleteEntry,
} from '../models/entryModel.js';

export const getAllEntries = async (req, res) => {
  try {
    const entries = await getAllEntriesByUserId(req.user.id);
    res.json({ entries });
  } catch (error) {
    console.error('Get entries error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

export const getEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await getEntryById(id, req.user.id);

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    res.json({ entry });
  } catch (error) {
    console.error('Get entry error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

export const createNewEntry = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, content } = req.body;
    const entry = await createEntry(req.user.id, title, content);

    res.status(201).json({
      message: 'Entry created successfully',
      entry,
    });
  } catch (error) {
    console.error('Create entry error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

export const updateExistingEntry = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { title, content } = req.body;

    const entry = await updateEntry(id, req.user.id, title, content);

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    res.json({
      message: 'Entry updated successfully',
      entry,
    });
  } catch (error) {
    console.error('Update entry error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

export const deleteExistingEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await deleteEntry(id, req.user.id);

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    res.json({
      message: 'Entry deleted successfully',
    });
  } catch (error) {
    console.error('Delete entry error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};
