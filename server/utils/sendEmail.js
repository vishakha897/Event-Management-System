const nodemailer = require('nodemailer') ;
 
 
const transporter = nodemailer.createTransport({
host :"smtp.gmail.com",
port : 587 ,
 secure: false,
auth : {
    user : 'vishakhashar15@gmail.com' ,
    pass: 'yeaq qjru qqfc dgtw'
}
})
 
module.exports = transporter ;
 