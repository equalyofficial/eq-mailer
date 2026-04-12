export function generateOtpEmail(otp: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verification Code</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#333333;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f5;padding:50px 0;">
    <tr>
      <td align="center">
        
        <!-- Container -->
        <table width="100%" max-width="480px" cellpadding="0" cellspacing="0" border="0"
          style="background-color:#ffffff;border-radius:12px;padding:40px;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,0.04);border:1px solid #eaeaea;max-width:480px;margin:auto;">
          
          <!-- Logo & Brand Name -->
          <tr>
            <td align="center" style="padding-bottom:30px;">
              <img src="https://api.equaly.dev/icon.png" alt="Equaly Logo" width="80"
                style="display:block;margin:auto;border:none;outline:none;text-decoration:none;border-radius:18px;" />
              <div style="margin-top:14px;font-size:22px;font-weight:700;color:#111111;letter-spacing:-0.3px;">
                Equaly
              </div>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td align="center" style="font-size:24px;font-weight:700;padding-bottom:15px;color:#111111;">
              Verify your identity
            </td>
          </tr>

          <!-- Subtitle -->
          <tr>
            <td align="center" style="font-size:15px;color:#666666;padding-bottom:30px;line-height:1.6;">
              Please use the security code below to complete your sign-in process. This code will expire in 10 minutes.
            </td>
          </tr>

          <!-- OTP Box -->
          <tr>
            <td align="center" style="padding-bottom:20px;">
              <div style="
                display:inline-block;
                background-color:#fafafa;
                padding:20px 30px;
                border-radius:8px;
                font-size:36px;
                letter-spacing:12px;
                font-weight:800;
                color:#000000;
                border:1px solid #e4e4e7;
              ">
                ${otp}
              </div>
            </td>
          </tr>

          <!-- Copy Instructions -->
          <tr>
            <td align="center" style="padding-bottom:30px;">
              <div style="font-size:13px;color:#888888;margin-top:5px;">
                Double-click the code text to highlight and copy
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="font-size:13px;color:#999999;border-top:1px solid #eaeaea;padding-top:25px;line-height:1.5;">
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
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#333333;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f5;padding:50px 0;">
    <tr>
      <td align="center">
        <table width="100%" max-width="480px" cellpadding="0" cellspacing="0" border="0"
          style="background-color:#ffffff;border-radius:12px;padding:40px;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,0.04);border:1px solid #eaeaea;max-width:480px;margin:auto;">
          <tr>
            <td align="center" style="padding-bottom:30px;">
              <img src="https://api.equaly.dev/icon.png" alt="Equaly Logo" width="80"
                style="display:block;margin:auto;border:none;outline:none;text-decoration:none;border-radius:18px;" />
              <div style="margin-top:14px;font-size:22px;font-weight:700;color:#111111;letter-spacing:-0.3px;">
                Equaly
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:24px;font-weight:700;padding-bottom:15px;color:#111111;">
              Welcome, ${name}!
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:15px;color:#666666;padding-bottom:30px;line-height:1.6;">
              We're thrilled to have you on board. Equaly is here to help you split expenses easily.
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:13px;color:#999999;border-top:1px solid #eaeaea;padding-top:25px;line-height:1.5;">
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
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#333333;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f5;padding:50px 0;">
    <tr>
      <td align="center">
        <table width="100%" max-width="480px" cellpadding="0" cellspacing="0" border="0"
          style="background-color:#ffffff;border-radius:12px;padding:40px;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,0.04);border:1px solid #eaeaea;max-width:480px;margin:auto;">
          <tr>
            <td align="center" style="padding-bottom:30px;">
              <img src="https://api.equaly.dev/icon.png" alt="Equaly Logo" width="80"
                style="display:block;margin:auto;border:none;outline:none;text-decoration:none;border-radius:18px;" />
              <div style="margin-top:14px;font-size:22px;font-weight:700;color:#111111;letter-spacing:-0.3px;">
                Equaly
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:24px;font-weight:700;padding-bottom:15px;color:#111111;">
              New Login Detected
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:15px;color:#666666;padding-bottom:30px;line-height:1.6;">
              Your account was just signed in from a new device.<br/><br/>
              <strong>Device:</strong> ${device}<br/>
              <strong>Location:</strong> ${location}
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:13px;color:#999999;border-top:1px solid #eaeaea;padding-top:25px;line-height:1.5;">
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
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#333333;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f5;padding:50px 0;">
    <tr>
      <td align="center">
        <table width="100%" max-width="480px" cellpadding="0" cellspacing="0" border="0"
          style="background-color:#ffffff;border-radius:12px;padding:40px;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,0.04);border:1px solid #eaeaea;max-width:480px;margin:auto;">
          <tr>
            <td align="center" style="padding-bottom:30px;">
              <img src="https://api.equaly.dev/icon.png" alt="Equaly Logo" width="80"
                style="display:block;margin:auto;border:none;outline:none;text-decoration:none;border-radius:18px;" />
              <div style="margin-top:14px;font-size:22px;font-weight:700;color:#111111;letter-spacing:-0.3px;">
                Equaly
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:24px;font-weight:700;padding-bottom:15px;color:#111111;">
              Reset your password
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:15px;color:#666666;padding-bottom:30px;line-height:1.6;">
              We received a request to reset your password. Click the button below to choose a new one.
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-bottom:30px;">
              <a href="${link}" style="display:inline-block;padding:12px 24px;background-color:#000000;color:#ffffff;text-decoration:none;border-radius:8px;font-size:16px;font-weight:600;">Reset Password</a>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:13px;color:#666666;padding-bottom:30px;line-height:1.6;">
              If the button doesn't work, copy and paste this link into your browser:<br/>
              <br/>
              <a href="${link}" style="color:#000000;word-break:break-all;">${link}</a>
            </td>
          </tr>
          <tr>
            <td align="center" style="font-size:13px;color:#999999;border-top:1px solid #eaeaea;padding-top:25px;line-height:1.5;">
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
