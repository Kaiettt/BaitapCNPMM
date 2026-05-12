import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const connectMongo = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/node_fulltask';
        await mongoose.connect(mongoUri);
        console.log('MongoDB connected successfully.');
    } catch (error) {
        console.error('MongoDB connection failed:', error);
    }
};

export default connectMongo;
