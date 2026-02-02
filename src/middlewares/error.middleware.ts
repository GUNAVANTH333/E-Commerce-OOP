import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';

class ErrorMiddleware {
  handleError = (error: Error, req: Request, res: Response, next: NextFunction) => {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        status: 'error',
        message: error.message
      });
      return;
    }

    if (error.name === 'ValidationError') {
      res.status(400).json({ status: 'error', message: error.message });
      return;
    }

    if (error.name === 'CastError') {
      res.status(400).json({ status: 'error', message: 'Invalid ID format' });
      return;
    }

    if ((error as any).code === 11000) {
      res.status(400).json({ status: 'error', message: 'Duplicate field value' });
      return;
    }

    console.error('Error:', error);
    res.status(500).json({ status: 'error', message: 'Internal Server Error' });
  };
}

export default ErrorMiddleware;
