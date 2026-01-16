const cloudinary = require("cloudinary").v2;

// Para eliminar el archivo de Cloudinary necesitamos el nombre de la carpeta y el nombre de dicho archivo. Entonces, si por ejemplo tenemos esta url: "https://res.cloudinary.com/djjxjezsu/image/upload/v1768293112/consoles/volv2ypitzywdzcc1etn.jpg" necesitaremos extraer "consoles/volv2ypitzywdzcc1etn".

const deleteFile = (imgUrl) => {

  if (!imgUrl.includes("cloudinary")) {
        console.log(`La imagen no es de Cloudinary (${imgUrl}). Se ignora su eliminación de la nube.`);
        return Promise.resolve(); 
    }
  
  const imgSplitted = imgUrl.split("/");
  const subfolderName = imgSplitted.at(-2) // .at = método que le da la vuelta a un array, es decir, nos permite acceder a posiciones negativas de dicho array (porque empezamos a contar desde el final de dicho array)
  const fieldName = imgSplitted.at(-1).split(".");
  const folderName = imgSplitted.at(-3)
  
  const public_id = `${folderName}/${subfolderName}/${fieldName[0]}`;

  return cloudinary.uploader.destroy(public_id);
}

module.exports = { deleteFile }