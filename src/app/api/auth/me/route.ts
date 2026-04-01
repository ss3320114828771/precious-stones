import { NextResponse } from 'next/server';
import { getUserFromSession } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const user = await getUserFromSession();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }
    
    // Get additional user data from database
    const fullUser = await prisma.user.findUnique({
      where: { id: user.id },
      include: {
        orders: {
          take: 5,
          orderBy: { createdAt: 'desc' },
        },
        cart: {
          include: {
            items: true,
          },
        },
      },
    });
    
    return NextResponse.json({
      success: true,
      user: {
        id: fullUser?.id,
        email: fullUser?.email,
        name: fullUser?.name,
        role: fullUser?.role,
        createdAt: fullUser?.createdAt,
        orderCount: fullUser?.orders.length || 0,
        cartItemCount: fullUser?.cart?.items.length || 0,
      },
    });
    
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}