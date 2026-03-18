import { Router } from 'express';
import {
  createTask,
  getTasks,
  updateTask,
  updateStatus,
  unassignTask,
  deleteTask
} from '../controllers/task.controller';

const router = Router();

router.post('/', createTask);
router.get('/', getTasks);
router.patch('/:id', updateTask);
router.patch('/:id/status', updateStatus);
router.patch('/:id/unassign', unassignTask);
router.delete('/:id', deleteTask);

export default router;