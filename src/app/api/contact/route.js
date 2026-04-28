export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, organization, interest, message } = body;

    if (!firstName || !lastName || !email || !interest || !message) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const text = `
🔔 *New Message from Website*

👤 *Name:* ${firstName} ${lastName}
📧 *Email:* ${email}
🏢 *Organization:* ${organization || "Not provided"}
💼 *Interested in:* ${interest}
💬 *Message:*
${message}
    `.trim();

    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text,
        parse_mode: "Markdown",
      }),
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error sending to Telegram:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}