const db = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const nodemailer = require('nodemailer');

class UsersService {
  // SELECT * - Ambil semua data
  static async select() {
    const [rows] = await db.query('SELECT id, username, email, password, avatar, verification_token, is_verified, createdAt FROM users ORDER BY createdAt DESC');
    return rows;
  }

  // SELECT BY ID - Ambil data berdasarkan id
  static async selectById(id) {
    const [rows] = await db.query('SELECT id, username, email, password, avatar, verification_token, is_verified, createdAt FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  // INSERT - Tambah data baru (register)
  static async add(userData) {
    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // Generate verification token
    const verificationToken = uuidv4();

    console.log('Generated verification token for', userData.email, ':', verificationToken);

    const query = `
      INSERT INTO users (username, email, password, avatar, verification_token)
      VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
      userData.username,
      userData.email,
      hashedPassword,
      userData.avatar || `https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/${Math.floor(Math.random() * 100)}.jpg`,
      verificationToken
    ];

    const [result] = await db.query(query, values);

    // Verify token was saved
    const [savedUser] = await db.query(
      'SELECT id, verification_token, is_verified FROM users WHERE id = ?',
      [result.insertId]
    );
    console.log('User saved to database:', savedUser[0]);

    // Send verification email
    await this.sendVerificationEmail(userData.email, verificationToken);

    return result.insertId;
  }

  // UPDATE - Update data berdasarkan id
  static async update(id, userData) {
    const fields = [];
    const values = [];

    // Jika ada password, hash terlebih dahulu
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }

    // Hanya update field yang dikirim
    Object.keys(userData).forEach(key => {
      if (key !== 'id' && key !== 'createdAt') {
        fields.push(`${key} = ?`);
        values.push(userData[key]);
      }
    });

    values.push(id);

    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
    const [result] = await db.query(query, values);
    return result.affectedRows;
  }

  // DELETE - Hapus data berdasarkan id
  static async delete(id) {
    const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows;
  }

  // Helper untuk login (cek email dan password)
  static async checkLogin(email, password) {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    if (rows.length === 0) {
      return null;
    }

    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return null;
    }

    // Return user tanpa password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  // Helper untuk cek email sudah ada
  static async checkEmailExists(email) {
    const [rows] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    return rows.length > 0;
  }

  // Generate JWT Token
  static generateToken(user) {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        username: user.username
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );
  }

  // Send verification email
  static async sendVerificationEmail(email, token) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER || 'your-email@gmail.com',
          pass: process.env.EMAIL_PASS || 'your-app-password'
        }
      });

      const verificationUrl = `http://localhost:${process.env.PORT || 3000}/api/users/verify-email?token=${token}`;

      const mailOptions = {
        from: process.env.EMAIL_USER || 'your-email@gmail.com',
        to: email,
        subject: 'Email Verification - Chill App',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; text-align: center;">Verify Your Email</h2>
            <p style="color: #666; font-size: 16px;">Thank you for registering with Chill App! Please click the button below to verify your email address:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}" style="background-color: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Verify Email</a>
            </div>
            <p style="color: #999; font-size: 14px;">Or copy and paste this link into your browser:</p>
            <p style="color: #007bff; font-size: 14px; word-break: break-all;">${verificationUrl}</p>
            <p style="color: #999; font-size: 14px; margin-top: 30px;">This link will expire in 24 hours.</p>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log('Verification email sent to:', email);
    } catch (error) {
      console.error('Error sending verification email:', error);
      throw error;
    }
  }

  // Verify email with token
  static async verifyEmail(token) {
    try {
      console.log('Verifying token:', token);

      const [rows] = await db.query(
        'SELECT id, email, verification_token, is_verified FROM users WHERE verification_token = ?',
        [token]
      );

      console.log('Found users with token:', rows);

      if (rows.length === 0) {
        // Check all users for debugging
        const [allUsers] = await db.query(
          'SELECT id, username, email, verification_token, is_verified FROM users'
        );
        console.log('All users in database:', allUsers);

        // Check all unverified users for debugging
        const [allUnverified] = await db.query(
          'SELECT id, email, verification_token FROM users WHERE is_verified IN (0, FALSE, "0", "false")'
        );
        console.log('All unverified users:', allUnverified);

        // Check if token exists with different case or spaces
        const [tokenSearch] = await db.query(
          'SELECT id, email, verification_token FROM users WHERE verification_token LIKE ?',
          [`%${token}%`]
        );
        console.log('Token search results:', tokenSearch);

        return { success: false, message: 'Invalid or expired verification token' };
      }

      const user = rows[0];
      console.log('User data:', user);
      console.log('is_verified type:', typeof user.is_verified, 'value:', user.is_verified);

      // Check if already verified (handle both numeric and string)
      const isVerified = user.is_verified === 1 || user.is_verified === '1' || user.is_verified === true || user.is_verified === 'true';
      if (isVerified) {
        return { success: false, message: 'Email already verified' };
      }

      const userId = user.id;
      await db.query(
        'UPDATE users SET is_verified = 1, verification_token = NULL WHERE id = ?',
        [userId]
      );

      return { success: true, message: 'Email verified successfully' };
    } catch (error) {
      console.error('Error verifying email:', error);
      return { success: false, message: 'Error verifying email' };
    }
  }
}

module.exports = UsersService;
