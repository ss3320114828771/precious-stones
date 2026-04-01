import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import { sendEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    if (name && name.length < 2) {
      return NextResponse.json(
        { error: 'Name must be at least 2 characters' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user
    const user = await prisma.user.create({
      data: {
        name: name || null,
        email: email.toLowerCase(),
        passwordHash,
        role: 'USER',
      },
    });

    // Create cart for user
    await prisma.cart.create({
      data: {
        userId: user.id,
      },
    });

    // Send welcome email (optional - won't break if email fails)
    try {
      await sendEmail(
        user.email,
        'Welcome to Precious Stones Factory!',
        `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #ff00cc;">Welcome ${user.name || 'to our shop'}! 🎉</h1>
            <p>Thank you for registering at <strong>Precious Stones Factory</strong>.</p>
            <p>We're excited to have you as part of our community. You can now:</p>
            <ul>
              <li>Browse our exclusive collection of precious stones</li>
              <li>Add items to your cart</li>
              <li>Place orders and track them</li>
            </ul>
            <p>Start shopping now: <a href="https://yourdomain.com/products" style="color: #ff00cc;">Browse Products</a></p>
            <hr />
            <p style="font-size: 12px; color: #666;">Best regards,<br/>Hafiz Sajid Syed<br/>Administrator, Precious Stones Factory</p>
          </div>
        `
      );
    } catch (emailError) {
      console.error('Welcome email failed:', emailError);
      // Don't return error - registration succeeded
    }

    // Return success without password
    return NextResponse.json({
      success: true,
      message: 'Registration successful! Please login.',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}