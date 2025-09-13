import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import regionRoutes from './routes/regions.route';
import { errorHandler, notFound } from './middlewares/errorHandler';
import { requestLogger } from './middlewares/requestLogger';
import { setupSwagger } from './config/swagger';

const app = express();

dotenv.config();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    status: 429,
    data: [],
    errors: ['Too many requests from this IP, please try again later.'],
  },
});
app.use(limiter);

app.use(requestLogger);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use('/regions', regionRoutes);

setupSwagger(app);

app.get('/health', (req, res) => {
  res.json({
    status: 200,
    data: { status: 'OK', timestamp: new Date().toISOString() },
    errors: [],
  });
});

app.get('/', (req, res) => {
  res.json({
    status: 200,
    data: {
      message: 'OZmap Regions API',
      version: '1.0.0',
      documentation: '/api-docs',
      health: '/health',
    },
    errors: [],
  });
});

app.use(notFound);

app.use(errorHandler);

export default app;
