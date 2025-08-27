
import Joi from "joi";


export const generalFields = {
  name: Joi.string().min(2).max(20).case("lower").required(),
  email: Joi.string().email({ minDomainSegments: 2, maxDomainSegments: 3 }).required(),
  phone: Joi.string().required(),
  age: Joi.number().min(12).max(150),
  password: Joi.string().required(),
  role: Joi.string().valid("user", "admin"),
  flag: Joi.boolean().sensitive().truthy("1", 1).falsy("0", 0),
  lang: Joi.string().valid("er", "en"),

  file:{
	fieldname: Joi.string().required(),
	originalname: Joi.string().required(),
	encoding: Joi.string().required(),
	mimetype: Joi.string().required(),
//finalPath: Joi.string().required(),
	destination: Joi.string().required(),
	filename: Joi.string().required(),
	path: Joi.string().required(),
	size:  Joi.number().positive().required()



  }

};





export const validate = (schema) => {
  return (req, res, next) => {
    // if (!schema || typeof schema !== "object") {
    //   return next(); // لو مفيش schema، نمشي على طول
    // }



    let validationErrors = [];

    // loop على كل المفاتيح (body, params, query)
    for (const element of Object.keys(schema)) {
      const data = schema[element].validate(req[element], { abortEarly: false });//abortEary : بكمل بقايا الاخطا ويبعتها ليك مرة واحدة

      if (data?.error) {
        validationErrors.push(...data.error.details);
      }
    }

    // لو فيه أخطاء رجعها
    if (validationErrors.length) {
      return res.status(400).json({ error: validationErrors });
    }

    return next();
  };
};


























