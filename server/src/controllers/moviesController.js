const { fetchPopularMovies } = require("../services/tmdbService");

const getPopularMovies = async (req, res) => {
  try {
    const movies = await fetchPopularMovies();
    res.json(movies);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Error al obtener películas" });
  }
};

module.exports = { getPopularMovies };