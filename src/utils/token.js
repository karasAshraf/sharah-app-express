import jwt from "jsonwebtoken"
import { roleEnum } from "../DB/model/Users.model.js";

import { nanoid } from "nanoid";

export const logoutEnum={signoutfromAll:"signfromAll",signout:"sigout",steylogned:"steylogend"}

export const generateToken =({payload,signature,options}={})=>{
return jwt.sign(
 payload, 
signature,
  options
);

}

export const verifytoken =async({token,signature}={})=>{

  return  jwt.verify(token , signature)
}


export function generateUserTokens(user) {
  const jwtid = nanoid();
  
  const tokenSecrets = {
    [roleEnum.user]: {
      access: process.env.ACCESS_TOKEN_USER,
      refresh: process.env.REFRESH_TOKEN_USER,
    },
    [roleEnum.admin]: {
      access: process.env.ACCESS_TOKEN_ADMIN,
      refresh: process.env.REFRESH_TOKEN_ADMIN,
    },
  };
  
  const tokenExpiry = { access:60*60,refresh: "1y" };
  const role = user.role;

  const access_token = generateToken({
    payload: { _id: user._id, role },
    signature: tokenSecrets[role]?.access || tokenSecrets[roleEnum.user].access,
    options: { expiresIn: tokenExpiry.access, jwtid },
  });

  const refresh_token = generateToken({
    payload: { _id: user._id },
    signature: tokenSecrets[role]?.refresh || tokenSecrets[roleEnum.user].refresh,
    options: { expiresIn: tokenExpiry.refresh, jwtid },
  });

const tokens = { access_token, refresh_token };
  return tokens ;
}
