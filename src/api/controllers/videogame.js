const { deleteFile } = require("../../utils/deleteFile");
const Videogame = require("../models/videogame");

const getVideogames = async (req, res, next) => {
  try {
    const videogames = await Videogame.find().populate("consoles");
    return res.status(200).json(videogames)
  } catch (error) {
      console.error(`Error al obtener los videojuegos: ${error}`);
      return res.status(400).json( { message: `Error al obtener los videojuegos: ${error.message}`});
  }
}

const postVideogame = async (req, res, next) => {
  try {
      const newVideogame = new Videogame(req.body);
      // console.log(req.file.path)
      if(req.file) {
        newVideogame.img = req.file.path;
      }
      const videogameSaved = await newVideogame.save();
      return res.status(201).json(videogameSaved)
  } catch (error) {
      console.error(`Error al crear el videojuego: ${error}`);
      return res.status(400).json( { message: `Error al crear el videojuego: ${error.message}`});
  }
}

const deleteVideogame = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedVideogame = await Videogame.findByIdAndDelete(id);

    if (!deletedVideogame) {
      return res.status(404).json({ message: "Videojuego no encontrado en la BBDD" });
    }

    if (deletedVideogame.img) {
    deleteFile(deletedVideogame.img);
    }

    return res.status(200).json({
      mensaje: "Elemento eliminado",
      deletedVideogame
    })

  } catch (error) {
      console.error(`Error al eliminar el videojuego: ${error}`);
      return res.status(400).json( { message: `Error al eliminar el videojuego: ${error.message}`});
  }
}

const updateVideogame = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const oldVideogame = await Videogame.findById(id);
    if (!oldVideogame) {
        return res.status(404).json({ message: "Videojuego no encontrado en la BBDD" });
    }

    if (req.file) {
        req.body.img = req.file.path;
    }

    const videogameUpdated = await Videogame.findByIdAndUpdate(id, req.body, { new: true });

   if (req.file && oldVideogame.img) {
        deleteFile(oldVideogame.img);
    }

    return res.status(200).json({
      mensaje: "Los datos de este videojuego han sido actualizados", 
      videogameUpdated
    });
  } catch (error) {
      console.error(`Error al actualizar los datos del videojuego: ${error}`);
      return res.status(400).json( { message: `Error al actualizar los datos del videojuego: ${error.message}`}); 
  }
}


module.exports = { getVideogames, postVideogame, deleteVideogame, updateVideogame }