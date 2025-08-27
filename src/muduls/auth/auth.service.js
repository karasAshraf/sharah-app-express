
import { providerEnum, roleEnum, usersModel } from "../../DB/model/Users.model.js"
import { asyncHandler, successfullrespons } from "../../utils/reponse.js";
import { generateToken } from "../../utils/token.js";
import  {compar, hashing}  from "../../utils/securet/hash.compar.js";
import { encryption } from "../../utils/encrypt/incrypt.dcrypt.js";
import { emailEvent } from "../../email/email.event.js";
import { customAlphabet, nanoid} from "nanoid";
import tokenModel from "../../DB/model/token.model .js";
import  {OAuth2Client} from  'google-auth-library';
import {generateUserTokens}from "../../utils/token.js"
import jwt from "jsonwebtoken";

/*************************verfy Goole account token Id**************************************************** */

async function verfyGooleAccount({ idToken }) {
  const client = new OAuth2Client();
  
  const ticket = await client.verifyIdToken({
    idToken,
    audience: process.env.WEB_CLIENT_IDS.split(",")
  });

  const payload = ticket.getPayload();
  return payload;
}

/*************************siginup and login with Gmil**************************************************** */


export const signupWithGmail = asyncHandler(async (req, res, next) => {
  const { idToken } = req.body;

  const {email,name,picture,email_verified} = await verfyGooleAccount({ idToken });

if(!email_verified){
return next(new Error ("not verfied Account",{cause:404}))
}
const user =await usersModel.findOne({ email})
if(user){
  if(user.provider===providerEnum.google){

 const tokens= generateUserTokens(user)
//  return successfullrespons({ res, data: tokens })
return loginWithGmail (req,res,next)
  }
return next(new Error("Email exist",{cause:409}))
}

  
const [newUser] =await usersModel.create([{name,
  email,picture,
  confirmEmail:true,
  provider:providerEnum.google
}])
// const tokens = generateUserTokens({user:newUser})
//   return successfullrespons({ res, status:201 ,data: {tokens}});
  return loginWithGmail (req,res,next)
});

/************************* login with Gmil**************************************************** */


export const loginWithGmail = asyncHandler(async (req, res, next) => {
  const { idToken } = req.body; 

  const { email, email_verified } = await verfyGooleAccount({ idToken });

  if (!email_verified) {
    return next(new Error("not verified Account", { cause: 404 }));
  }
  const user = await usersModel.findOne({ email, provider: providerEnum.google });
  if (!user) {
    return next(new Error("user not found email and provider", { cause: 404 }));
  }

 const tokens = generateUserTokens(user)

  return successfullrespons({ res, data: tokens});
});



/*************************siginup**************************************************** */


export const signup = asyncHandler(async (req, res, next) => {

    const { name, email, password,  phone, age } = req.body;


   
    // 1️⃣ التحقق إذا كان الإيميل موجود بالفعل
    const existingUser = await usersModel.findOne({ email });
    if (existingUser) {
        return next(new Error("email already exists"))
      
    }
    const hashPassword = await hashing({plainTaxt:password,SALT_ROUNTS :process.env.SALT_ROUNTS});


    const incyptphone = await encryption({plainTaxt:phone, securet :process.env.incrypt_secret})

    const geneletotp = customAlphabet("123456789", 6);
const otp = geneletotp();


const hashedOtp = await hashing({ plainTaxt: otp });

    const user = await usersModel.create({name,email,password: hashPassword,phone:
       incyptphone,age, confirmEmailotp: hashedOtp});




    emailEvent.emit("confirEmail", { 
  to: email, 
  otp: otp, 
  link: "http://localhost:4200/#/verify"
});
   return successfullrespons({res,data:{user}})

}
)
/**********************confirm******************************************************* */

export const confirmtionEmail = asyncHandler(async (req, res, next) => {
  const { email, otp } = req.body;

  const user = await usersModel.findOne({ email });


  if (!user) {
    return next(new Error("User not found", { cause: 404 }));
  }
   if (!user.confirmEmailotp) {
    return next(new Error("OTP not found or already used", { cause: 400 }));
  }

  const match =  compar({  plainTaxt: otp.toString(),
 cipherTaxt: user.confirmEmailotp});
 
  
  if (!match) {
    return next(new Error("Invalid OTP"));
  }

  user.confirmEmail = true;
  user.confirmEmailotp = null;
  await user.save();

  return successfullrespons({ res, message: "Email confirmed successfully" });
});



/*********************login******************************************************** */

export const login = async (req, res,next) => {

    const { email, password } = req.body;

    const user = await usersModel.findOne({ email,provider:providerEnum.system });
    if (!user) {
      return res.status(404).json({ message: "Email not exist" });
    }

     if (!user.confirmEmail) {
    return next(new Error("Please confirm your email before login", { cause: 403 }));
  }
    

    // مقارنة الباسورد
    const matchPassword = await compar({plainTaxt:password, cipherTaxt :user.password});
    if (!matchPassword) {
      return res.status(400).json({ message: "not matching password or email" });
    }
     const tokens= generateUserTokens(user)

    return successfullrespons({res,messsage:"done",data:{tokens}})

    
}


/*************************forgetPassword**************************************************** */

export const forgetpassword = async (req, res,next) => {

const otp =customAlphabet("01123456789",6)()

  const {email}=req.body
  const user =await usersModel.findOneAndUpdate(

 {
    email,
    confirmEmail: true, //الحقل موجود بس true
     deleteAt: { $exists: false }, // الحقل مش موجود
  }
  ,
   {  forgetpasswordOtp:await hashing({plainTaxt:otp})})

   if(!user){
    return next(new Error ("In vaild account",{cause:404}))
   }

   emailEvent.emit("sendforgotpassword",{to:email,subject:"forgotpassword",title:"resetpassword",otp})
  

    return successfullrespons({res,messsage:"done"})

}

/*************************verfyPassword**************************************************** */

export const verfyfrogtpassword = async (req, res,next) => {

  const {email,otp}=req.body

  const user =await usersModel.findOne(

 {
    email,
    confirmEmail: true, //الحقل موجود بس true
       forgetpasswordOtp: { $exists: true }, // 
   deleteAt: { $exists: false }, // الحقل مش موجود
  })
   
   if(!user){
    return next(new Error ("In vaild account",{cause:404}))
   }
   
   

   if(!await compar({plainTaxt:otp.toString(),cipherTaxt:user.forgetpasswordOtp})  ){
    return next(new Error ("In vaild otp",{cause:404}))

   }

  

    return successfullrespons({res,messsage:"done"})

}

/*************************rePassword**************************************************** */

export const resetfrogtpassword= async (req, res,next) => {

  const {email,otp,password}=req.body

  const user =await usersModel.findOne(

 {
    email,
    confirmEmail: true, //الحقل موجود بس true
       forgetpasswordOtp: { $exists: true }, 
   deleteAt: { $exists: false }, // الحقل مش موجود
  })
   
   if(!user){
    return next(new Error ("In vaild account",{cause:404}))
   }
   
   

   if(!await compar({plainTaxt:otp.toString(),cipherTaxt:user.forgetpasswordOtp})  ){
    return next(new Error ("In vaild otp",{cause:404}))

   }

   await usersModel.updateOne({email},{password:await hashing({plainTaxt:password})})
  

    return successfullrespons({res,messsage:"done"})

}






// export const refreshToken= async (req, res,next) => {

  
//   const { authorization } = req.headers;

  
//   if (!authorization) {
//     return next(new Error("token not exist"));
//   }
//   const [prefix,token]=authorization.split(" ")||[]
//   if(!prefix||!token){
//     return next(new Error ("token not exist"))
//   }
//   let signature=""
//   if(prefix==="Bearer"){
    
//     signature=process.env.ACCESS_TOKEN_USER  
//   }
//   else if(prefix==="admin"){
//     signature=process.env.ACCESS_TOKEN_ADMIN
//   }
//   else{
//     return next(new Error ("in_vaild perfix token"))
//   }

//   const decedced = await verifytoken({ token:token,signature:signature})

// if(decedced.jti  && await tokenModel.findOne({jti:decedced.jti})){
// return next (new Error ("In_vaild login credentaial ",{cause:404}) )
// }


//   if (!decedced?._id) {
//     return next(new Error("in_vaild token and Id"));
//   }

//   const user = await usersModel.findById(decedced._id);
//   if (!user) {
//     return next(new Error("user not found"));
//   }
  
// //ceart token
// const access_token = await generateToken({
//   payload: { _id: user._id, role: user.role },
// signature: tokenSecrets[role]?.access || tokenSecrets[roleEnum.user].access,
// options:{ 
//   expiresIn:tokenExpiry.access,
// jwtid

//  }

// })

// console.log(access_token);
// const refresh_token = await generateToken({
//   payload: { _id: user._id },
//   signature:tokenSecrets[role]?.refresh || tokenSecrets[roleEnum.user].refresh,
//   options: { expiresIn: tokenExpiry.refresh ,
//     jwtid
//   } 
// })



//     return successfullrespons({res,messsage:"done",data:{access_token,refresh_token}})

// }





