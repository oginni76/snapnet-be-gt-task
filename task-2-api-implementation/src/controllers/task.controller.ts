import { Request, Response } from 'express';
import { tasks } from '../data/tasks';
import { Task, Status } from '../types/task';

let idCounter = 1;

// CREATE TASK
export const createTask = (req: Request, res: Response) => {
  const { title, priority, assignedTo } = req.body;
  const userId = (req as any).userId;

  if (!title || !priority || !assignedTo) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  if (assignedTo === userId) {
  return res.status(400).json({ message: "Cannot assign task to yourself" });
  }

  const newTask: Task = {
    id: idCounter++,
    title,
    priority,
    status: 'pending',
    assignedTo,
    assignedBy: userId,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
};

// GET TASKS
export const getTasks = (req: Request, res: Response) => {
  const { assignedTo, status } = req.query;

  let result = tasks;

  if (assignedTo) {
    result = result.filter(t => t.assignedTo === Number(assignedTo));
  }

  if (status) {
    result = result.filter(t => t.status === status);
  }

  res.json(result);
};

// UPDATE TASK (assigner only)
export const updateTask = (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) return res.status(404).json({ message: 'Not found' });

  if (task.assignedBy !== userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { title, priority } = req.body;

  if (title) task.title = title;
  if (priority) task.priority = priority;

  res.json(task);
};

// UPDATE STATUS (assignee only)
export const updateStatus = (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) return res.status(404).json({ message: 'Not found' });

  if (task.assignedTo !== userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { status } = req.body;

  const valid: Status[] = ['pending', 'in-progress', 'completed'];

  if (!valid.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  task.status = status;
  res.json(task);
};

// UNASSIGN (assigner only)
export const unassignTask = (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) return res.status(404).json({ message: 'Not found' });

  if (task.assignedBy !== userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  task.assignedTo = 0;
  res.json(task);
};

// DELETE (assigner only)
export const deleteTask = (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const index = tasks.findIndex(t => t.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: 'Not found' });
  }

  if (tasks[index].assignedBy !== userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  tasks.splice(index, 1);
  res.json({ message: 'Deleted' });
};