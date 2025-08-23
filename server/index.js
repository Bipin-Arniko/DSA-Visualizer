const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 9000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ message: 'Sorting Visualizer API is running!' });
});

// Generate random array for visualization
app.get('/api/generate-array', (req, res) => {
  const { size = 20, min = 5, max = 100 } = req.query;
  const array = [];
  
  for (let i = 0; i < parseInt(size); i++) {
    array.push(Math.floor(Math.random() * (parseInt(max) - parseInt(min) + 1)) + parseInt(min));
  }
  
  res.json({ array });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
