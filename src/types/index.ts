export interface SendEmailRequest {
  to: string[];
  subject: string;
  html?: string;
  text?: string;
}
export interface SendOTPRequest {
  to: string;
  otp: number;
}
export interface SendEmailSuccessResponse {
  success: true;
  sent: number;
}
export interface SendEmailFailureResponse {
  success: false;
  sent: number;
  failed: number;
  errors: EmailError[];
}
export type SendEmailResponse = SendEmailSuccessResponse | SendEmailFailureResponse;
export interface EmailError {
  recipient: string;
  error: string;
}
export interface MailerResult {
  sent: number;
  failed: number;
  errors: EmailError[];
}
export interface HealthResponse {
  status: string;
  service: string;
  timestamp: string;
}
export interface ApiErrorResponse {
  success: false;
  error: string;
}
