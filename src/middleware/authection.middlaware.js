import { asyncHandler } from "../utils/reponse.js";
import { usersModel } from "../DB/model/Users.model.js";
import jwt from "jsonwebtoken"
import { verifytoken } from "../utils/token.js";
import tokenModel from "../DB/model/token.model .js";

export const authencation = asyncHandler( 

async (req, res, next) => {
  const { authorization } = req.headers;
  
  
  if (!authorization) {
    return next(new Error("token not exist"));
  }
  const [prefix,token]=authorization.split(" ")||[]
  if(!prefix||!token){
    return next(new Error ("token not exist"))
  }
  let signature=""
  if(prefix==="Bearer"){
    
    signature=process.env.ACCESS_TOKEN_USER  
  }
  else if(prefix==="admin"){
    signature=process.env.ACCESS_TOKEN_ADMIN
  }
  else{
    return next(new Error ("in_vaild perfix token"))
  }

  const decedced = await verifytoken({ token:token,signature:signature})

if(decedced.jti  && await tokenModel.findOne({jti:decedced.jti})){
return next (new Error ("In_vaild login credentaial ",{cause:404}) )
}


  if (!decedced?._id) {
    return next(new Error("in_vaild token and Id"));
  }

  
  const user = await usersModel.findById(decedced._id);
  if (!user) {
    return next(new Error("user not found"));
  }
  


  
  
if(user.changeCredentialsTime?.getTime()>decedced.iat*1000){
return next(new Error ("In_vaild login credentail",{cause:401}))

}


 req.user =user
 req.decedced=decedced

  next() // لازم تستدعي next هنا
}


  

);
