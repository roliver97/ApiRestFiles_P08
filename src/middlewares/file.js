const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    let folderName = "RTC_P08_APIRestFiles/default";

    if (req.originalUrl.includes("/consoles")) {
      folderName = "RTC_P08_APIRestFiles/consoles";
    } else if (req.originalUrl.includes("/videogames")) {
      folderName = "RTC_P08_APIRestFiles/videogames";
    }

    return {
      folder: folderName,
      allowed_formats: ["jpg", "png", "jpeg", "gif", "webp"], 
    };
  },
});


const upload = multer({ storage });

module.exports = upload;