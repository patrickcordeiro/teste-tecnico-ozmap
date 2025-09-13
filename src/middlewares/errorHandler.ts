import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';
import i18next from '../config/i18n';
import { ValidationError } from 'joi';

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) => {
  const error = { ...err };
  error.message = err.message;

  logger.error('Error occurred', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    body: req.body,
    query: req.query,
    params: req.params,
  });

  if (err instanceof ValidationError) {
    const message = err.details.map(detail => detail.message).join(', ');
    return res.status(400).json({
      status: 400,
      data: [],
      errors: [i18next.t('errors.validationError') + ': ' + message],
    });
  }

  if (err.name === 'ValidationError') {
    const message = Object.values((err as any).errors)
      .map((val: any) => val.message)
      .join(', ');
    return res.status(400).json({
      status: 400,
      data: [],
      errors: [i18next.t('errors.validationError') + ': ' + message],
    });
  }

  if (err.name === 'CastError') {
    const message = 'Invalid ID format';
    return res.status(400).json({
      status: 400,
      data: [],
      errors: [message],
    });
  }

  if ((err as any).code === 11000) {
    const message = 'Duplicate field value entered';
    return res.status(400).json({
      status: 400,
      data: [],
      errors: [message],
    });
  }

  if (err.name === 'MongoNetworkError' || err.name === 'MongoTimeoutError') {
    return res.status(503).json({
      status: 503,
      data: [],
      errors: [i18next.t('errors.internalError')],
    });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || i18next.t('errors.internalError');

  res.status(statusCode).json({
    status: statusCode,
    data: [],
    errors: [message],
  });
};

export const notFound = (req: Request, res: Response, next: NextFunction) => {
  const error = new Error(`Route ${req.originalUrl} not found`) as AppError;
  error.statusCode = 404;
  next(error);
};
