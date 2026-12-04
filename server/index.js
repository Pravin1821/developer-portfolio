import axios from "axios";
import cors from "cors";
import dns from "dns";
import dotenv from "dotenv";
import express from "express";
import fs from "fs";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";

dns.setDefaultResultOrder("ipv4first");
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

function escapeHtml(text = "") {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function generateEmailTemplate(name, email, userMessage) {
  return `
    <div style="font-family: Arial, sans-serif; color: #333; padding: 20px; background-color: #f4f4f4;">
      <div style="max-width: 600px; margin: auto; background-color: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);">
        <h2 style="color: #007BFF;">New Message Received</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <blockquote style="border-left: 4px solid #007BFF; padding-left: 10px; margin-left: 0;">
          ${escapeHtml(userMessage)}
        </blockquote>
        <p style="font-size: 12px; color: #888;">Click reply to respond to the sender.</p>
      </div>
    </div>
  `;
}

async function sendTelegramMessage(token, chatId, message) {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  try {
    const res = await axios.post(url, {
      text: message,
      chat_id: chatId,
    });
    return res.data.ok;
  } catch (error) {
    console.error(
      "Error sending Telegram message:",
      error.response?.data || error.message
    );
    return false;
  }
}

async function sendEmail({ name, email, message: userMessage }, plainText) {
  const emailAddress = process.env.EMAIL_ADDRESS;
  const gmailPasskey = process.env.GMAIL_PASSKEY;

  if (!emailAddress || !gmailPasskey) {
    return { ok: false, error: "Email credentials missing." };
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    connectionTimeout: 20000,
    greetingTimeout: 20000,
    socketTimeout: 20000,
    auth: {
      user: emailAddress,
      pass: gmailPasskey,
    },
  });

  const mailOptions = {
    from: "Portfolio",
    to: emailAddress,
    subject: `New Message From ${name}`,
    text: plainText,
    html: generateEmailTemplate(name, email, userMessage),
    replyTo: email,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { ok: true };
  } catch (error) {
    console.error("Error while sending email:", error.message);
    return { ok: false, error: error.message };
  }
}

app.get("/api/health", (_req, res) => {
  res.status(200).json({ ok: true, status: "healthy" });
});

app.post("/api/contact", async (req, res) => {
  console.log("[contact] POST /api/contact received");
  try {
    const { name, email, message: userMessage } = req.body || {};

    if (!name || !email || !userMessage) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required.",
      });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    const hasEmailConfig =
      Boolean(process.env.EMAIL_ADDRESS) && Boolean(process.env.GMAIL_PASSKEY);
    const hasTelegramConfig = Boolean(token) && Boolean(chatId);

    if (!hasEmailConfig && !hasTelegramConfig) {
      return res.status(400).json({
        success: false,
        message: "Contact delivery credentials are not configured.",
      });
    }

    const textMessage = `New message from ${name}\n\nEmail: ${email}\n\nMessage:\n\n${userMessage}\n`;

    const [telegramSuccess, emailResult] = await Promise.all([
      hasTelegramConfig
        ? sendTelegramMessage(token, chatId, textMessage)
        : Promise.resolve(false),
      hasEmailConfig
        ? sendEmail({ name, email, message: userMessage }, textMessage)
        : Promise.resolve({ ok: false }),
    ]);

    if (telegramSuccess || emailResult.ok) {
      return res.status(200).json({
        success: true,
        message: "Message sent successfully!",
      });
    }

    return res.status(500).json({
      success: false,
      message: emailResult.error
        ? `Email failed: ${emailResult.error}`
        : "Failed to send message.",
    });
  } catch (error) {
    console.error("API Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error occurred.",
    });
  }
});

const distPath = path.resolve(__dirname, "..", "dist");
const indexHtmlPath = path.join(distPath, "index.html");

if (fs.existsSync(indexHtmlPath)) {
  app.use(express.static(distPath));
  app.get("*", (_req, res) => {
    res.sendFile(indexHtmlPath);
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
