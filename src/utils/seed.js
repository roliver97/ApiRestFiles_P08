const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cloudinary = require('cloudinary').v2;
const Console = require('../api/models/console'); 
const Videogame = require('../api/models/videogame');
const { deleteFile } = require('./deleteFile');

const consolesData = require('../data/consoles');
const videogamesData = require('../data/videogames');

dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
});


const seed = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Conectado a la BBDD para la Seed 🌱");

    //BORRADO DE IMAGENES DE CLOUDINARY
    const oldConsoles = await Console.find();
    const oldVideogames = await Videogame.find();

    console.log(`🗑️ Eliminando imágenes de ${oldConsoles.length} consolas antiguas...`);
    for (const consoleItem of oldConsoles) {
        if (consoleItem.img) {
            await deleteFile(consoleItem.img);
        }
    }

    console.log(`🗑️ Eliminando imágenes de ${oldVideogames.length} videojuegos antiguos...`);
    for (const gameItem of oldVideogames) {
        if (gameItem.img) {
            await deleteFile(gameItem.img);
        }
    }

    //BORRADO DE DATOS DE LA BBDD
    try {
      await Console.deleteMany({}); 
      await Videogame.deleteMany({});
      console.log("🧹 Colecciones borradas");
    } catch (error) {
      console.log("⚠️ No se han podido borrar datos. Seguimos...");
    }

    const consolesMap = {}; 
    console.log("⏳ Subiendo las imagenes de las consolas de la seed a Cloudinary...");
    
    for (const consoleData of consolesData) {
      
      if (consoleData.img) {
        try {
          // upload(url, options) permite subir la imagen a Cloudinary desde una URL externa
          const result = await cloudinary.uploader.upload(consoleData.img, {
              folder: "RTC_P08_APIRestFiles/consoles" 
            });
          consoleData.img = result.secure_url;
        } catch (error) {
          console.log(`⚠️ Error subiendo la imagen de ${consoleData.name}: ${error.message}. Se mantiene la url original.`);
        }
      }

      const newConsole = new Console(consoleData);
      const savedConsole = await newConsole.save();
      consolesMap[savedConsole.name] = savedConsole._id;
    }
    console.log(`🎮 ${consolesData.length} Consolas creadas con imágenes en Cloudinary`);

    const gamesToInsert = [];
    console.log("⏳ Subiendo imagenes de los videojuegos de la seed a Cloudinary...");

    for (const game of videogamesData) {
        let cloudinaryUrl = game.img;
        if (game.img) {
          try {
            const result = await cloudinary.uploader.upload(game.img, {
              folder: "RTC_P08_APIRestFiles/videogames"
              });
            cloudinaryUrl = result.secure_url;
          } catch (error) {
            console.log(`⚠️ Error subiendo la imagen de ${game.name}: ${error.message}. Se mantiene la url original.`)
          }
        }

        const consoleIds = game.consoleNames.map(name => {
            const id = consolesMap[name];
            if (!id) console.warn(`⚠️ ALERTA: Consola "${name}" no encontrada.`);
            return id;
        });

        gamesToInsert.push({
            name: game.name,
            releaseDate: game.releaseDate,
            img: cloudinaryUrl,
            genres: game.genres,
            consoles: consoleIds
        });
    }

    await Videogame.insertMany(gamesToInsert);
    console.log(`💿 ${videogamesData.length} Videojuegos creados y relacionados con sus consolas`);

    await mongoose.disconnect();
    console.log("👋 Desconectado de la BBDD");

  } catch (error) {
    console.error("Error en la seed:", error);
  }
};

seed();