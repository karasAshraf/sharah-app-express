import multer from "multer";
import path from "node:path"
import fs from "fs"


export const fileVaildation ={
  image:["image/jpeg","image/gif","image/png"],
  document:["application/pdf","application/msword"]
}

export const loacalFileUploads = ({ customPath = "general", validation = [] } = {}) => {
  const storage = multer.diskStorage({
    destination: function (req, file, callback) {
   
      let basePath = `uploads/${customPath}`;

      if (req.user?._id) {
        basePath = `${basePath}/${req.user._id}`;
      }

      const fullpath = path.resolve(`./src/${basePath}`);
      if (!fs.existsSync(fullpath)) {
        fs.mkdirSync(fullpath, { recursive: true });
      }

     
      callback(null, fullpath);
    },

    filename: function (req, file, callback) {
      let basePath = `uploads/${customPath}`;
      if (req.user?._id) {
        basePath = `${basePath}/${req.user._id}`;
      }

      const uniqueFileName =
        Date.now() + "-" + Math.round(Math.random() * 1e9) + file.originalname;

      // نخزن المسار النهائي في الملف
      file.finalPath = basePath + "/" + uniqueFileName;

      callback(null, uniqueFileName);
    },
  });

  const fileFilter = function (req, file, callback) {
    if (validation.includes(file.mimetype)) {
      

      return callback(null, true);
    }
    
    return callback(new Error("Invalid file format"), false);
  };

  return multer({
    fileFilter,
    storage,
  });
};
