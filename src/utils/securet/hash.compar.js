
import bcrypt from "bcryptjs"

export const hashing =async({plainTaxt,SALT_ROUNTS=process.env.SALT_ROUNTS}={})=>{
return  bcrypt.hashSync(plainTaxt, +SALT_ROUNTS)

}

export const compar=async({plainTaxt,cipherTaxt}={})=>{
return  bcrypt.compare(plainTaxt, cipherTaxt)

}