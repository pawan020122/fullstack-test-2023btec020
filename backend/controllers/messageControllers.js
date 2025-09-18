import Message from "../models/Message.js";
import nodemailer from "nodemailer";

export const sendMessage = async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const newMessage = new Message({ name, email, message });
    await newMessage.save();

   const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

 await transporter.sendMail({
     from: `"${name}" <${process.env.EMAIL_USER}>`,
     to: email,
 subject: "Message from Contact Form",
      text: message,
    });
    res.status(200).json({ success: true, message: "Email sent successfully!" } );

} catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error sending message" });
  }
};


