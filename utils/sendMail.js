const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
    host:"smtp.gmail.com",
    port:587,
    secure:false,
    family: 4,
    auth:{
        user:process.env.EMAIL,
        pass:process.env.EMAIL_PASSWORD
    },
    connectionTimeout: 10000,
})
// Add here
transporter.verify((err, success) => {
  if (err) {
    console.log("SMTP Error:", err);
  } else {
    console.log("SMTP Ready");
  }
});
const sendMail = async(to,subject,text)=>{
  try{
    console.log(process.env.EMAIL)
    console.log(process.env.EMAIL_PASSWORD)
    const info = await transporter.sendMail({
        from:process.env.EMAIL,
        to,
        subject,
        text
    })
     console.log("✅ Email sent:", info.messageId);

     return info;
  }catch(err){
    console.log("❌ Email sending failed:", err);
  }
}

module.exports=sendMail;