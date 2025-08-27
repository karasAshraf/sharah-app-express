
import { Types } from "mongoose";
import { genderEnum } from "../../DB/model/Users.model.js";
import Joi from "joi";
import { logoutEnum } from "../../utils/token.js";

import { generalFields } from "../../middleware/validation.middileware.js";
import { fileVaildation } from "../../utils/multer/locel.multer.js";






export const logout={
  body:Joi.object().keys({
flag:Joi.string().valid(...Object.values(logoutEnum)).default(logoutEnum.steylogned)

  })
}








export const shareProfile={
params: Joi.object().keys({
userId:Joi.string().hex().custom(
(value,helpers)=>{

   
   if(!Types.ObjectId.isValid(value)){
  return  helpers.message("in_valid objct id")

   } 
   return value
    
}

) .required()
})
}



export const  updateBesicInfo={
body:Joi.object().keys({
 name:Joi.string().min(2).max(20),  
   phone: Joi.string()
    .pattern(/^0(10|11|12|15)\d{8}$/) // يبدأ بـ 010,011,012,015 وباقي 8 أرقام → الإجمالي 11 رقم
    .required()
    .messages({
      "string.pattern.base": "Phone number must start with 010, 011, 012, or 015 and be 11 digits long"
    }),
gender:Joi.string().valid(...Object.values(genderEnum))

}).required()


}


export const frezeUserTheadmin={
params: Joi.object().keys({
userId:Joi.string().hex().custom(
(value,helpers)=>{
   if(!Types.ObjectId.isValid(value)){
  return  helpers.message("in_valid objct id")

   } 
   return value
    
}

) 
})
}


export const rostoraCcount={
params: Joi.object().keys({
userId:Joi.string().hex().custom(
(value,helpers)=>{

   if(!Types.ObjectId.isValid(value)){
  return  helpers.message("in_valid objct id")

   } 
   return value
    
}

) .required()
}).required()
}




export const deleteACcount={
params: Joi.object().keys({
userId:Joi.string().hex().custom(
(value,helpers)=>{
   if(!Types.ObjectId.isValid(value)){
  return  helpers.message("in_valid objct id")

   } 
   return value
    
}

) .required()
}).required()
}


export const updatepassword = {
  body: logout.body.append({

    oldPassword: Joi.string().required(),
    password: Joi.string().not(Joi.ref('oldPassword')).required()
  })

};


export const converImage = {
  files:Joi.array().items(
    Joi.object().keys({
      	fieldname:generalFields.file.fieldname.valid("images"),
        mimetype:generalFields.file.mimetype.valid(...Object.values(fileVaildation.image)),
       ...generalFields.fail
    }).required()




  ).min(1).max(2).required()
};





// export const cloudinaryImage = {
//   files:Joi.array().items(
//     Joi.object().keys({
//       	fieldname:generalFields.file.fieldname.valid("images"),
//         mimetype:generalFields.file.mimetype.valid(...Object.values(fileVaildation.image)),
//        ...generalFields.fail
//     }).required()




//   ).min(1).max(2).required()
// };
