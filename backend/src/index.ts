import express from 'express';
import cors from 'cors';
import gameRoutes from './routes/gameRoutes';

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: 'http://localhost:3000' // Allow requests from the Next.js frontend
}));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.use('/api/games', gameRoutes);

// Start server
app.listen(port, () => {
  console.log(`Backend server is running at http://localhost:${port}`);
});
