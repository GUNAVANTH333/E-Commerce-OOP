import { Request, Response, NextFunction } from 'express';
import ItemService from '../services/item.service';

class ItemController {
  private itemService = new ItemService();

  getItems = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.itemService.getAll(req.query);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  getItemById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const item = await this.itemService.getById(req.params.id as string);
      res.status(200).json({ item });
    } catch (error) {
      next(error);
    }
  };

  createItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const item = await this.itemService.create(req.body);
      res.status(201).json({ message: 'Item created successfully', item });
    } catch (error) {
      next(error);
    }
  };

  updateItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const item = await this.itemService.update(req.params.id as string, req.body);
      res.status(200).json({ message: 'Item updated successfully', item });
    } catch (error) {
      next(error);
    }
  };

  deleteItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.itemService.delete(req.params.id as string);
      res.status(200).json({ message: 'Item deleted successfully' });
    } catch (error) {
      next(error);
    }
  };

  getLowStock = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const threshold = req.query.threshold ? Number(req.query.threshold) : 10;
      const items = await this.itemService.getLowStock(threshold);
      res.status(200).json({ items, count: items.length });
    } catch (error) {
      next(error);
    }
  };
}

export default ItemController;
