import { Sequelize } from 'sequelize';
import 'dotenv/config';
import PhoneModel from './phone.js';
import PreorderModel from './preorder.js';

const env = process.env.NODE_ENV || 'development';

const configs = {
  development: {
    database: 'database_phone705',
    username: 'postgres',
    password: 'admin',
    host: '127.0.0.1',
    dialect: 'postgres',
  },
  test: {
    database: 'database_phone705_test',
    username: 'postgres',
    password: 'admin',
    host: '127.0.0.1',
    dialect: 'postgres',
  },
  production: {
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    dialect: 'postgres',
  },
};

const { database, username, password, ...options } = configs[env];

const sequelize = new Sequelize(database, username, password, options);

const Phone = PhoneModel(sequelize, Sequelize.DataTypes);
const Preorder = PreorderModel(sequelize, Sequelize.DataTypes);

const db = { sequelize, Sequelize, Phone, Preorder };

Object.values(db).forEach(model => {
  if (model?.associate) model.associate(db);
});

export default db;
