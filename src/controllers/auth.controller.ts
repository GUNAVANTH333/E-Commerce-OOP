import { Request, Response, NextFunction } from 'express';
import AuthService from '../services/auth.service';

class AuthController {
  private authService = new AuthService();

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password } = req.body;
      const { user, token } = await this.authService.register(name, email, password);
      res.status(201).json({
        message: 'User registered successfully',
        user: { id: user._id, name: user.name, email: user.email },
        token
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;
      const { user, token } = await this.authService.login(email, password);
      res.status(200).json({
        message: 'Login successful',
        user: { id: user._id, name: user.name, email: user.email },
        token
      });
    } catch (error) {
      next(error);
    }
  };

  getProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).userId;
      const user = await this.authService.getUserById(userId);
      res.status(200).json({ user });
    } catch (error) {
      next(error);
    }
  };
}

export default AuthController;
