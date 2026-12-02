import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = accountSid && authToken ? twilio(accountSid, authToken) : null;

const createMessage = async (to = process.env.TWILIO_TO_NUMBER) => {
  if (!client) {
    throw new Error(
      "Missing TWILIO_ACCOUNT_SID or TWILIO_AUTH_TOKEN environment variables",
    );
  }

  const message = await client.messages.create({
    body: "sms_2fa",
    from: process.env.TWILIO_FROM_NUMBER,
    to,
  });

  console.log(message.sid);
};

export default createMessage;
