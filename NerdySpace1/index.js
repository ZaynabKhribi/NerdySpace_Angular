require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/database/db.config');

// Import routes
const authorRoutes = require('./src/api/routes/authorRoutes');
const bookRoutes = require('./src/api/routes/bookRoutes');
const loanRoutes = require('./src/api/routes/loanRoutes');
const memberRoutes = require('./src/api/routes/memberRoutes');
const categoryRoutes = require('./src/api/routes/categoryRoutes');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/categories', categoryRoutes);

// Base route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Library Management API' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
