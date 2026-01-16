const mongoose = require("mongoose");

const videogameSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  releaseDate: { type: String, required: true, trim: true },
  img: { type: String, required: true, trim: true },
  genres: [{
          type: String, 
          required: true, 
          enum: [
      "Action", 
      "RPG", 
      "Adventure", 
      "Shooter", 
      "Strategy", 
      "Sports", 
      "Racing", 
      "Fighting", 
      "Platformer", 
      "Puzzle", 
      "Simulation",
      "Horror" 
    ],
    trim: true
  }], 
  consoles: [{ 
    type: mongoose.Types.ObjectId, 
    ref: "Console",
    required: true,
  }]
},
  {
    timestamps: true,
    collection: "videogames"
  }
);

const Videogame = mongoose.model("Videogame", videogameSchema, "videogames");

module.exports = Videogame;