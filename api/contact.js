import { processContactRequest } from "../server/contact-service.js";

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
    const result = await processContactRequest(req.body);
    return res.status(result.status).json(result.body);
  } catch (error) {
    console.error("API Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error occurred.",
    });
  }
}
