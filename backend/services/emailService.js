/**
 * =====================================================
 * EMAIL SERVICE
 * Sends contact form messages to portfolio owner's email
 * Uses Nodemailer with Gmail SMTP
 * =====================================================
 */

const nodemailer = require('nodemailer');

/**
 * Creates a Nodemailer transporter using Gmail SMTP.
 * Requires GMAIL_USER and GMAIL_APP_PASSWORD in .env
 */
const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,       // Your Gmail address
            pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password (NOT your real password)
        },
    });
};

/**
 * Sends a contact form email to the portfolio owner.
 *
 * Flow:
 *  - FROM:     your Gmail (GMAIL_USER) — the sending server
 *  - TO:       your Gmail (GMAIL_USER) — you receive it
 *  - Reply-To: the visitor's email — so you can reply directly to THEM
 *  - Subject:  their subject line, prefixed with [Portfolio Contact]
 *
 * @param {Object} params
 * @param {string} params.name     - Visitor's name
 * @param {string} params.email    - Visitor's email (used as Reply-To)
 * @param {string} params.subject  - Message subject
 * @param {string} params.message  - Message body
 */
const sendContactEmail = async ({ name, email, subject, message }) => {
    const transporter = createTransporter();

    // Verify transporter config before sending (catches wrong credentials early)
    await transporter.verify();

    const ownerEmail = process.env.GMAIL_USER;
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const mailOptions = {
        from: `"Portfolio Contact" <${ownerEmail}>`,
        to: ownerEmail,
        replyTo: `"${name}" <${email}>`,
        subject: `[Portfolio Contact] ${subject}`,
        // Plain text fallback
        text: `
New message from your Portfolio contact form!
=============================================

From:      ${name}
Email:     ${email}
Subject:   ${subject}
Sent at:   ${timestamp} IST

--- Message ---
${message}
--- End of Message ---

-----
Reply directly to this email to respond to ${name}.
        `.trim(),
        // Rich HTML version
        html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Portfolio Message</title>
</head>
<body style="margin:0;padding:0;background-color:#0f172a;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0f172a;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#1e293b;border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.5);">
          
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#6366f1,#8b5cf6,#a78bfa);padding:32px 40px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:700;letter-spacing:-0.5px;">
                ✉️ New Portfolio Message
              </h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">
                Someone reached out via your portfolio contact form
              </p>
            </td>
          </tr>

          <!-- Sender Info -->
          <tr>
            <td style="padding:32px 40px 0;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="50%" style="padding-right:12px;">
                    <div style="background:#0f172a;border-radius:10px;padding:16px 20px;border-left:3px solid #6366f1;">
                      <p style="margin:0 0 4px;color:#94a3b8;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;">From</p>
                      <p style="margin:0;color:#f1f5f9;font-size:15px;font-weight:600;">${name}</p>
                    </div>
                  </td>
                  <td width="50%" style="padding-left:12px;">
                    <div style="background:#0f172a;border-radius:10px;padding:16px 20px;border-left:3px solid #8b5cf6;">
                      <p style="margin:0 0 4px;color:#94a3b8;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;">Reply To</p>
                      <p style="margin:0;color:#a78bfa;font-size:14px;font-weight:500;">
                        <a href="mailto:${email}" style="color:#a78bfa;text-decoration:none;">${email}</a>
                      </p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Subject -->
          <tr>
            <td style="padding:16px 40px 0;">
              <div style="background:#0f172a;border-radius:10px;padding:16px 20px;border-left:3px solid #f59e0b;">
                <p style="margin:0 0 4px;color:#94a3b8;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;">Subject</p>
                <p style="margin:0;color:#fbbf24;font-size:15px;font-weight:600;">${subject}</p>
              </div>
            </td>
          </tr>

          <!-- Message Body -->
          <tr>
            <td style="padding:16px 40px 0;">
              <div style="background:#0f172a;border-radius:10px;padding:24px;">
                <p style="margin:0 0 12px;color:#94a3b8;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;">Message</p>
                <p style="margin:0;color:#cbd5e1;font-size:15px;line-height:1.8;white-space:pre-wrap;">${message.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
              </div>
            </td>
          </tr>

          <!-- Timestamp -->
          <tr>
            <td style="padding:16px 40px 0;">
              <p style="margin:0;color:#475569;font-size:12px;text-align:center;">
                🕐 Received on <strong style="color:#64748b;">${timestamp} IST</strong>
              </p>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td style="padding:24px 40px 32px;text-align:center;">
              <a href="mailto:${email}?subject=Re: ${encodeURIComponent(subject)}"
                 style="display:inline-block;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:50px;font-size:15px;font-weight:600;letter-spacing:0.3px;">
                ↩ Reply to ${name}
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#0f172a;padding:20px 40px;text-align:center;border-top:1px solid #1e293b;">
              <p style="margin:0;color:#334155;font-size:12px;">
                This email was sent from <strong style="color:#475569;">Prayas Mazumder's Portfolio</strong> contact form.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
        `.trim(),
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully! Message ID:', info.messageId);
    return info;
};

module.exports = { sendContactEmail };
