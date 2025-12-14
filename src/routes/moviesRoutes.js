const express = require('express');
const router = express.Router();
const MoviesController = require('../controllers/moviesController');
const AuthMiddleware = require('../middleware/authMiddleware');
const db = require('../config/database');

// GET /movies - List semua movies (dengan query params)
router.get('/', MoviesController.getAllMovies);

// GET /movies/:id - Tampilkan berdasarkan id
router.get('/:id', AuthMiddleware.verifyToken, MoviesController.getMovieById);

// POST /movies - Tambah data dengan optional image upload
router.post('/', AuthMiddleware.verifyToken, require('multer')({
  storage: require('multer').diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      let prefix = 'movie';
      if (file.fieldname === 'portrait' || file.fieldname === 'image') {
        prefix = 'portrait';
      } else if (file.fieldname === 'landscape' || file.fieldname === 'imageLandscape') {
        prefix = 'landscape';
      }
      cb(null, prefix + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
    }
  }),
  fileFilter: function (req, file, cb) {
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  },
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max per file
    files: 10 // Max 10 files
  }
}).any(), async (req, res) => {
  try {
    const { title, type, genre, rating, isPremium } = req.body;

    if (!title || !type) {
      return res.status(400).json({ error: 'Title and type are required' });
    }

    // Debug: Log request data and files
    console.log('Request body:', req.body);
    console.log('Uploaded files:', req.files);

    // Process uploaded files
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        if (file.fieldname === 'portrait' || file.fieldname === 'image') {
          req.body.image = `/uploads/${file.filename}`;
          console.log('Setting image:', req.body.image);
        } else if (file.fieldname === 'landscape' || file.fieldname === 'imageLandscape') {
          req.body.imageLandscape = `/uploads/${file.filename}`;
          console.log('Setting imageLandscape:', req.body.imageLandscape);
        }
      });
    }

    // Create movie with optional images
    const MoviesService = require('../services/moviesService');
    const movieId = await MoviesService.add(req.body);
    const newMovie = await MoviesService.selectById(movieId);

    res.status(201).json({
      message: 'Movie created successfully',
      data: newMovie
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /movies/:id - Edit movie dengan text dan/atau gambar
router.put('/:id', AuthMiddleware.verifyToken, require('multer')({
  storage: require('multer').diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      let prefix = 'movie';
      if (file.fieldname === 'portrait' || file.fieldname === 'image') {
        prefix = 'portrait';
      } else if (file.fieldname === 'landscape' || file.fieldname === 'imageLandscape') {
        prefix = 'landscape';
      }
      cb(null, prefix + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
    }
  }),
  fileFilter: function (req, file, cb) {
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  },
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max per file
    files: 10 // Max 10 files
  }
}).any(), async (req, res) => {
  try {
    const movieId = req.params.id;

    // Check if movie exists first
    const MoviesService = require('../services/moviesService');
    const existingMovie = await MoviesService.selectById(movieId);
    if (!existingMovie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    // Process uploaded files if any
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        if (file.fieldname === 'portrait' || file.fieldname === 'image') {
          req.body.image = `/uploads/${file.filename}`;
        } else if (file.fieldname === 'landscape' || file.fieldname === 'imageLandscape') {
          req.body.imageLandscape = `/uploads/${file.filename}`;
        }
      });
    }

    // Update movie with text data and optional images
    const affectedRows = await MoviesService.update(movieId, req.body);

    if (affectedRows === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    const updatedMovie = await MoviesService.selectById(movieId);

    res.json({
      message: 'Movie updated successfully',
      data: updatedMovie
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH /movies/:id - Edit movie dengan text dan/atau gambar (alternative)
router.patch('/:id', AuthMiddleware.verifyToken, require('multer')({
  storage: require('multer').diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      let prefix = 'movie';
      if (file.fieldname === 'portrait' || file.fieldname === 'image') {
        prefix = 'portrait';
      } else if (file.fieldname === 'landscape' || file.fieldname === 'imageLandscape') {
        prefix = 'landscape';
      }
      cb(null, prefix + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
    }
  }),
  fileFilter: function (req, file, cb) {
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  },
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max per file
    files: 10 // Max 10 files
  }
}).any(), async (req, res) => {
  try {
    const movieId = req.params.id;

    // Check if movie exists first
    const MoviesService = require('../services/moviesService');
    const existingMovie = await MoviesService.selectById(movieId);
    if (!existingMovie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    // Process uploaded files if any
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        if (file.fieldname === 'portrait' || file.fieldname === 'image') {
          req.body.image = `/uploads/${file.filename}`;
        } else if (file.fieldname === 'landscape' || file.fieldname === 'imageLandscape') {
          req.body.imageLandscape = `/uploads/${file.filename}`;
        }
      });
    }

    // Update movie with text data and optional images
    const affectedRows = await MoviesService.update(movieId, req.body);

    if (affectedRows === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    const updatedMovie = await MoviesService.selectById(movieId);

    res.json({
      message: 'Movie updated successfully',
      data: updatedMovie
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /movies/:id - Hapus berdasarkan id
router.delete('/:id', AuthMiddleware.verifyToken, MoviesController.deleteMovie);

module.exports = router;
