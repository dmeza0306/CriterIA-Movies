const express = require("express");
const cors = require("cors");
require("dotenv").config();

const moviesRoutes = require("./routes/movies"); // Importamos rutas

const app = express();
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ message: "CriterIA Movies API Running 🚀" });
});

// Prefijo para rutas de películas
app.use("/api/movies", moviesRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));