export async function sendEmail(to: string, subject: string, html: string) {
  // Try Resend first (no extra packages)
  const resendApiKey = process.env.RESEND_API_KEY;
  
  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'onboarding@resend.dev',
          to: to,
          subject: subject,
          html: html,
        }),
      });

      if (response.ok) {
        console.log('Email sent via Resend');
        return true;
      }
    } catch (error) {
      console.error('Resend failed, trying Gmail:', error);
    }
  }

  // If Resend fails or not configured, try Gmail
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  
  if (gmailUser && gmailPass) {
    try {
      // Dynamic import to avoid nodemailer error if not installed
      const nodemailer = await import('nodemailer');
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      await transporter.sendMail({
        from: gmailUser,
        to: to,
        subject: subject,
        html: html,
      });
      
      console.log('Email sent via Gmail');
      return true;
    } catch (error) {
      console.error('Gmail failed:', error);
      return false;
    }
  }

  console.warn('No email service configured');
  return false;
}