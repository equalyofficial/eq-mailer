import 'dotenv/config';
import express, { Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import authenticate from './middlewares/auth';
import emailRoutes from './routes/email';
import { verifyTransporter } from './services/mailer';
import { HealthResponse, ApiErrorResponse } from './types';
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many requests — please try again later',
  },
});
app.use(limiter);
app.get('/health', (_req: Request, res: Response<HealthResponse>) => {
  res.status(200).json({
    status: 'ok',
    service: 'equaly-mailer',
    timestamp: new Date().toISOString(),
  });
});
app.use(authenticate, emailRoutes);
app.use((_req: Request, res: Response<ApiErrorResponse>) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});
// Only run the server explicitly if we are NOT in a Vercel serverless environment
if (process.env.VERCEL !== '1') {
  const start = async (): Promise<void> => {
    await verifyTransporter();
    app.listen(PORT, () => {
      console.log(`🚀  Equally Mailer running on port ${PORT}`);
    });
  };
  start();
}

// Export the app for Vercel serverless function
export default app;
