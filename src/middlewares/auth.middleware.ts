import { Request, Response, NextFunction } from 'express';
import AuthService from '../services/auth.service';
import { UnauthorizedError } from '../utils/errors';

class AuthMiddleware {
  private authService = new AuthService();

  authenticate = (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new UnauthorizedError('No token provided');
      }

      const token = authHeader.split(' ')[1];
      const decoded = this.authService.verifyToken(token);

      (req as any).userId = decoded.userId;
      next();
    } catch (error) {
      next(error);
    }
  };
}

export default AuthMiddleware;
