const mongoose = require("mongoose");

const consoleSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  manufacturer: { type: String, required: true, trim: true },
  releaseYear: { type: Number, required: true },
  img: { type: String, required: true, trim: true },
  type: {
      type: String,
      required: true,
      enum: [
        "Home Console",
        "Handheld",
        "Hybrid"
      ],
      trim: true
    },
},
  {
    timestamps: true,
    collection: "consoles"
  }
);

const Console = mongoose.model("Console", consoleSchema, "consoles");

module.exports = Console;