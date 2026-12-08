import OpenAI from "openai";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "Backend chưa được cấu hình OPENAI_API_KEY." });
    }
    const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const safeMessages = messages.slice(-30)
      .filter(m => ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .map(m => ({ role: m.role, content: m.content.slice(0, 8000) }));
    if (!safeMessages.length) return res.status(400).json({ error: "Chưa có tin nhắn." });

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: "Bạn là ANHDEPZAI AI, trợ lý hữu ích. Trả lời bằng tiếng Việt khi người dùng viết tiếng Việt. Trình bày rõ ràng, trung thực; nếu không biết thì nói rõ.",
      input: safeMessages
    });
    return res.status(200).json({ reply: result.output_text || "AI chưa tạo được câu trả lời." });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({ error: "Máy chủ AI gặp lỗi. Kiểm tra model và cấu hình API." });
  }
}
