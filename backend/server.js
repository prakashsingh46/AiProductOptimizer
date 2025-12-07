const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const productRoutes = require('./routes/productRoutes');
const optimizeRoutes = require('./routes/optimizeRoutes');

// Routes
app.use('/api', productRoutes);
app.use('/api', optimizeRoutes);
app.get('/', (req, res) => {
  res.json({ message: 'Amazon Product Optimizer API' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});