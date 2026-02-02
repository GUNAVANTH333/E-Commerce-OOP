import App from './app';
import AuthRoutes from './routes/auth.routes';
import ItemRoutes from './routes/item.routes';

const PORT = process.env.PORT || 3000;

const app = new App([new AuthRoutes(), new ItemRoutes()]);

app.connectDatabase().then(() => {
  app.app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
