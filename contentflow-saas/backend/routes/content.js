import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import {
  getContent,
  createContent,
  updateContent,
  deleteContent,
  getContentStats,
  publishContent
} from '../controllers/contentController.js';

const router = express.Router();

// Validation rules
const contentValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('content')
    .trim()
    .isLength({ min: 1, max: 5000 })
    .withMessage('Content must be between 1 and 5000 characters'),
  body('platform')
    .isIn(['twitter', 'linkedin', 'facebook', 'instagram', 'youtube', 'tiktok'])
    .withMessage('Invalid platform'),
  body('scheduleDate')
    .isISO8601()
    .withMessage('Invalid schedule date')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('Schedule date must be in the future');
      }
      return true;
    })
];

router.use(protect);

router.route('/')
  .get(getContent)
  .post(contentValidation, createContent);

router.route('/stats')
  .get(getContentStats);

router.route('/:id')
  .put(contentValidation, updateContent)
  .delete(deleteContent);

router.route('/:id/publish')
  .post(publishContent);

export default router;