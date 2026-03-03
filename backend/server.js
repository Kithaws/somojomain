import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// load .env variables
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

// basic route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from backend!' });
});

// example resource route
import userRouter from './routes/users.js';
app.use('/api/users', userRouter);

// example mongoose connection
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/somojo';
mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
