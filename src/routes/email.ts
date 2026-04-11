import { Router, Request, Response } from 'express';
import { sendEmails } from '../services/mailer';
import {
  SendEmailRequest,
  SendEmailSuccessResponse,
  SendEmailFailureResponse,
  ApiErrorResponse,
  SendOTPRequest,
} from '../types';
import { generateOtpEmail } from '../utils/otp';
const router = Router();
const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

router.post(
  '/send-email',
  async (
    req: Request<{}, SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse, SendEmailRequest>,
    res: Response<SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse>,
  ): Promise<void> => {
    try {
      const { to, subject, html, text } = req.body;
      if (!Array.isArray(to) || to.length === 0) {
        res.status(400).json({
          success: false,
          error: '"to" must be a non-empty array of email addresses',
        });
        return;
      }
      const invalidEmails = to.filter((email) => !isValidEmail(email));
      if (invalidEmails.length > 0) {
        res.status(400).json({
          success: false,
          error: `Invalid email address(es): ${invalidEmails.join(', ')}`,
        });
        return;
      }
      if (!subject || typeof subject !== 'string' || subject.trim().length === 0) {
        res.status(400).json({
          success: false,
          error: '"subject" is required and must be a non-empty string',
        });
        return;
      }
      if (!html && !text) {
        res.status(400).json({
          success: false,
          error: 'At least one of "html" or "text" must be provided',
        });
        return;
      }
      const { sent, failed, errors } = await sendEmails({ to, subject, html, text });
      if (failed === 0) {
        res.status(200).json({ success: true, sent });
        return;
      }
      const status = sent > 0 ? 207 : 500;
      res.status(status).json({
        success: false,
        sent,
        failed,
        errors,
      });
    } catch (err) {
      console.error('🔥  Unhandled error in /send-email:', err);
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      });
    }
  },
);

router.post(
  '/send-otp',
  async (
    req: Request<{}, SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse, SendOTPRequest>,
    res: Response<SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse>,
  ): Promise<void> => {
    try {
      const { to, otp } = req.body;

      if (!to || !isValidEmail(to)) {
        res.status(400).json({
          success: false,
          error: 'Valid "to" email address is required',
        });
        return;
      }

      if (!otp) {
        res.status(400).json({
          success: false,
          error: '"otp" is required',
        });
        return;
      }

      const html = generateOtpEmail(otp.toString());
      const subject = `Your Verification Code for Equaly`;

      const { sent, failed, errors } = await sendEmails({ to: [to], subject, html });

      if (failed === 0) {
        res.status(200).json({ success: true, sent });
        return;
      }

      const status = sent > 0 ? 207 : 500;
      res.status(status).json({
        success: false,
        sent,
        failed,
        errors,
      });
    } catch (err) {
      console.error('🔥  Unhandled error in /send-otp:', err);
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      });
    }
  },
);

export default router;
