const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cloudinary = require('cloudinary').v2
const Console = require('../api/models/console')
const Videogame = require('../api/models/videogame')
const { deleteFile } = require('./deleteFile')
const { connectCloudinary } = require('../config/cloudinary')

const consolesData = require('../data/consoles')
const videogamesData = require('../data/videogames')

dotenv.config()
connectCloudinary()

const seed = async () => {
  try {
    await mongoose.connect(process.env.DB_URL)
    console.log('Conectado a la BBDD para la Seed 🌱')

    const oldConsoles = await Console.find()
    const oldVideogames = await Videogame.find()

    //BORRADO DE DATOS DE LA BBDD
    await Console.deleteMany({})
    await Videogame.deleteMany({})
    console.log('🧹 Colecciones borradas de la BBDD')

    //BORRADO DE IMAGENES DE CLOUDINARY
    console.log(
      `🗑️ Eliminando imágenes de ${oldConsoles.length} consolas antiguas...`
    )
    for (const consoleItem of oldConsoles) {
      if (consoleItem.img) {
        await deleteFile(consoleItem.img)
      }
    }

    console.log(
      `🗑️ Eliminando imágenes de ${oldVideogames.length} videojuegos antiguos...`
    )
    for (const gameItem of oldVideogames) {
      if (gameItem.img) {
        await deleteFile(gameItem.img)
      }
    }

    // RELLENAR LA BBDD
    const consolesMap = {}
    console.log(
      '⏳ Subiendo las imagenes de las consolas de la seed a Cloudinary...'
    )
    for (const consoleData of consolesData) {
      if (consoleData.img) {
        // upload(url, options) permite subir la imagen a Cloudinary desde una URL externa
        const result = await cloudinary.uploader.upload(consoleData.img, {
          folder: 'RTC_P08_APIRestFiles/consoles'
        })
        consoleData.img = result.secure_url
      }
      const newConsole = new Console(consoleData)
      const savedConsole = await newConsole.save()
      consolesMap[savedConsole.name] = savedConsole._id
    }
    console.log(
      `🎮 ${consolesData.length} Consolas creadas con imágenes en Cloudinary`
    )

    const gamesToInsert = []
    console.log(
      '⏳ Subiendo imagenes de los videojuegos de la seed a Cloudinary...'
    )
    for (const game of videogamesData) {
      let cloudinaryUrl = game.img
      if (game.img) {
        const result = await cloudinary.uploader.upload(game.img, {
          folder: 'RTC_P08_APIRestFiles/videogames'
        })
        cloudinaryUrl = result.secure_url
      }

      const consoleIds = game.consoleNames.map((name) => {
        const id = consolesMap[name]
        if (!id) {
          throw new Error( // Es mejor que la seed se detenga a que la BBDD se llene de datos incompletos
            `⚠️❌ ERROR: La consola "${name}" del juego "${game.name}" no existe en la seed.`
          )
        }
        return id
      })

      gamesToInsert.push({
        name: game.name,
        releaseDate: game.releaseDate,
        img: cloudinaryUrl,
        genres: game.genres,
        consoles: consoleIds
      })
    }

    await Videogame.insertMany(gamesToInsert)
    console.log(
      `💿 ${videogamesData.length} Videojuegos creados y relacionados con sus consolas`
    )

    await mongoose.disconnect()
    console.log('👋 Desconectado de la BBDD')
  } catch (error) {
    console.error('Error en la seed:', error)
  }
}

seed()
