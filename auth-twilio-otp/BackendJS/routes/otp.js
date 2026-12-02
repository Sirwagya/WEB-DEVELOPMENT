import express from 'express'
import twilio from "./twilio.js"

let router = express.Router();

router.post('/send-otp', async  (req, res)=>{
    try {
        await twilio();
        res.status(200).send("OTP sent successfully");
    }
    catch {
        res.status(500);
    }
});

export default router ; 