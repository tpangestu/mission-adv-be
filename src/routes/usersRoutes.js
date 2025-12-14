const express = require('express');
const router = express.Router();
const UsersController = require('../controllers/usersController');
const AuthMiddleware = require('../middleware/authMiddleware');

// GET /users - List semua users
router.get('/', UsersController.getAllUsers);

// POST /users/register - Register user with avatar upload
router.post('/register', require('multer')({
  storage: require('multer').diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, 'avatar-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
    }
  }),
  fileFilter: function (req, file, cb) {
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB max
  }
}).single('avatar'), async (req, res) => {
  try {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email, and password are required' });
    }

    // Check if email already exists
    const UsersService = require('../controllers/usersController');
    const checkEmail = await require('../services/usersService').checkEmailExists(email);
    if (checkEmail) {
      return res.status(409).json({ error: 'Email already exists' });
    }

    // Add avatar URL to user data if file was uploaded
    if (req.file) {
      req.body.avatar = `/uploads/${req.file.filename}`;
    }

    // Create user with avatar
    const UsersController = require('../controllers/usersController');
    await UsersController.createUser(req, res);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /users/upload-avatar - Upload user avatar
router.post('/upload-avatar', AuthMiddleware.verifyToken, require('multer')({
  storage: require('multer').diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, 'avatar-' + req.user.id + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
    }
  }),
  fileFilter: function (req, file, cb) {
    // Accept images only
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB max
  }
}).single('avatar'), async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const avatarUrl = `/uploads/${req.file.filename}`;

    const db = require('../config/database');
    // Update user avatar in database
    const [result] = await db.query(
      'UPDATE users SET avatar = ? WHERE id = ?',
      [avatarUrl, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({
      message: 'Avatar uploaded successfully',
      data: {
        avatar: avatarUrl,
        fullUrl: `${req.protocol}://${req.get('host')}${avatarUrl}`
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /users/login - Login (endpoint tambahan untuk autentikasi)
router.post('/login', UsersController.login);

// GET /users/verify-email - Verify email with token (harus sebelum /:id)
router.get('/verify-email', UsersController.verifyEmail);

// GET /users/:id - Tampilkan berdasarkan id
router.get('/:id', UsersController.getUserById);

// PUT /users/:id - Edit berdasarkan id
router.put('/:id', UsersController.updateUser);

// PATCH /users/:id - Edit berdasarkan id (alternative)
router.patch('/:id', UsersController.updateUser);

// DELETE /users/:id - Hapus berdasarkan id
router.delete('/:id', UsersController.deleteUser);

module.exports = router;
