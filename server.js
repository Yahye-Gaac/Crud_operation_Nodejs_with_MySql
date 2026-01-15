const express = require('express');
require('dotenv').config();

const itemRoutes = require('./routes/itemRoutes');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/items', itemRoutes);

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
