import { NextResponse } from 'next/server';
import { logout } from '@/lib/auth';

export async function POST() {
  try {
    await logout();
    
    return NextResponse.json({
      success: true,
      message: 'Logged out successfully'
    });
    
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Optional: Also support GET method for simple logout links
export async function GET() {
  try {
    await logout();
    
    // Redirect to home page after logout
    return NextResponse.redirect(new URL('/', 'http://localhost:3000'));
    
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.redirect(new URL('/login', 'http://localhost:3000'));
  }
}