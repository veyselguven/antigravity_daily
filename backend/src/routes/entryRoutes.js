import express from 'express';
import { body } from 'express-validator';
import { authenticateToken } from '../middleware/authMiddleware.js';
import {
  getAllEntries,
  getEntry,
  createNewEntry,
  updateExistingEntry,
  deleteExistingEntry,
} from '../controllers/entryController.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Validation rules
const entryValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('content')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Content is required'),
];

router.get('/', getAllEntries);
router.get('/:id', getEntry);
router.post('/', entryValidation, createNewEntry);
router.put('/:id', entryValidation, updateExistingEntry);
router.delete('/:id', deleteExistingEntry);

export default router;
