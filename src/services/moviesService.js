const db = require('../config/database');

class MoviesService {
  // SELECT * - Ambil semua data dengan query params untuk filter, sort, dan search
  static async select(queryParams = {}) {
    let query = 'SELECT * FROM moviesData';
    const whereConditions = [];
    const values = [];

    // Filter by genre
    if (queryParams.genre) {
      whereConditions.push('genre LIKE ?');
      values.push(`%${queryParams.genre}%`);
    }

    // Filter by type
    if (queryParams.type) {
      whereConditions.push('type = ?');
      values.push(queryParams.type);
    }

    // Filter by rating (minimum rating)
    if (queryParams.minRating) {
      whereConditions.push('CAST(rating AS DECIMAL(3,1)) >= ?');
      values.push(parseFloat(queryParams.minRating));
    }

    // Filter by premium status
    if (queryParams.isPremium !== undefined) {
      whereConditions.push('isPremium = ?');
      values.push(queryParams.isPremium === 'true');
    }

    // Search functionality (search in title, genre, and sinopsis)
    if (queryParams.search) {
      whereConditions.push('(title LIKE ? OR genre LIKE ? OR sinopsis LIKE ?)');
      const searchTerm = `%${queryParams.search}%`;
      values.push(searchTerm, searchTerm, searchTerm);
    }

    // Add WHERE clause if there are conditions
    if (whereConditions.length > 0) {
      query += ' WHERE ' + whereConditions.join(' AND ');
    }

    // Sorting functionality
    let orderBy = 'createdAt DESC'; // default sort
    if (queryParams.sortBy) {
      const validSortFields = [
        'title', 'rating', 'genre', 'releaseDate', 'createdAt', 'type'
      ];

      if (validSortFields.includes(queryParams.sortBy)) {
        const sortOrder = queryParams.sortOrder === 'asc' ? 'ASC' : 'DESC';
        orderBy = `${queryParams.sortBy} ${sortOrder}`;
      }
    }

    query += ` ORDER BY ${orderBy}`;

    // Pagination (optional)
    if (queryParams.page && queryParams.limit) {
      const page = parseInt(queryParams.page);
      const limit = parseInt(queryParams.limit);
      const offset = (page - 1) * limit;
      query += ' LIMIT ? OFFSET ?';
      values.push(limit, offset);
    }

    const [rows] = await db.query(query, values);
    return rows;
  }

  // SELECT BY ID - Ambil data berdasarkan id
  static async selectById(id) {
    const [rows] = await db.query('SELECT * FROM moviesData WHERE id = ?', [id]);
    return rows[0];
  }

  // INSERT - Tambah data baru
  static async add(movieData) {
    const query = `
      INSERT INTO moviesData (
        title, rating, genre, duration, releaseDate, isPremium, topTenRank, newEps, type,
        image, imageLandscape, progress, continueWatching, topRate, trending,
        continueWatchingSeries, popularSeries, topRateSeries, trendingSeries,
        continueWatchingFilm, popularFilm, topRateFilm, trendingFilm, sinopsis
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      movieData.title,
      movieData.rating || null,
      movieData.genre || null,
      movieData.duration || null,
      movieData.releaseDate || null,
      movieData.isPremium || false,
      movieData.topTenRank || false,
      movieData.newEps || false,
      movieData.type,
      movieData.image || null,
      movieData.imageLandscape || null,
      movieData.progress || '0',
      movieData.continueWatching || false,
      movieData.topRate || false,
      movieData.trending || false,
      movieData.continueWatchingSeries || false,
      movieData.popularSeries || false,
      movieData.topRateSeries || false,
      movieData.trendingSeries || false,
      movieData.continueWatchingFilm || false,
      movieData.popularFilm || false,
      movieData.topRateFilm || false,
      movieData.trendingFilm || false,
      movieData.sinopsis || null
    ];

    const [result] = await db.query(query, values);
    return result.insertId;
  }

  // UPDATE - Update data berdasarkan id
  static async update(id, movieData) {
    const fields = [];
    const values = [];

    // Hanya update field yang dikirim
    Object.keys(movieData).forEach(key => {
      fields.push(`${key} = ?`);
      values.push(movieData[key]);
    });

    values.push(id);

    const query = `UPDATE moviesData SET ${fields.join(', ')} WHERE id = ?`;
    const [result] = await db.query(query, values);
    return result.affectedRows;
  }

  // DELETE - Hapus data berdasarkan id
  static async delete(id) {
    const [result] = await db.query('DELETE FROM moviesData WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = MoviesService;
