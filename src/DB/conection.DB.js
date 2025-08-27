
import mongoose from "mongoose";



const connectDB =async()=>{
try {
   
  const result =await mongoose.connect(process.env.DB)
   console.log("DB connect DB");
   


} catch (error) 
{
    console.log("fail connect DB",error);
    
}


}
export default connectDB