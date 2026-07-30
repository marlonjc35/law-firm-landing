import nodemailer from "nodemailer";

export async function sendContactEmail(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_EMAIL } =
    process.env;

  // Fallback: log to console when SMTP is not configured (e.g. in development)
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.log("[Contact Form] SMTP not configured — logging message:");
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: `"Site Silva & Associados" <${SMTP_USER}>`,
    to: CONTACT_EMAIL || SMTP_USER,
    replyTo: data.email,
    subject: `Novo contato: ${data.subject || "Sem assunto"}`,
    text: [
      `Nome: ${data.name}`,
      `E-mail: ${data.email}`,
      data.phone ? `Telefone: ${data.phone}` : null,
      "",
      `Mensagem:`,
      data.message,
    ]
      .filter(Boolean)
      .join("\n"),
    html: `
      <h2>Novo contato pelo site</h2>
      <p><strong>Nome:</strong> ${data.name}</p>
      <p><strong>E-mail:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Telefone:</strong> ${data.phone}</p>` : ""}
      ${data.subject ? `<p><strong>Assunto:</strong> ${data.subject}</p>` : ""}
      <p><strong>Mensagem:</strong></p>
      <p>${data.message.replace(/\n/g, "<br>")}</p>
    `,
  });
}
