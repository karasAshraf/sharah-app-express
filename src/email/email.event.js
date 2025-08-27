import {EventEmitter} from "node:events"
import { sendEmail } from "../email/send.email.js"
import { verfyemailtempla } from "../email/verfy.templet.js";

export const emailEvent = new EventEmitter()
emailEvent.on("confirEmail", async (data) => {
    try {
        await sendEmail({
            to: data.to,
            subject: data.subject || "confirmEmail",
            
            html: verfyemailtempla({ otp: data.otp, link: data.link })
        });          

    } catch (error) {
        console.log("fail the confirmemail",error);
    }
});


emailEvent.on("sendforgotpassword", async (data) => {
    try {
        await sendEmail({
            to: data.to,
            subject: data.subject || "forgotpassword",
            
            html: verfyemailtempla({ otp: data.otp,title:data.title ,link: data.link })
        });          

    } catch (error) {
        console.log("fail the forgotpassword",error);
    }
});
