
import CryptoJS from "crypto-js"

export const encryption =async ({palinTaxe, securet  }={})=>{
return CryptoJS.AES.encrypt(palinTaxe, securet ).toString()
} 

export const  decrypt = ({ cipherText, secretKey} = {}) => {
  if (!cipherText) return null; // لو النص مش موجود
  if (!secretKey) throw new Error("Secret key is required");

  const bytes = CryptoJS.AES.decrypt(cipherText,secretKey);
  return bytes.toString(CryptoJS.enc.Utf8);
};