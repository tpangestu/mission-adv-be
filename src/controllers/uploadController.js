const path = require('path');

class UploadController {
  // POST /upload - Upload image file
  static async uploadImage(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      // Get file info
      const file = req.file;
      const fileUrl = `/uploads/${file.filename}`;

      res.status(201).json({
        message: 'File uploaded successfully',
        data: {
          filename: file.filename,
          originalName: file.originalname,
          mimetype: file.mimetype,
          size: file.size,
          url: fileUrl,
          fullUrl: `${req.protocol}://${req.get('host')}${fileUrl}`
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = UploadController;