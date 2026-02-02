import { Router } from 'express';
import { Routes } from '../utils/interfaces';
import AuthController from '../controllers/auth.controller';
import ValidationMiddleware from '../middlewares/validation.middleware';
import AuthMiddleware from '../middlewares/auth.middleware';

class AuthRoutes implements Routes {
  path = '/auth';
  router = Router();
  private authController = new AuthController();
  private validationMiddleware = new ValidationMiddleware();
  private authMiddleware = new AuthMiddleware();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post(`${this.path}/register`, this.validationMiddleware.validateRegister, this.authController.register);
    this.router.post(`${this.path}/login`, this.validationMiddleware.validateLogin, this.authController.login);
    this.router.get(`${this.path}/profile`, this.authMiddleware.authenticate, this.authController.getProfile);
  }
}

export default AuthRoutes;
