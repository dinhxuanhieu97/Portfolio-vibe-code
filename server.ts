import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route
  app.post("/api/contact", async (req, res) => {
    const { name, email, phone, message } = req.body;

    // Optional validation for Vietnamese phone number
    if (phone) {
      // Normalize number by stripping spaces, dots, hyphens
      const cleanPhone = phone.replace(/[\s.-]/g, "");
      // Matches: optional leading 0, +84, 84; followed by mobile prefix 3, 5, 7, 8, 9; followed by 8 digits
      const vnPhoneRegex = /^(0|\+84|84)?(3|5|7|8|9)([0-9]{8})$/;
      if (!vnPhoneRegex.test(cleanPhone)) {
        return res.status(400).json({ error: "Số điện thoại không đúng định dạng nhà mạng Việt Nam" });
      }
    }

    const host = process.env.SMTP_HOST;
    const portStr = process.env.SMTP_PORT;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const receiver = process.env.CONTACT_RECEIVER_EMAIL || "dxhieu97@gmail.com";

    // If SMTP config is missing, execute a development console log simulation so the user is not blocked.
    if (!host || !portStr || !user || !pass || user.includes("your-email@gmail.com") || pass === "your-app-password") {
      console.log("\n================ [SMTP DEVELOPMENT SIMULATION] ================");
      console.log(`Họ tên:       ${name}`);
      console.log(`Email:        ${email}`);
      console.log(`Số điện thoại: ${phone || "Không cung cấp"}`);
      console.log(`Nội dung:     ${message}`);
      console.log("=================================================================\n");
      
      return res.json({ 
        success: true, 
        message: "Email đã được gửi thành công (Chế độ mô phỏng - Đã log kết quả ra terminal của server)." 
      });
    }

    try {
      const transporter = nodemailer.createTransport({
        host,
        port: parseInt(portStr),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user,
          pass,
        },
      });

      const mailOptions = {
        from: `"${name}" <${user}>`, // Use authenticating user to prevent SMTP sender rejection
        replyTo: email,
        to: receiver,
        subject: `[Dinh Hieu - AI Engineer Portfolio] Tin nhắn mới từ ${name}`,
        text: `Chi tiết liên hệ:\nTên: ${name}\nEmail: ${email}\nSố điện thoại: ${phone || "Không cung cấp"}\n\nLời nhắn:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; line-height: 1.6; max-width: 600px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #fafafa;">
            <h2 style="color: #10b981; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-top: 0;">Tin nhắn mới từ Dinh Hieu Portfolio</h2>
            <p style="margin: 8px 0;"><strong>Họ tên:</strong> ${name}</p>
            <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #10b981; text-decoration: none;">${email}</a></p>
            <p style="margin: 8px 0;"><strong>Số điện thoại:</strong> ${phone ? `<code style="background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-family: monospace;">${phone}</code>` : "<em style='color: #9ca3af;'>Không cung cấp</em>"}</p>
            <p style="margin: 20px 0 8px 0;"><strong>Nội dung lời nhắn:</strong></p>
            <div style="background-color: #ffffff; padding: 16px; border-radius: 8px; border-left: 4px solid #10b981; box-shadow: inset 0 1px 2px rgba(0,0,0,0.05); white-space: pre-wrap;">${message}</div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log(`[SMTP] Successfully sent contact email from ${name} to ${receiver}`);
      return res.json({ success: true, message: "Email đã được gửi thành công" });
    } catch (err: any) {
      console.error("[SMTP Error]", err);
      return res.status(500).json({ error: "Lỗi hệ thống khi gửi mail qua SMTP: " + err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
