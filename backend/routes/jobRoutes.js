import express from 'express';
import { getJobs, getJobById, createJob, deleteJob } from '../controllers/jobController.js';
import { protect, employer } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getJobs)
  .post(protect, employer, createJob);

router.route('/:id')
  .get(getJobById)
  .delete(protect, employer, deleteJob);

export default router;
