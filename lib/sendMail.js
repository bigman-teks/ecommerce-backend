const nodemailer = require("nodemailer")
const crypto = require("crypto")

export const generateToken = () =>{
  return{
    otp: math.floor(10000 + math.radom() * 90000).toString(),
    otpInvalid: new Date() + 20 * 60 * 1000
  }

}
