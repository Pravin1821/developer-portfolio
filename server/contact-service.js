import axios from "axios";
import nodemailer from "nodemailer";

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

async function sendEmailViaResend({ name, email, message: userMessage }) {
  const resendApiKey = process.env.RESEND_API_KEY;
  const emailAddress = process.env.EMAIL_ADDRESS;

  if (!resendApiKey || !emailAddress) {
    return { ok: false, error: "Resend credentials missing." };
  }

  try {
    await axios.post(
      "https://api.resend.com/emails",
      {
        from: process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>",
        to: [emailAddress],
        reply_to: email,
        subject: `New Message From ${name}`,
        html: generateEmailTemplate(name, email, userMessage),
      },
      {
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        timeout: 10000,
      }
    );
    return { ok: true };
  } catch (error) {
    const detail = error.response?.data?.message || error.message;
    console.error("Error sending email via Resend:", detail);
    return { ok: false, error: detail };
  }
}

async function sendEmailViaSmtp({ name, email, message: userMessage }, plainText) {
  const emailAddress = process.env.EMAIL_ADDRESS;
  const gmailPasskey = process.env.GMAIL_PASSKEY;

  if (!emailAddress || !gmailPasskey) {
    return { ok: false, error: "Email credentials missing." };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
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

export async function processContactRequest(payload) {
  const { name, email, message: userMessage } = payload || {};

  if (!name || !email || !userMessage) {
    return {
      status: 400,
      body: {
        success: false,
        message: "Name, email, and message are required.",
      },
    };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const hasResendConfig =
    Boolean(process.env.RESEND_API_KEY) && Boolean(process.env.EMAIL_ADDRESS);
  const hasSmtpConfig =
    Boolean(process.env.EMAIL_ADDRESS) && Boolean(process.env.GMAIL_PASSKEY);
  const hasTelegramConfig = Boolean(token) && Boolean(chatId);

  if (!hasResendConfig && !hasSmtpConfig && !hasTelegramConfig) {
    return {
      status: 400,
      body: {
        success: false,
        message: "Contact delivery credentials are not configured.",
      },
    };
  }

  const textMessage = `New message from ${name}\n\nEmail: ${email}\n\nMessage:\n\n${userMessage}\n`;

  const emailSender = hasResendConfig
    ? sendEmailViaResend({ name, email, message: userMessage })
    : hasSmtpConfig
      ? sendEmailViaSmtp({ name, email, message: userMessage }, textMessage)
      : Promise.resolve({ ok: false });

  const [telegramSuccess, emailResult] = await Promise.all([
    hasTelegramConfig
      ? sendTelegramMessage(token, chatId, textMessage)
      : Promise.resolve(false),
    emailSender,
  ]);

  if (telegramSuccess || emailResult.ok) {
    return {
      status: 200,
      body: {
        success: true,
        message: "Message sent successfully!",
      },
    };
  }

  return {
    status: 500,
    body: {
      success: false,
      message: emailResult.error
        ? `Email failed: ${emailResult.error}`
        : "Failed to send message.",
    },
  };
}
