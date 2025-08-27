import { Router } from "express";
import { coludFileuploads } from "../../utils/multer/cloud.multer.js";
import { fileVaildation } from "../../utils/multer/locel.multer.js";
import *as messageSevice from "./message.service.js"
import { validate } from "../../middleware/validation.middileware.js";
import *as vaildationMassage from "../message/message.vaildtion.js"
import { authencation } from "../../middleware/authection.middlaware.js";
const router =Router()

router.post(
    "/:receiverId",
    coludFileuploads().array("attachments",2),
    validate(vaildationMassage.sendMessage),
messageSevice.sendMessage
)

router.post(
    "/:receiverId/sender",
    authencation,
    coludFileuploads().array("attachments",2),
    validate(vaildationMassage.sendMessage),
messageSevice.sendMessage
)
router.get("/",authencation,messageSevice.getMessage)

router.get(
    "/:id",validate(vaildationMassage.messageOne),authencation,messageSevice.getOneMessage
)


export default router