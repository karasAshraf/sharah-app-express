


import mongoose from "mongoose";
const tokenScheme= new mongoose.Schema({
jti:{type:String,required:true,unique:true},
expiresIn:{type:Number,required:true},
userId:{type:mongoose.Schema.Types.ObjectId,ref:"Users",required:true}



},{ timestamps: true })
 


 const tokenModel = mongoose.models.Token || mongoose.model("Token", tokenScheme);

 export default tokenModel


tokenModel.syncIndexes();


