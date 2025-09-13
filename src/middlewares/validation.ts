import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { logger } from '../config/logger';
import i18next from '../config/i18n';

export const validate = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      logger.warn('Validation error', {
        path: req.path,
        method: req.method,
        errors: error.details,
        body: req.body,
      });

      return res.status(400).json({
        status: 400,
        data: [],
        errors: error.details.map(detail => detail.message),
      });
    }
    
    next();
  };
};

export const validateQuery = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.query);
    
    if (error) {
      logger.warn('Query validation error', {
        path: req.path,
        method: req.method,
        errors: error.details,
        query: req.query,
      });

      return res.status(400).json({
        status: 400,
        data: [],
        errors: error.details.map(detail => detail.message),
      });
    }
    
    next();
  };
};

export const validateParams = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.params);
    
    if (error) {
      logger.warn('Params validation error', {
        path: req.path,
        method: req.method,
        errors: error.details,
        params: req.params,
      });

      return res.status(400).json({
        status: 400,
        data: [],
        errors: error.details.map(detail => detail.message),
      });
    }
    
    next();
  };
};
