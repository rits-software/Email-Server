import { Request, Response } from "express";
import { createTransporter } from "../config/emailConfig";

export const sendContactMessage = async (req: Request, res: Response) => {
  const { name, email, phone, message, projectKey } = req.body;

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ success: false, message: "Missing required fields" });
  }

  try {
    const transporter = createTransporter(projectKey);
    const senderEmail = process.env[`${projectKey.toUpperCase()}_EMAIL`];
    await transporter.sendMail({
      from: email,
      to: senderEmail,
      replyTo: email,
      subject: `Contact Form Submission from ${projectKey}`,
      text: `Name: ${name}\nPhone: ${phone}\nMessage: ${message}`,
    });

    res.json({ success: true, message: "Email sent successfully" });
  } catch (err: any) {
    console.error(err);
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to send email",
        error: err.message,
      });
  }
};
