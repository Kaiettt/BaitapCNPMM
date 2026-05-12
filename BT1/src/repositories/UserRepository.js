import SequelizeUserRepository from './SequelizeUserRepository';
import MongoUserRepository from './MongoUserRepository';
import dotenv from 'dotenv';
dotenv.config();

const dbType = process.env.DB_TYPE || 'sequelize';

let UserRepository;

if (dbType === 'mongodb') {
    UserRepository = new MongoUserRepository();
} else {
    UserRepository = new SequelizeUserRepository();
}

export default UserRepository;
