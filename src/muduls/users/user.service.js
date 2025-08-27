
import { roleEnum, usersModel } from "../../DB/model/Users.model.js"
import { decrypt ,encryption} from "../../utils/encrypt/incrypt.dcrypt.js" 
import { asyncHandler, successfullrespons } from "../../utils/reponse.js";
import { compar,hashing } from "../../utils/securet/hash.compar.js";
import tokenModel from "../../DB/model/token.model .js"
import { logoutEnum } from "../../utils/token.js";
import { cloud ,deletefilderByPrefix,deleteResourses,destroy,uploadfiles,uploads} from "../../utils/multer/cloudinary.js";



//==================logout===================================================

export const logout = asyncHandler( async (req, res, next) => {
  if (!req.body) {
    return res.status(400).json({ error: "Request body is missing" });
  }
const {flag}= req.body
let status=200

switch (flag) {
 
  case logoutEnum.signoutfromAll:
    await usersModel.updateOne(  { _id: req.decedced},
      {changeCredentialsTime:new Date()}
    )
     
    break;

  default:
    await tokenModel.create({
jti:req.decedced.jti,
expiresIn:req.decedced.exp,
userId: req.user._id 

})
status=201
    break;
}




 
 return successfullrespons({res,data:{},status})
   
})



//==================profile===================================================

export const profile = async (req, res, next) => {
  try {
    const user = await usersModel.findById(req.user?._id).populate("Message"); // صححت الاسم


    if (!user) {
      return next(new Error("user not found"));
    }

    if (user.phone) {
      user.phone= decrypt({cipherTaxt:user.phone,secretKey:process.env.crypt_phone }) ; // صححت المتغير
    }

    return res.status(200).json({ message: "Done", user });
  } catch (err) {
    next(err);
  }
};

//==================Shaera profile===================================================

export const shareProfile = asyncHandler( async (req, res, next) => {

 const {userId}= req.params
  
 const user =await usersModel.findOne({_id:userId,   confirmEmail: { $exists: true }})
 
 return user?successfullrespons({res,data:{user}}):next(new Error ("In_vaild user account",{cause:404}))
   
}
)



//==================updateBesicinf==================================================

export const updateBesicInfo= asyncHandler(async(req,res,next)=>{
    let decryptedPhone;

   if (req.body.phone) {
    decryptedPhone = await encryption({
      palinTaxe: req.body.phone,
    securet:process.env.crypt_phone
    });
  }
if (!decryptedPhone) {
  return next(new Error("Invalid encrypted phone", { cause: 400 }));
}
req.body.phone = decryptedPhone
const user=  await usersModel.findOneAndUpdate({_id:req.user.id},{$set:req.body,
  $inc:{__v:1}},
  {new:true}) 

 return user?successfullrespons({res,data:{user}}):next(new Error ("In_vaild user account",{cause:404}))



})


//=========================frezeaCcount============================================


export const   frezeaCcount =   asyncHandler(async(req,res,next)=>{
    
  const {userId}=req.params
  //مينفعش يوز عادي يمسح الكونت لو هو مش يزر عادس يمكن ان يمسح الكونت 
if(userId&&req.user.role !== roleEnum.admin ){
return next (new Error ("Not authzard accont ",{cause:403}))
}
  const user= await usersModel.findOneAndUpdate(
    {_id:userId||req.user.id, deleteAt:{$exists:false}}//لو انا بعتلك اليوز في البرمس تمام او التوكين ده انا 
    
    ,{$set: {deleteAt:new Date(), deleteBy:req.user._id},

      $unset:{restorAt:1,restorBy:1}
    },
      {new:true}) 

 return user?successfullrespons({res,data:{user}}):next(new Error ("In_vaild user account",{cause:404}))



})
//=========================rostoraccount============================================
export const   rostoraCcount =   asyncHandler(async(req,res,next)=>{

  const { userId } = req.params;
  const user = await usersModel.findOneAndUpdate(
    { 
      _id: userId,
      deleteAt: { $exists: true } // تأكد أنه محذوف فعلاً
    },
    {
      $unset: { deleteAt: 1 ,deleteBy:1}  , // إزالة تاريخ الحذف
      $set: { 
        restorAt: new Date(),  // سجل وقت الاستعادة
        restorBy: req.user._id // الشخص اللي رجع الحساب
      }
    },
    { new: true }
  );



 return user?successfullrespons({res,data:{user}}):next(new Error ("In_vaild user account",{cause:404}))



})

//=========================deleteAccount============================================


export const   deleteACcount =   asyncHandler(async(req,res,next)=>{
    
  const {userId}=req.params

  const user = await usersModel.findOneAndDelete({_id:userId,deleteAt:{$exists:true}})
  
 if (user.deleteACcount) {
  await deletefilderByPrefix({userId})
 }

 return user?successfullrespons({res,message:"delete Hard "}):next(new Error ("In_vaild user account",{cause:404}))



})

//=========================updatapassword============================================

export const   updatepassword=   asyncHandler(async(req,res,next)=>{``
    
  const {oldPassword,password}=req.body


  if(!await compar({plainTaxt:oldPassword,cipherTaxt:req.user.password }) ){
return next(new Error ("in_valid old password "))
  }

  const user =await usersModel.findOneAndUpdate({_id:req.user._id},
    {password:await hashing({plainTaxt:password}),

  
  },
    {new:true}
  )
  
   
 return user?successfullrespons({res,data:{user}}):next(new Error ("In_vaild user account",{cause:404}))



})


//=========================profileImage ============================================


export const profileImage = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new Error("No file uploaded"));
  }

  const user = await usersModel.findOneAndUpdate(
  {_id:req.user._id},
  {picture:req.file.finalPath},
    { new: true }
  );

  return successfullrespons({
    res,
    data: { user }
  });
});


export const converProfileImage = asyncHandler(async (req, res, next) => {

  const user = await usersModel.findOneAndUpdate(
    { _id: req.user._id },
    { coverImages: req.files ? req.files.map(file => file.finalPath) :[] },
    { new: true }
  );

  return successfullrespons({
    res,
    data: { files:req.files }
  });
});



/***********************sengleImage************************ */


export const profileImagecloudinary = asyncHandler(async (req, res, next) => {

   const cloudupload = await uploads({file:req.file,path:`user/${req.user._id}`})

  const user = await usersModel.findOneAndUpdate(
    { _id: req.user._id },
    { puctureCloud: {
      secure_url: cloudupload.secure_url,
      public_id: cloudupload.public_id
    }},
    { new: false }
  );
if (user?.puctureCloud?.public_id) {
  await destroy({ public_id: user.puctureCloud.public_id })
}


  return successfullrespons({
    res,
    data: {user}
  });
});

/***********************coverImage************************ */

export const coverImagecloudinary = asyncHandler(async (req, res, next) => {

const attachments =await uploadfiles({files:req.files,path:`user/${req.user._id}/cover`})
  const user = await usersModel.findOneAndUpdate(
    { _id: req.user._id },
   {coverCloud:attachments},
    { new: false }
  );
// if (user?coverCloud?.length) {
//   //await deleteResourses({public_id:user.coverCloud.map=>ele.public_id})
// }

  return successfullrespons({
    res,
    data: {user}
  });
});

