const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

// ----------------------
// Connect to MongoDB
// ----------------------
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

// ----------------------
// Movie Schema & Model
// ----------------------
const movieSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    genre: {
      type: String,
      required: true
    },
    year: {
      type: Number,
      required: true
    },
    director: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Movie = mongoose.model("Movie", movieSchema);

// ----------------------
// App setup
// ----------------------
const app = express();
app.use(express.json());
app.use(express.static("public"));


// ----------------------
// BASIC ROUTES
// ----------------------
app.get("/", (req, res) => {
  console.log(`Request url: ${req.url}`);
  res.send("Movies API is running");
});

app.get("/info", (req, res) => {
  res.send("<h1>Movies API - Assignment 3</h1>");
});

// ----------------------
// MOVIES CRUD (MongoDB)
// ----------------------

// GET /movies → get all movies
app.get("/movies", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /movies → create movie
app.post("/movies", async (req, res) => {
  try {
    const { name, genre, year, director, description } = req.body;

    if (!name || !genre || !year || !director || !description) {
      return res.status(400).json({
        error: "name, genre, year, director and description are required"
      });
    }

    const createdMovie = await Movie.create({
      name,
      genre,
      year,
      director,
      description
    });

    res.status(201).json(createdMovie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /movies/:id → get movie by id
app.get("/movies/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json(movie);
  } catch (error) {
    res.status(400).json({ error: "Invalid movie ID" });
  }
});

// PUT /movies/:id → update movie
app.put("/movies/:id", async (req, res) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedMovie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json(updatedMovie);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /movies/:id → delete movie
app.delete("/movies/:id", async (req, res) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(req.params.id);

    if (!deletedMovie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json({ message: "Movie deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: "Invalid movie ID" });
  }
});

// ----------------------
// Start server
// ----------------------
const startServer = async () => {
  await connectDB();

  app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });
};

startServer();
