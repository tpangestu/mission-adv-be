const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());


// Parse JSON and URL-encoded bodies
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve static files from uploads directory
app.use('/uploads', express.static('uploads'));

// Handle text/plain as JSON for Postman compatibility
app.use((req, res, next) => {
  if (req.is('text/plain') && req.body) {
    try {
      req.body = JSON.parse(req.body);
    } catch (e) {
      // If parsing fails, keep original body
    }
  }
  next();
});

// Routes
try {
  const moviesRoutes = require('./routes/moviesRoutes');
  const usersRoutes = require('./routes/usersRoutes');

  app.use('/api/movies', moviesRoutes);
  app.use('/api/users', usersRoutes);
} catch (error) {
  console.error('Error loading routes:', error);
}

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Chill API',
    endpoints: {
      users: {
        register: '/api/users/register',
        login: '/api/users/login',
        uploadAvatar: '/api/users/upload-avatar',
        verifyEmail: '/api/users/verify-email?token=TOKEN',
        getAll: '/api/users',
        getById: '/api/users/:id'
      },
      movies: {
        getAll: '/api/movies',
        getById: '/api/movies/:id',
        create: '/api/movies',
        update: '/api/movies/:id (supports text and images)',
        delete: '/api/movies/:id'
      }
    },
    features: [
      'Authentication (Register & Login)',
      'Email Verification',
      'Avatar Upload for Users',
      'Image Upload for Movies (Portrait & Landscape)',
      'Query Parameters (Filter, Sort, Search)'
    ]
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});