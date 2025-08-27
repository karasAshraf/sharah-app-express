import * as dotenv from "dotenv";
import path from "node:path";

import { v2 as cloudinary } from "cloudinary";

dotenv.config({ path: path.resolve("./src/config/.env") });


export const  cloud =()=>{

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
  secure: true,
});


return cloudinary

}
export const upload = (filePath, folder) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      filePath,
      { folder },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
  });
};


export const uploads = async ({ file = {}, path = "general" } = {}) => {
  if (!file.path) {
    throw new Error("File path is required");
  }

  const result = await cloud().uploader.upload(file.path, {
    folder: `${process.env.APPLICATION_NAME}/${path}`
  });

  return result; //mahame 
};



export const destroy = async ({public_id=""} = {}) => {

  const result = cloud().uploader.destroy(public_id)


  return result; //mahame 
};




export const uploadfiles = async ({ files = [], path = "general" } = {}) => {

  const attachments = [];

  for (const file of files) {
    const { secure_url, public_id } = await upload(file.path, path);
    attachments.push({ secure_url, public_id });
  }
    return attachments;
}


export const deleteResourses = async ({public_id=[],
  options={ type:"upload",
    resource_type:"image"}} = {}) => {

   return await cloud().api.delete_resources(public_id, options)

 //mahame 
};

export const deletefilderByPrefix = async({prefix=""}={})=>{
 

   return await cloud().api.delete_resources_by_prefix(`${process.env.APPLICATION_NAME}/${prefix}`)

};