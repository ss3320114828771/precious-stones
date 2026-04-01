import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const { name, email, message, subject } = await request.json();

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Admin email address
    const adminEmail = process.env.ADMIN_EMAIL || 'hafiz.sajid.syed@gmail.com';
    
    // Send email to admin
    const adminEmailSent = await sendEmail(
      adminEmail,
      subject || `New Contact Message from ${name}`,
      `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9;">
          <h1 style="color: #ff00cc; border-bottom: 2px solid #ff00cc; padding-bottom: 10px;">New Contact Message</h1>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${escapeHtml(email)}</a></p>
            <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
            ${subject ? `<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ''}
            <p><strong>Message:</strong></p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin-top: 10px;">
              ${escapeHtml(message).replace(/\n/g, '<br/>')}
            </div>
          </div>
          
          <hr />
          <p style="font-size: 12px; color: #666; text-align: center;">
            Sent from Precious Stones Factory Contact Form
          </p>
        </div>
      `
    );

    if (!adminEmailSent) {
      console.error('Failed to send admin email');
      // Continue anyway - we'll still try to send auto-reply
    }

    // Send auto-reply to user
    const autoReplySent = await sendEmail(
      email,
      'Thank You for Contacting Precious Stones Factory',
      `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #ff00cc;">Thank You, ${escapeHtml(name)}! 🌟</h1>
          
          <p>We have received your message and will get back to you within 24 hours.</p>
          
          <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Your Message:</strong></p>
            <p style="color: #666;">${escapeHtml(message).substring(0, 200)}${message.length > 200 ? '...' : ''}</p>
          </div>
          
          <p>In the meantime, feel free to:</p>
          <ul>
            <li>Browse our <a href="https://yourdomain.com/products" style="color: #ff00cc;">Precious Stones Collection</a></li>
            <li>Learn about <a href="https://yourdomain.com/about" style="color: #ff00cc;">Our Story</a></li>
            <li>Read about <a href="https://yourdomain.com/health" style="color: #ff00cc;">Health Benefits of Gemstones</a></li>
          </ul>
          
          <hr />
          <p style="font-size: 12px; color: #666;">
            Best regards,<br/>
            <strong>Hafiz Sajid Syed</strong><br/>
            Administrator, Precious Stones Factory<br/>
            <a href="mailto:hafiz.sajid.syed@gmail.com">hafiz.sajid.syed@gmail.com</a>
          </p>
        </div>
      `
    );

    if (!autoReplySent) {
      console.error('Failed to send auto-reply email');
      // Don't return error - main message was sent to admin
    }

    return NextResponse.json({
      success: true,
      message: 'Your message has been sent successfully! We will get back to you soon.',
    });

  } catch (error) {
    console.error('Email API error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}

// Helper function to prevent XSS attacks
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}