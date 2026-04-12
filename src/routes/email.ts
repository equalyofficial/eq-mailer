import { Router, Request, Response } from 'express';
import { sendEmails } from '../services/mailer';
import {
  SendEmailSuccessResponse,
  SendEmailFailureResponse,
  ApiErrorResponse,
  SendOTPRequest,
  SendWelcomeRequest,
  SendLoginRequest,
  SendPasswordResetRequest,
} from '../types';
import { generateOtpEmail, generateWelcomeEmail, generateLoginEmail, generatePasswordResetEmail } from '../utils/otp';

const router = Router();
const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

router.post(
  '/1',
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
      console.error('🔥  Unhandled error in /1:', err);
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      });
    }
  },
);

router.post(
  '/2',
  async (
    req: Request<{}, SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse, SendWelcomeRequest>,
    res: Response<SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse>,
  ): Promise<void> => {
    try {
      const { to, name } = req.body;

      if (!to || !isValidEmail(to)) {
        res.status(400).json({
          success: false,
          error: 'Valid "to" email address is required',
        });
        return;
      }

      if (!name) {
        res.status(400).json({
          success: false,
          error: '"name" is required',
        });
        return;
      }

      const html = generateWelcomeEmail(name);
      const subject = `Welcome to Equaly, ${name}!`;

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
      console.error('🔥  Unhandled error in /2:', err);
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      });
    }
  },
);

router.post(
  '/3',
  async (
    req: Request<{}, SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse, SendLoginRequest>,
    res: Response<SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse>,
  ): Promise<void> => {
    try {
      const { to, device, location } = req.body;

      if (!to || !isValidEmail(to)) {
        res.status(400).json({
          success: false,
          error: 'Valid "to" email address is required',
        });
        return;
      }

      if (!device || !location) {
        res.status(400).json({
          success: false,
          error: '"device" and "location" are required',
        });
        return;
      }

      const html = generateLoginEmail(device, location);
      const subject = `New login to your Equaly account`;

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
      console.error('🔥  Unhandled error in /3:', err);
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      });
    }
  },
);

router.post(
  '/4',
  async (
    req: Request<{}, SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse, SendPasswordResetRequest>,
    res: Response<SendEmailSuccessResponse | SendEmailFailureResponse | ApiErrorResponse>,
  ): Promise<void> => {
    try {
      const { to, link } = req.body;

      if (!to || !isValidEmail(to)) {
        res.status(400).json({
          success: false,
          error: 'Valid "to" email address is required',
        });
        return;
      }

      if (!link) {
        res.status(400).json({
          success: false,
          error: '"link" is required',
        });
        return;
      }

      const html = generatePasswordResetEmail(link);
      const subject = `Reset your Equaly password`;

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
      console.error('🔥  Unhandled error in /4:', err);
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      });
    }
  },
);

export default router;
