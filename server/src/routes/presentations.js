import express from 'express';
import {
  getAllPresentations,
  getPresentation,
  createPresentation,
  updatePresentation,
  deletePresentation,
  duplicatePresentation,
  applyFormatting,
  addCollaborator
} from '../controllers/presentationController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(auth);

// Get all presentations
router.get('/', getAllPresentations);

// Get presentation by ID
router.get('/:id', getPresentation);

// Create new presentation
router.post('/', createPresentation);

// Update presentation
router.put('/:id', updatePresentation);

// Delete presentation
router.delete('/:id', deletePresentation);

// Duplicate presentation
router.post('/:id/duplicate', duplicatePresentation);

// Apply text formatting
router.post('/:id/format', applyFormatting);

// Add collaborator
router.post('/:id/collaborators', addCollaborator);

export default router;