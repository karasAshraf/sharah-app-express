import Joi from "joi";
import { generalFields } from "../../middleware/validation.middileware.js";

export const signupSchema={ 
  body: Joi.object({
    name: generalFields.name,
    email: generalFields.email,
    phone: generalFields.phone,
    age: generalFields.age,
    password: generalFields.password,
    role: generalFields.role,
  }).required(),


query:Joi.object().keys({
    lang: generalFields.lang

}),
params:Joi.object({
    flag: generalFields.flag,
}).required()
}


export const loginSchema = {
  body: Joi.object({
    email: generalFields.email,
    password:generalFields.password
  })
};





export const sendfrogtpassword = {
  body: Joi.object().keys({
    email: generalFields.email
  })
};


///verify forgot password
export const verfyfrogtpassword = {
  body: sendfrogtpassword.body.append({
    otp: Joi.number().required()
  })
};


// reset forgot password
export const resetfrogtpassword = {
  body: verfyfrogtpassword.body.append({
    password: generalFields.password,

    confirmpassword: Joi.string().valid(Joi.ref("password")).required()
  })
};





///^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/



