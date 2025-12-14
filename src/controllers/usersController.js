const UsersService = require('../services/usersService');

class UsersController {
  // GET /users - List semua users
  static async getAllUsers(req, res) {
    try {
      const users = await UsersService.select();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /users/:id - Tampilkan berdasarkan id
  static async getUserById(req, res) {
    try {
      const user = await UsersService.selectById(req.params.id);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // POST /users - Tambah data (register)
  static async createUser(req, res) {
    try {
      const { username, email, password } = req.body;

      // Validasi field wajib
      if (!username || !email || !password) {
        return res.status(400).json({ error: 'Username, email, and password are required' });
      }

      // Cek email sudah ada
      const emailExists = await UsersService.checkEmailExists(email);
      if (emailExists) {
        return res.status(409).json({ error: 'Email already exists' });
      }

      const userId = await UsersService.add(req.body);
      const newUser = await UsersService.selectById(userId);

      res.status(201).json({
        message: 'User created successfully',
        data: newUser
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // PUT/PATCH /users/:id - Edit berdasarkan id
  static async updateUser(req, res) {
    try {
      const affectedRows = await UsersService.update(req.params.id, req.body);

      if (affectedRows === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      const updatedUser = await UsersService.selectById(req.params.id);

      res.json({
        message: 'User updated successfully',
        data: updatedUser
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // DELETE /users/:id - Hapus berdasarkan id
  static async deleteUser(req, res) {
    try {
      const affectedRows = await UsersService.delete(req.params.id);

      if (affectedRows === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // POST /users/login - Login (tambahan untuk autentikasi)
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      const user = await UsersService.checkLogin(email, password);

      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      // Check if email is verified (handle both numeric and string)
      const isVerified = user.is_verified === 1 || user.is_verified === '1' || user.is_verified === true || user.is_verified === 'true';
      if (!isVerified) {
        return res.status(401).json({ error: 'Please verify your email first' });
      }

      // Generate JWT token
      const token = UsersService.generateToken(user);

      res.json({
        message: 'Login successful',
        data: {
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            avatar: user.avatar,
            is_verified: user.is_verified
          },
          token
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /users/verify-email - Verify email with token
  static async verifyEmail(req, res) {
    try {
      const { token } = req.query;

      if (!token) {
        return res.status(400).json({ error: 'Verification token is required' });
      }

      const result = await UsersService.verifyEmail(token);

      if (result.success) {
        res.json({ message: result.message });
      } else {
        res.status(400).json({ error: result.message });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = UsersController;
