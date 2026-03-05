const axios = require("axios");

const fetchPopularMovies = async () => {
  const response = await axios.get("https://api.themoviedb.org/3/movie/popular", {
    params: {
      api_key: process.env.TMDB_API_KEY,
      language: "es-ES",
    },
  });
  return response.data.results;
};

module.exports = { fetchPopularMovies };