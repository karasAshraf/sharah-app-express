import { Router  } from "express";
import *as authService from "./auth.service.js";
import { validate } from "../../middleware/validation.middileware.js";
import { signupSchema,loginSchema,sendfrogtpassword,verfyfrogtpassword,resetfrogtpassword} from "./validation.auth.js";
const router =Router(
    {
        caseSensitive:true,
        strict:true
    }
)
router.post("/signup/gmail",authService.signupWithGmail)

router.post("/login/gmail",authService.loginWithGmail)


router.post("/signup",validate(signupSchema),authService.signup)

router.patch("/confirm",authService.confirmtionEmail)

router.post("/login",validate(loginSchema),authService.login)


router.patch("/send-forgetpassword",validate(sendfrogtpassword),
authService.forgetpassword)


router.patch("/verfy-forgetpassword",validate(verfyfrogtpassword),
authService.verfyfrogtpassword)

router.patch("/reset-forgetpassword",validate(resetfrogtpassword),
authService.resetfrogtpassword)



export default router 