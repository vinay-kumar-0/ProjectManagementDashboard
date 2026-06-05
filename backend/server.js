import userRoutes from './routes/userRoutes.js';
import 'dotenv/config'; // 1. This MUST be the very first line!
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js'; 
import taskRoutes from './routes/taskRoutes.js';
// Connect to Database
connectDB();

const app = express();

// Middleware
// app.use(cors());
app.use(express.json());
app.use(cors({
  origin: [
    'http://localhost:5173', 
    'https://project-management-dashboard-rho-seven.vercel.app' // Your live Vercel URL
  ],
  credentials: true
}));

// Main Auth Route Registration
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);

// Basic test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});