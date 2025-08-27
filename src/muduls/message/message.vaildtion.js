import Joi from "joi";
import mongoose from "mongoose";
import { generalFields } from "../../middleware/validation.middileware.js";

const { Types } = mongoose;

export const sendMessage = {
  params: Joi.object().keys({
    receiverId: Joi.string().hex().custom((value, helpers) => {
      if (!Types.ObjectId.isValid(value)) {
        return helpers.message("invalid object id");
      }
      return value;
    }).required(),
  }),

  body: Joi.object().keys({
    content: Joi.string().min(2),
  }),

files: Joi.array()
  .items(
    Joi.object().keys({
      ...generalFields.file, // ناخد كل الحقول
      fieldname: generalFields.file.fieldname.valid("attachments"), // نعدل fieldname بس
    })
  )
  .min(0)
  .max(2),
}

export const messageOne ={
  params:Joi.object().keys({
 id: Joi.string().hex().custom((value, helpers) => {
      if (!Types.ObjectId.isValid(value)) {
        return helpers.message("invalid object id");
      }
      return value;
    }).required(),
  }),

  
}