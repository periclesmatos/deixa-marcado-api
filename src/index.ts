import express from 'express';
import userRoutes from './modules/user/user.routes.js';
import { HttpError } from './shared/errors/http-error.js';

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

// routes 
app.use('/api/users', userRoutes);

//404 handler
app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Global error handler
app.use((error: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({ message: error.message, details: error.details || null });
  }

  if (error?.code === 'P2002') {
    return res.status(409).json({ message: 'Conflict Error: Duplicate entry', details: error.meta || null });
  }

  console.error('Unexpected Error:', error);
  res.status(500).json({ message: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});