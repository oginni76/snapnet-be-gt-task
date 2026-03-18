export type Status = 'pending' | 'in-progress' | 'completed';

export interface Task {
  id: number;
  title: string;
  priority: string;
  status: Status;
  assignedTo: number;
  assignedBy: number;
  createdAt: string;
}