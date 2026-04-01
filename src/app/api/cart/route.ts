/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextResponse } from 'next/server';
import { getUserFromSession } from '@/lib/auth';
import { prisma } from '@/lib/db';

interface CartItemWithProduct {
  id: string;
  quantity: number;
  productId: string;
  cartId: string;
  createdAt: Date;
  updatedAt: Date;
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl: string | null;
    stock: number;
    description: string | null;
    category: string | null;
  };
}

interface CartWithItems {
  id: string;
  userId: string;
  updatedAt: Date;
  items: CartItemWithProduct[];
}

// POST - Add to cart
export async function POST(request: Request) {
  try {
    const user = await getUserFromSession();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { productId, quantity } = await request.json();

    // Validate quantity
    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    if (!quantity || quantity < 1) {
      return NextResponse.json(
        { error: 'Quantity must be at least 1' },
        { status: 400 }
      );
    }

    // Check if product exists and has stock
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    if (product.stock < quantity) {
      return NextResponse.json(
        { error: `Only ${product.stock} items available` },
        { status: 400 }
      );
    }

    // Get or create cart
    let cart = await prisma.cart.findUnique({
      where: { userId: user.id },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId: user.id },
      });
    }

    // Check if product already in cart
    const existingItem = await prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId: productId,
      },
    });

    if (existingItem) {
      // Check if new quantity exceeds stock
      const newQuantity = existingItem.quantity + quantity;
      if (product.stock < newQuantity) {
        return NextResponse.json(
          { error: `Cannot add more than ${product.stock} items` },
          { status: 400 }
        );
      }
      
      // Update quantity
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQuantity },
      });
    } else {
      // Add new item
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId: productId,
          quantity: quantity,
        },
      });
    }

    // Get updated cart count
    const updatedCart = await prisma.cart.findUnique({
      where: { userId: user.id },
      include: { items: true },
    });
    
    const cartCount = updatedCart?.items.reduce(
      (sum: number, item: { quantity: number }) => sum + item.quantity,
      0
    ) || 0;

    return NextResponse.json({ 
      success: true,
      cartCount,
      message: 'Item added to cart'
    });
    
  } catch (error) {
    console.error('Cart POST error:', error);
    return NextResponse.json(
      { error: 'Failed to add to cart' },
      { status: 500 }
    );
  }
}

// PUT - Update quantity
export async function PUT(request: Request) {
  try {
    const user = await getUserFromSession();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { cartItemId, quantity } = await request.json();

    if (!cartItemId) {
      return NextResponse.json(
        { error: 'Cart item ID is required' },
        { status: 400 }
      );
    }

    if (!quantity || quantity < 1) {
      return NextResponse.json(
        { error: 'Quantity must be at least 1' },
        { status: 400 }
      );
    }

    // Get cart item to check product stock
    const cartItem = await prisma.cartItem.findUnique({
      where: { id: cartItemId },
      include: { product: true },
    });

    if (!cartItem) {
      return NextResponse.json(
        { error: 'Cart item not found' },
        { status: 404 }
      );
    }

    // Check if cart belongs to user
    const cart = await prisma.cart.findUnique({
      where: { userId: user.id },
    });

    if (!cart || cartItem.cartId !== cart.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Check stock
    if (cartItem.product.stock < quantity) {
      return NextResponse.json(
        { error: `Only ${cartItem.product.stock} items available` },
        { status: 400 }
      );
    }

    // Update quantity
    await prisma.cartItem.update({
      where: { id: cartItemId },
      data: { quantity },
    });

    return NextResponse.json({ 
      success: true,
      message: 'Cart updated'
    });
    
  } catch (error) {
    console.error('Cart PUT error:', error);
    return NextResponse.json(
      { error: 'Failed to update cart' },
      { status: 500 }
    );
  }
}

// DELETE - Remove item
export async function DELETE(request: Request) {
  try {
    const user = await getUserFromSession();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { cartItemId } = await request.json();

    if (!cartItemId) {
      return NextResponse.json(
        { error: 'Cart item ID is required' },
        { status: 400 }
      );
    }

    // Get cart item to verify ownership
    const cartItem = await prisma.cartItem.findUnique({
      where: { id: cartItemId },
    });

    if (!cartItem) {
      return NextResponse.json(
        { error: 'Cart item not found' },
        { status: 404 }
      );
    }

    // Check if cart belongs to user
    const cart = await prisma.cart.findUnique({
      where: { userId: user.id },
    });

    if (!cart || cartItem.cartId !== cart.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Delete item
    await prisma.cartItem.delete({
      where: { id: cartItemId },
    });

    return NextResponse.json({ 
      success: true,
      message: 'Item removed from cart'
    });
    
  } catch (error) {
    console.error('Cart DELETE error:', error);
    return NextResponse.json(
      { error: 'Failed to remove item' },
      { status: 500 }
    );
  }
}

// GET - Get cart
export async function GET(request: Request) {
  try {
    const user = await getUserFromSession();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const cart = await prisma.cart.findUnique({
      where: { userId: user.id },
      include: {
        items: {
          include: {
            product: true,
          },
          // Remove orderBy if createdAt doesn't exist in CartItem model
          // If you want to order, use a field that exists like 'id'
          orderBy: {
            id: 'desc',
          },
        },
      },
    }) as CartWithItems | null;

    if (!cart) {
      return NextResponse.json({
        success: true,
        items: [],
        total: 0,
      });
    }

    const total = cart.items.reduce(
      (sum: number, item: CartItemWithProduct) => sum + item.product.price * item.quantity,
      0
    );

    return NextResponse.json({
      success: true,
      items: cart.items,
      total,
    });
    
  } catch (error) {
    console.error('Cart GET error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cart' },
      { status: 500 }
    );
  }
}