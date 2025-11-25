export const verificationEmailTemplate = (name, otp) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
  <style>
  .btn {
    display:inline-block;
    background:#4CAF50;
    color:white;
    padding:12px 24px;
    border-radius:6px;
    font-weight:bold;
    text-decoration:none;
  }
  </style>
  </head>
  <body>
    <div style="max-width:600px;margin:0 auto;background:#fff;padding:20px;border-radius:8px;">
      <h2 style="text-align:center;">HiringMine Email Verification</h2>
      <p>Hi ${name},</p>
      <p>Please verify your email by using the OTP below:</p>
      <div style="text-align:center;margin-top:20px;">
        <span class="btn">${otp}</span>
      </div>
      <p style="margin-top:20px;font-size:12px;text-align:center;color:#777;">
      If you didn't request this, just ignore.
      </p>
    </div>
  </body>
  </html>
  `;
};
