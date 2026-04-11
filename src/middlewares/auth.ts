import { Request, Response, NextFunction } from 'express';
import { ApiErrorResponse } from '../types';
const authenticate = (req: Request, res: Response<ApiErrorResponse>, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    res.status(401).json({
      success: false,
      error: 'Missing Authorization header',
    });
    return;
  }
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    res.status(401).json({
      success: false,
      error: 'Invalid Authorization format. Expected: Bearer <token>',
    });
    return;
  }
  const token = parts[1];
  if (!process.env.API_KEY || token !== process.env.API_KEY) {
    res.status(401).json({
      success: false,
      error: 'Invalid API key',
    });
    return;
  }
  next();
};

export default authenticate;
