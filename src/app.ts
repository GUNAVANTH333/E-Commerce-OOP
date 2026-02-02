import express, { Application, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Routes } from './utils/interfaces';
import AuthRoutes from './routes/auth.routes';
import ItemRoutes from './routes/item.routes';
import ErrorMiddleware from './middlewares/error.middleware';

class App {
  public app: Application;
  private mongoUri: string;

  constructor(routes: Routes[]) {
    this.app = express();
    this.mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/inventory_db';

    this.initializeMiddlewares();
    this.initializeRoutes(routes);
    this.initializeErrorHandling();
  }

  private initializeMiddlewares() {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  private initializeRoutes(routes: Routes[]) {
    this.app.get('/health', (req: Request, res: Response) => {
      res.json({ status: 'OK' });
    });

    routes.forEach(route => {
      this.app.use('/api', route.router);
    });

    this.app.use((req: Request, res: Response) => {
      res.status(404).json({ status: 'error', message: 'Route not found' });
    });
  }

  private initializeErrorHandling() {
    const errorMiddleware = new ErrorMiddleware();
    this.app.use(errorMiddleware.handleError);
  }

  async connectDatabase() {
    try {
      await mongoose.connect(this.mongoUri);
      console.log('Connected to MongoDB');
    } catch (error) {
      console.error('MongoDB connection error:', error);
      process.exit(1);
    }
  }
}

export default App;
