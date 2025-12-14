const MoviesService = require('../services/moviesService');

class MoviesController {
  // GET /movies - List semua movies dengan query params
  static async getAllMovies(req, res) {
    try {
      const queryParams = {
        genre: req.query.genre,
        type: req.query.type,
        minRating: req.query.minRating,
        isPremium: req.query.isPremium,
        search: req.query.search,
        sortBy: req.query.sortBy,
        sortOrder: req.query.sortOrder,
        page: req.query.page,
        limit: req.query.limit
      };

      const movies = await MoviesService.select(queryParams);
      res.json({
        message: 'Movies retrieved successfully',
        data: movies,
        query: queryParams
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /movies/:id - Tampilkan berdasarkan id
  static async getMovieById(req, res) {
    try {
      const movie = await MoviesService.selectById(req.params.id);

      if (!movie) {
        return res.status(404).json({ error: 'Movie not found' });
      }

      res.json(movie);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // POST /movies - Tambah data
  static async createMovie(req, res) {
    try {
      const { title, type } = req.body;

      // Validasi field wajib
      if (!title || !type) {
        return res.status(400).json({ error: 'Title and type are required' });
      }

      const movieId = await MoviesService.add(req.body);
      const newMovie = await MoviesService.selectById(movieId);

      res.status(201).json({
        message: 'Movie created successfully',
        data: newMovie
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // PUT/PATCH /movies/:id - Edit berdasarkan id
  static async updateMovie(req, res) {
    try {
      const affectedRows = await MoviesService.update(req.params.id, req.body);

      if (affectedRows === 0) {
        return res.status(404).json({ error: 'Movie not found' });
      }

      const updatedMovie = await MoviesService.selectById(req.params.id);

      res.json({
        message: 'Movie updated successfully',
        data: updatedMovie
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // DELETE /movies/:id - Hapus berdasarkan id
  static async deleteMovie(req, res) {
    try {
      const affectedRows = await MoviesService.delete(req.params.id);

      if (affectedRows === 0) {
        return res.status(404).json({ error: 'Movie not found' });
      }

      res.json({ message: 'Movie deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = MoviesController;
