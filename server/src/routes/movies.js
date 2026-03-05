const express = require("express");
const router = express.Router();
const { getPopularMovies } = require("../controllers/moviesController");

// Ruta GET /api/movies/popular
router.get("/popular", getPopularMovies);

module.exports = router;