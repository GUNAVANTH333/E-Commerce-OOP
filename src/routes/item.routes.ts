import { Router } from 'express';
import { Routes } from '../utils/interfaces';
import ItemController from '../controllers/item.controller';
import ValidationMiddleware from '../middlewares/validation.middleware';
import AuthMiddleware from '../middlewares/auth.middleware';

class ItemRoutes implements Routes {
  path = '/items';
  router = Router();
  private itemController = new ItemController();
  private validationMiddleware = new ValidationMiddleware();
  private authMiddleware = new AuthMiddleware();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}`, this.itemController.getItems);
    this.router.get(`${this.path}/low-stock`, this.itemController.getLowStock);
    this.router.get(`${this.path}/:id`, this.validationMiddleware.validateIdParam, this.itemController.getItemById);
    this.router.post(`${this.path}`, this.authMiddleware.authenticate, this.validationMiddleware.validateItemCreate, this.itemController.createItem);
    this.router.put(`${this.path}/:id`, this.authMiddleware.authenticate, this.validationMiddleware.validateIdParam, this.validationMiddleware.validateItemUpdate, this.itemController.updateItem);
    this.router.delete(`${this.path}/:id`, this.authMiddleware.authenticate, this.validationMiddleware.validateIdParam, this.itemController.deleteItem);
  }
}

export default ItemRoutes;
