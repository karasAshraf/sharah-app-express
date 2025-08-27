
import mongoose from "mongoose";
export const genderEnum = { male: "male", female: "female" };
export const roleEnum={user:"user",admin:"admin"}
export const providerEnum ={system:"system",google:"google"}
const usersSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minLength: 2,
    maxLength: 20
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  confirmEmail: {
    type: Boolean,
    default: false
  },
  provider:{type:String,enum:Object.values(providerEnum),
    default:providerEnum.system
  },
  picture:String,
  otpdpasword:String,
  confirmEmailotp: String,
  forgetpasswordOtp:String,
  coverImages:[String],
  puctureCloud:{secure_url:String,public_id:String},
  coverCloud:[{secure_url:String,public_id:String}],
  password: {
    type: String,
    required: function(){

      return this.provider===providerEnum.system?true:false
    }
  },
  phone: {
    type: String,
    required: function(){
return this.provider===providerEnum.system?true:false

    }
  },
  age: {
    type: Number,
    min: 18,
    max: 60
  },
  gender: {
    type: String,
    enum: { 
      values: Object.values(genderEnum),
      message: `gender must be one of: ${Object.values(genderEnum)}`
    },
    default: genderEnum.male
  } ,
  role:{
    type:String,
    enum:Object.values(roleEnum),
    default:roleEnum.user
  },
  deleteAt:Date,
  deleteBy:{type:mongoose.Schema.Types.ObjectId,ref:"user"},

  restorAt:Date,
  restorBy:{type:mongoose.Schema.Types.ObjectId,ref:"user"},
  
  changeCredentialsTime:Date

}, { timestamps: true })

usersSchema.virtual("Message", {
  localField: "_id",
  foreignField: "receiverId",
  ref: "Message"
});

usersSchema.set("toObject", { virtuals: true });
usersSchema.set("toJSON", { virtuals: true });

export const usersModel = mongoose.models.user || mongoose.model("user", usersSchema);

usersModel.syncIndexes();

