import { Router  } from "express";
import { authencation } from "../../middleware/authection.middlaware.js";
import *as usersService from "./user.service.js";
import { authorization } from "../../middleware/authoriztion.middleware.js";
import { roleEnum, usersModel } from "../../DB/model/Users.model.js";
import { validate } from "../../middleware/validation.middileware.js";
import { shareProfile,updateBesicInfo,converImage
    ,frezeUserTheadmin,rostoraCcount,deleteACcount,updatepassword,logout} from "./user.validation.js";

import { endpoint } from "./user.authoriztion.js";
import { fileVaildation, loacalFileUploads } from "../../utils/multer/locel.multer.js";
import { coludFileuploads  } from "../../utils/multer/cloud.multer.js";
const router =Router(
    {caseSensitive:true,
        strict:true
    }
)
router.post("/logout",authencation ,validate(logout),usersService.logout)

router.get("/",authencation,authorization([roleEnum.user]),usersService.profile)

router.get("/:userId", validate(shareProfile),usersService.shareProfile)

router.patch("/updateBesicInfo",authencation,validate(updateBesicInfo),usersService.updateBesicInfo)

router.delete("{/:userId}/freze_accaunt",authencation,validate(frezeUserTheadmin),usersService.frezeaCcount)

router.patch("/:userId/rostor_accaunt",authencation,authorization(endpoint.restoreAccount)
,validate(rostoraCcount),usersService.rostoraCcount)

router.delete("/:userId/delete_accaunt",authencation,authorization(endpoint.deleteACcount)
,validate(deleteACcount),usersService.deleteACcount)

router.patch("/updatepassword",authencation,
validate(updatepassword),usersService.updatepassword)



router.patch("/profileImage",authencation,
loacalFileUploads({customPath:"User",validation:fileVaildation.image}).single("image")
,usersService.profileImage)


router.patch("/cover_images",authencation,
loacalFileUploads({customPath:"User",validation:fileVaildation.image}).array("images"),
validate(converImage),usersService.converProfileImage)


router.patch("/profileImageCloud",authencation,
coludFileuploads().single("image")
,usersService.profileImagecloudinary)

router.patch("/cover_ImageCloud",authencation,
coludFileuploads().single("image")
,usersService.coverImagecloudinary)


//{validation:fileCluodiVaildation.image}

export default router 


// loacalFileUploads({customPath:"User",validation:[fileVaildation.document[0],...fileVaildation.image]}).fields([
//     {name:"image",maxcount:1},
//     {name:"certification",maxcount:2}