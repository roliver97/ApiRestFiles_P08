const upload = require("../../middlewares/file");
const { getVideogames, postVideogame, deleteVideogame, updateVideogame } = require("../controllers/videogame");

const videogamesRouter = require("express").Router();

videogamesRouter.get("/", getVideogames);
videogamesRouter.post("/", upload.single("img"), postVideogame);
videogamesRouter.delete("/:id", deleteVideogame);
videogamesRouter.put("/:id", upload.single("img"), updateVideogame);

module.exports = videogamesRouter;