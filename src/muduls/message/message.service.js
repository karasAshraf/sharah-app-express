import { messageModel } from "../../DB/model/message.model.js";
import { usersModel } from "../../DB/model/Users.model.js";
import { uploadfiles } from "../../utils/multer/cloudinary.js";
import { asyncHandler, successfullrespons } from "../../utils/reponse.js";

///*******************sendMessage************************************** */
export const sendMessage =asyncHandler(
    async (req ,res ,next )=>{
        if (!req.body.content&&! req.files) {
       return  next( new Error("messge content requred"))
        }
        const {receiverId} =req.params

const recipient = await usersModel.findOne({
  _id: receiverId,
  deletedAt: { $exists: false },
  confirmEmail: { $exists: true }
});

if (!recipient) {  
  return next(new Error("Invalid recipient account", { cause: 404 }));
}

const{content} =req.body
let attachments =[];
if(req.files){
attachments =await uploadfiles({files:req.files,path:`message/${receiverId}`})
}
const message=await messageModel.create({
    content,
    attachments,
    receiverId,
    senderId:req.user?._id
})

    return successfullrespons({res,status:201,data:{message}})
    }
)

///*******************getMessage************************************** */
export const getMessage =asyncHandler(async(req,res,next)=>{

  const message = await messageModel.find({ receiverId: req.user._id }).populate([{
    path:"receiverId",select:"name"
    
  }])
  if (!message||message.length===0) {
    return next(new Error ("message Not found"))
  }
successfullrespons({res,data:{message}})
}
)


///*******************getOneMessage************************************** */
export const getOneMessage =asyncHandler(async(req,res,next)=>{
const {id}=req.params
  const message = await messageModel.findOne({ receiverId: req.user._id ,_id:id})

  if (!message||message.length===0) {
    return next(new Error ("message Not found"))
  }
successfullrespons({res,data:{message}})
}
)