export function generateOtpEmail(otp: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verification Code</title>
</head>
<body style="margin:0;padding:0;background-color:#F8F9FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F8F9FA;padding:50px 0;">
    <tr>
      <td align="center">
        <!-- Container -->
        <table width="100%" max-width="480px" cellpadding="0" cellspacing="0" border="0"
          style="background-color:#FFFFFF;border-radius:24px;padding:40px;text-align:center;border:1px solid #E5E7EB;max-width:480px;margin:auto;box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
          
          <!-- Logo & Brand Name -->
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <img src="https://api.equaly.dev/icon.png" alt="Equaly Logo" width="64"
                style="display:block;margin:auto;border:none;outline:none;text-decoration:none;border-radius:14px;" />
              <div style="margin-top:16px;font-size:20px;font-weight:700;color:#111827;letter-spacing:-0.4px;">
                Equaly
              </div>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td align="center" style="font-size:32px;font-weight:800;padding-bottom:12px;color:#111827;letter-spacing:-0.03em;line-height:1.1;">
              Verify your <br/><span style="color:#7C95FF;">identity</span>
            </td>
          </tr>

          <!-- Subtitle -->
          <tr>
            <td align="center" style="font-size:14px;color:#6B7280;padding-bottom:32px;line-height:1.6;max-width:300px;margin:auto;">
              Please use the security code below to complete your sign-in process. This code will expire in 10 minutes.
            </td>
          </tr>

          <!-- OTP Box -->
          <tr>
            <td align="center" style="padding-bottom:24px;">
              <div style="
                display:inline-block;
                background-color:#F3F4F6;
                padding:20px 32px;
                border-radius:16px;
                font-size:40px;
                letter-spacing:10px;
                font-weight:800;
                color:#111827;
                border:1px solid #D1D5DB;
              ">
                ${otp}
              </div>
            </td>
          </tr>

          <!-- Copy Instructions -->
          <tr>
            <td align="center" style="padding-bottom:40px;">
              <div style="font-size:12px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.1em;font-weight:600;">
                Click to copy code
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="font-size:12px;color:#9CA3AF;border-top:1px solid #F3F4F6;padding-top:24px;line-height:1.5;">
              If you didn’t attempt to sign in to Equaly, someone else may be trying to access your account. Please ignore this email or contact support.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

export function generateWelcomeEmail(name: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to Equaly</title>
</head>
<body style="margin:0;padding:0;background-color:#F8F9FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F8F9FA;padding:50px 0;">
    <tr>
      <td align="center">
        <table width="100%" max-width="480px" cellpadding="0" cellspacing="0" border="0"
          style="background-color:#FFFFFF;border-radius:24px;padding:40px;text-align:center;border:1px solid #E5E7EB;max-width:480px;margin:auto;box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <img src="https://api.equaly.dev/icon.png" alt="Equaly Logo" width="64"
                style="display:block;margin:auto;border:none;outline:none;text-decoration:none;border-radius:14px;" />
              <div style="margin-top:16px;font-size:20px;font-weight:700;color:#111827;letter-spacing:-0.4px;">
                Equaly
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:32px;font-weight:800;padding-bottom:12px;color:#111827;letter-spacing:-0.03em;line-height:1.1;">
              Welcome, <br/><span style="color:#7C95FF;">${name}!</span>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:14px;color:#6B7280;padding-bottom:40px;line-height:1.6;max-width:320px;margin:auto;">
              We're thrilled to have you on board. Equaly is here to help you split expenses with absolute clarity.
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-bottom:40px;">
              <a href="https://app.equaly.dev" style="display:inline-block;padding:14px 32px;background-color:#111827;color:#FFFFFF;text-decoration:none;border-radius:12px;font-size:15px;font-weight:700;letter-spacing:-0.01em;">Open Dashboard</a>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:12px;color:#9CA3AF;border-top:1px solid #F3F4F6;padding-top:24px;line-height:1.5;">
              If you have any questions, feel free to contact support.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

export function generateLoginEmail(device: string, location: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Login Detected</title>
</head>
<body style="margin:0;padding:0;background-color:#F8F9FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F8F9FA;padding:50px 0;">
    <tr>
      <td align="center">
        <table width="100%" max-width="480px" cellpadding="0" cellspacing="0" border="0"
          style="background-color:#FFFFFF;border-radius:24px;padding:40px;text-align:center;border:1px solid #E5E7EB;max-width:480px;margin:auto;box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <img src="https://api.equaly.dev/icon.png" alt="Equaly Logo" width="64"
                style="display:block;margin:auto;border:none;outline:none;text-decoration:none;border-radius:14px;" />
              <div style="margin-top:16px;font-size:20px;font-weight:700;color:#111827;letter-spacing:-0.4px;">
                Equaly
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:32px;font-weight:800;padding-bottom:12px;color:#111827;letter-spacing:-0.03em;line-height:1.1;">
              New login <br/><span style="color:#7C95FF;">detected</span>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:14px;color:#6B7280;padding-bottom:32px;line-height:1.6;">
              Your account was just signed in from a new device.
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <table width="100%" style="background-color:#F9FAFB;border-radius:16px;border:1px solid #E5E7EB;padding:20px;">
                <tr>
                  <td align="left" style="font-size:11px;color:#9CA3AF;padding-bottom:4px;text-transform:uppercase;letter-spacing:0.1em;font-weight:700;">Device</td>
                </tr>
                <tr>
                  <td align="left" style="font-size:15px;color:#111827;padding-bottom:16px;font-weight:600;">${device}</td>
                </tr>
                <tr>
                  <td align="left" style="font-size:11px;color:#9CA3AF;padding-bottom:4px;text-transform:uppercase;letter-spacing:0.1em;font-weight:700;">Location</td>
                </tr>
                <tr>
                  <td align="left" style="font-size:15px;color:#111827;font-weight:600;">${location}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:12px;color:#9CA3AF;border-top:1px solid #F3F4F6;padding-top:24px;line-height:1.5;">
              If this was you, you can ignore this email. If this wasn't you, please secure your account immediately.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

export function generatePasswordResetEmail(link: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Reset your password</title>
</head>
<body style="margin:0;padding:0;background-color:#F8F9FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F8F9FA;padding:50px 0;">
    <tr>
      <td align="center">
        <table width="100%" max-width="480px" cellpadding="0" cellspacing="0" border="0"
          style="background-color:#FFFFFF;border-radius:24px;padding:40px;text-align:center;border:1px solid #E5E7EB;max-width:480px;margin:auto;box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <img src="https://api.equaly.dev/icon.png" alt="Equaly Logo" width="64"
                style="display:block;margin:auto;border:none;outline:none;text-decoration:none;border-radius:14px;" />
              <div style="margin-top:16px;font-size:20px;font-weight:700;color:#111827;letter-spacing:-0.4px;">
                Equaly
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:32px;font-weight:800;padding-bottom:12px;color:#111827;letter-spacing:-0.03em;line-height:1.1;">
              Reset your <br/><span style="color:#7C95FF;">password</span>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:14px;color:#6B7280;padding-bottom:40px;line-height:1.6;max-width:320px;margin:auto;">
              We received a request to reset your password. Click the button below to choose a new one.
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <a href="${link}" style="display:inline-block;padding:14px 32px;background-color:#111827;color:#FFFFFF;text-decoration:none;border-radius:12px;font-size:15px;font-weight:700;letter-spacing:-0.01em;">Reset Password</a>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:13px;color:#9CA3AF;padding-bottom:40px;line-height:1.6;">
              If the button doesn't work, copy and paste this link into your browser:<br/>
              <br/>
              <a href="${link}" style="color:#7C95FF;word-break:break-all;text-decoration:none;">${link}</a>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:12px;color:#9CA3AF;border-top:1px solid #F3F4F6;padding-top:24px;line-height:1.5;">
              If you didn't request a password reset, you can safely ignore this email. Your password won't change until you create a new one.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
