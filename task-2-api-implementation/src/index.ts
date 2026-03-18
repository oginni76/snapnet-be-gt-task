import express from 'express';
import taskRoutes from './routes/task.routes';
import { authMiddleware } from './middleware/auth.middleware';

const app = express();

app.use(express.json());
app.use(authMiddleware);

app.use('/tasks', taskRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});