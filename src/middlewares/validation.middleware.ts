import { Request, Response, NextFunction } from 'express';

class ValidationMiddleware {
  public validateItemCreate = (req: Request, res: Response, next: NextFunction) => {
    const { name, description, quantity, price, category } = req.body;

    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ status: 'error', message: 'name is required and must be a non-empty string' });
    }

    if (!description || typeof description !== 'string' || description.trim() === '') {
      return res.status(400).json({ status: 'error', message: 'description is required and must be a non-empty string' });
    }

    if (quantity === undefined || typeof quantity !== 'number') {
      return res.status(400).json({ status: 'error', message: 'quantity is required and must be a number' });
    }

    if (quantity < 0) {
      return res.status(400).json({ status: 'error', message: 'quantity must be non-negative' });
    }

    if (price === undefined || typeof price !== 'number') {
      return res.status(400).json({ status: 'error', message: 'price is required and must be a number' });
    }

    if (price < 0) {
      return res.status(400).json({ status: 'error', message: 'price must be non-negative' });
    }

    if (!category || typeof category !== 'string' || category.trim() === '') {
      return res.status(400).json({ status: 'error', message: 'category is required and must be a non-empty string' });
    }

    next();
  };

  public validateItemUpdate = (req: Request, res: Response, next: NextFunction) => {
    const { name, description, quantity, price, category } = req.body;

    if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
      return res.status(400).json({ status: 'error', message: 'name must be a non-empty string' });
    }

    if (description !== undefined && (typeof description !== 'string' || description.trim() === '')) {
      return res.status(400).json({ status: 'error', message: 'description must be a non-empty string' });
    }

    if (quantity !== undefined) {
      if (typeof quantity !== 'number') {
        return res.status(400).json({ status: 'error', message: 'quantity must be a number' });
      }
      if (quantity < 0) {
        return res.status(400).json({ status: 'error', message: 'quantity must be non-negative' });
      }
    }

    if (price !== undefined) {
      if (typeof price !== 'number') {
        return res.status(400).json({ status: 'error', message: 'price must be a number' });
      }
      if (price < 0) {
        return res.status(400).json({ status: 'error', message: 'price must be non-negative' });
      }
    }

    if (category !== undefined && (typeof category !== 'string' || category.trim() === '')) {
      return res.status(400).json({ status: 'error', message: 'category must be a non-empty string' });
    }

    next();
  };

  public validateIdParam = (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    if (!id || id.length !== 24) {
      return res.status(400).json({ status: 'error', message: 'Invalid item ID format' });
    }

    next();
  };

  public validateRegister = (req: Request, res: Response, next: NextFunction) => {
    const { name, email, password } = req.body;

    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ status: 'error', message: 'name is required and must be a non-empty string' });
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ status: 'error', message: 'valid email is required' });
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ status: 'error', message: 'password must be at least 6 characters' });
    }

    next();
  };

  public validateLogin = (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ status: 'error', message: 'valid email is required' });
    }

    if (!password || typeof password !== 'string') {
      return res.status(400).json({ status: 'error', message: 'password is required' });
    }

    next();
  };
}

export default ValidationMiddleware;
