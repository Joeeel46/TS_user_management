import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from '../backend/src/config/db';
import authRoutes from '../backend/src/routes/authRoutes';
import userRoutes from '../backend/src/routes/userRoutes';
import adminRoutes from '../backend/src/routes/adminRoutes';
import path from 'path';



dotenv.config();

const app = express()
const PORT = process.env.PORT || 5000;

connectDB()

//mid
app.use(cors());
app.use(express.json());
app.use('/api/auth',authRoutes)
app.use('/api/users',userRoutes)
app.use('/api/admin',adminRoutes)
app.use('/uploads',express.static(path.join(__dirname,'../../uploads')))

//test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

//start
app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}...`)
});