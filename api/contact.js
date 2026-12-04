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

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    const { name, email, message: userMessage } = req.body || {};

    if (!name || !email || !userMessage) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required.",
      });
    }

    const emailAddress = process.env.EMAIL_ADDRESS;
    const gmailPasskey = process.env.GMAIL_PASSKEY;

    if (!emailAddress || !gmailPasskey) {
      return res.status(400).json({
        success: false,
        message: "Contact delivery credentials are not configured.",
      });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      auth: {
        user: emailAddress,
        pass: gmailPasskey,
      },
    });

    await transporter.sendMail({
      from: "Portfolio",
      to: emailAddress,
      subject: `New Message From ${name}`,
      text: `New message from ${name}\n\nEmail: ${email}\n\nMessage:\n\n${userMessage}\n`,
      html: generateEmailTemplate(name, email, userMessage),
      replyTo: email,
    });

    return res.status(200).json({
      success: true,
      message: "Message sent successfully!",
    });
  } catch (error) {
    console.error("Error while sending email:", error.message);
    return res.status(500).json({
      success: false,
      message: `Email failed: ${error.message}`,
    });
  }
}
