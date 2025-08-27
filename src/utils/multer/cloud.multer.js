import multer from "multer";

// // export const fileCluodiVaildation = {
// //   image: ["image/jpeg", "image/pjpeg", "image/gif", "image/png", "image/x-png"],
// //   document: ["application/pdf", "application/msword"]
// // }

export const coludFileuploads=({vaildation=[]}={})=>{

 const storage=multer.diskStorage({})

 
// // function fileFilter(req, file, callback) {


// //   if (vaildation.includes(file.mimetype)) {
// //     callback(null, true)
// //   } else {
// //     callback(new Error("Invalid file type"), false)
// //   }
// // }


return multer({storage})

}








