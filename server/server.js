import 'dotenv/config';
import app from './app.js';
import db from './models/index.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await db.sequelize.authenticate();
    console.log('Database connected successfully');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error('Server start error:', error);
  }
}

startServer();
