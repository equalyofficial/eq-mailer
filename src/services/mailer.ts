import nodemailer from 'nodemailer';
import { SendEmailRequest, MailerResult } from '../types';
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
export const verifyTransporter = async (): Promise<void> => {
  try {
    await transporter.verify();
    console.log('✅  SMTP transporter verified — ready to send emails');
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('❌  SMTP verification failed:', message);
    process.exit(1);
  }
};
export const sendEmails = async ({
  to,
  subject,
  html,
  text,
}: SendEmailRequest): Promise<MailerResult> => {
  const results = await Promise.allSettled(
    to.map((recipient) => {
      const mailOptions = {
        from: '"Equaly Auth" <no-reply@equaly.dev>',
        to: recipient,
        subject,
        ...(html && { html }),
        ...(text && { text }),
      };
      return transporter.sendMail(mailOptions);
    }),
  );
  let sent = 0;
  let failed = 0;
  const errors: MailerResult['errors'] = [];
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      sent++;
      console.log(`📧  Email sent to ${to[index]}  (messageId: ${result.value.messageId})`);
    } else {
      failed++;
      const errMsg = result.reason instanceof Error ? result.reason.message : 'Unknown error';
      errors.push({ recipient: to[index], error: errMsg });
      console.error(`⚠️  Failed to send to ${to[index]}: ${errMsg}`);
    }
  });
  return { sent, failed, errors };
};
