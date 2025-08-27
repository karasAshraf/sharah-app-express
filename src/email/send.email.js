
 import nodemailer from "nodemailer"
export  async function sendEmail({ from=  "karasashrfyqwb367@gmail.com"
,  to=""
, cc=""
,bcc=""
, subject="karas asherf",
text=""
,html=""
,attachments=[] 
}={}) {
   // Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
service:"gmail",
  auth: {
    user: process.env.EMAIL_SEND,
    pass:process.env.PASSWORD,
  },
});


// Wrap in an async IIFE so we can use await.
(async () => {
  const info = await transporter.sendMail({
    from:  `karas asherf yecbe < ${from}  >`,
   to, cc,bcc, subject,text,html,attachments 
  });

console.log("send email",info.messageId);

})();
 
}