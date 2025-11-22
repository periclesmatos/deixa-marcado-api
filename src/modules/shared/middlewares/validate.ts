import { ZodType } from 'zod';
import { Request, Response, NextFunction } from 'express';
import { HttpError } from '../errors/http-error.js';

export const validateRequest = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsedData = schema.parse(req.body);
      req.body = parsedData;
      return next();
    } catch (error: any) {
      if (error?.issues) {
        throw new HttpError(400, 'Validation Error', error.issues);
      }
      throw error;
    }
  };
};