import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './configs/db.js';
import taskRoutes from './routes/taskRoutes.js'

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.get('/', (req, res) => {
    res.send("API is working")
});
app.use('/tasks', taskRoutes);

const PORT = 3000;

app.listen(PORT, ()=>{
    console.log(`server is running at http://localhost:${PORT}`)
});
