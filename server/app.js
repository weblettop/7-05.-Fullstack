import express from 'express';
import phoneRoutes from './routes/phoneRoutes.js';
import preorderRoutes from './routes/preorderRoutes.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());
app.use('/api/phones', phoneRoutes);
app.use('/api/preorders', preorderRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);

export default app;
