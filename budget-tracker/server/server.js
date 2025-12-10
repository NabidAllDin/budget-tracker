const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const transactions = require('./routes/transactions');

// 1. Load config
dotenv.config({ path: './.env' });

// 2. Initialize App
const app = express();

// 3. Middleware (Allows us to parse JSON)
app.use(express.json());
app.use(cors());

// 4. Database Connection
// We use the MONGO_URI from your .env file
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected...'))
  .catch(err => console.log(err));

// 5. Basic Route (To test if server works)
app.get('/', (req, res) => {
  res.send('API is running...');
});

// 6. Start Server
const PORT = process.env.PORT || 5000;
app.use('/api/v1/transactions', transactions);
app.listen(PORT, console.log(`Server running on port ${PORT}`));