const { deleteFile } = require("../../utils/deleteFile");
const Console = require("../models/console");
const Videogame = require("../models/videogame");

const getConsoles = async (req, res, next) => {
  try {
    const consoles = await Console.find();
    return res.status(200).json(consoles)
  } catch (error) {
      console.error(`Error al obtener las consolas: ${error}`);
      return res.status(400).json( { message: `Error al obtener las consolas: ${error.message}`}); // Enviamos un objeto JSON en vez de texto plano. Eso ayuda al Front a leer la respuesta.
  }
}

const postConsole = async (req, res, next) => {
  try {
      const newConsole = new Console(req.body);
      if(req.file) {
        newConsole.img = req.file.path; // req.file.path = la ruta del archivo que viene en la petición y que ya ha pasado por cloudinary (la ruta final)
      }
      const consoleSaved = await newConsole.save();
      return res.status(201).json(consoleSaved)
  } catch (error) {
      console.error(`Error al crear la consola: ${error}`);
      return res.status(400).json( { message: `Error al crear la consola: ${error.message}`}); 
  }
}

const deleteConsole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedConsole = await Console.findByIdAndDelete(id);
    
    if (!deletedConsole) {
      return res.status(404).json({ message: "Consola no encontrada en la BBDD" });
    }

    if (deletedConsole.img) {
    deleteFile(deletedConsole.img); // función para eliminar la imagen relacionada al dato de la BBDD en Cloudinary (utils --> deleteFile.js)
    }

    // Busca todos los videojuegos que tengan este ID, y quita el ID del array
    await Videogame.updateMany(
      {consoles: id }, 
      { $pull: { consoles: id } }
);

    return res.status(200).json({
      mensaje: "Elemento eliminado",
      deletedConsole
    })

  } catch (error) {
      console.error(`Error al eliminar la consola: ${error}`);
      return res.status(400).json( { message: `Error al eliminar la consola: ${error.message}`}); 
  }
}

const updateConsole = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const oldConsole = await Console.findById(id);
    if (!oldConsole) {
        return res.status(404).json({ message: "Consola no encontrada en la BBDD" });
    }

    if (req.file) {
        req.body.img = req.file.path;
    }

    const consoleUpdated = await Console.findByIdAndUpdate(id, req.body, { new: true });

   if (req.file && oldConsole.img) {
        deleteFile(oldConsole.img);
    }

    return res.status(200).json({
      mensaje: "Los datos de esta consola han sido actualizados", 
      consoleUpdated
    });
  } catch (error) {
      console.error(`Error al actualizar los datos de la consola: ${error}`);
      return res.status(400).json( { message: `Error al actualizar los datos de la consola: ${error.message}`}); 
  }
}

module.exports = { getConsoles, postConsole, deleteConsole, updateConsole }