const upload = require("../../middlewares/file");
const { getConsoles, postConsole, deleteConsole, updateConsole } = require("../controllers/console");

const consolesRouter = require("express").Router();

consolesRouter.get("/", getConsoles);
consolesRouter.post("/", upload.single("img"), postConsole); 
// img = el campo del modelo (en este caso Console) donde queremos subir el archivo. 

// Multer comprueba el formato de la petición. Si detecta que la petición es multipart/form-data ejecutará el middleware. Si detecta que es JSON, llamará a next() y dejará pasar la petición al controlador.

consolesRouter.delete("/:id", deleteConsole);
consolesRouter.put("/:id", upload.single("img"), updateConsole);

module.exports = consolesRouter;