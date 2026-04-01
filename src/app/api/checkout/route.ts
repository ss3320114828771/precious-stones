import { NextResponse } from 'next/server';
import { getUserFromSession } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { sendEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    // Get authenticated user
    const user = await getUserFromSession();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Please login to checkout' },
        { status: 401 }
      );
    }

    // Get shipping address from request (optional)
    const { shippingAddress } = await request.json();

    // Get user's cart with items
    const cart = await prisma.cart.findUnique({
      where: { userId: user.id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    // Validate cart
    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { error: 'Your cart is empty' },
        { status: 400 }
      );
    }

    // Calculate total
    const total = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    // Check stock availability
    for (const item of cart.items) {
      if (item.product.stock < item.quantity) {
        return NextResponse.json(
          { 
            error: `Insufficient stock for ${item.product.name}. Available: ${item.product.stock}` 
          },
          { status: 400 }
        );
      }
    }

    // Create order with transaction (all or nothing)
    const order = await prisma.$transaction(async (tx) => {
      // Create order
      const newOrder = await tx.order.create({
        data: {
          userId: user.id,
          total,
          status: 'PENDING',
          shippingAddress: shippingAddress || null,
          items: {
            create: cart.items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price,
            })),
          },
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      });

      // Update product stock
      for (const item of cart.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });
      }

      // Clear cart
      await tx.cartItem.deleteMany({
        where: { cartId: cart.id },
      });

      return newOrder;
    });

    // Send order confirmation email to customer
    try {
      const orderItemsHtml = order.items
        .map(
          (item) => `
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.product.name}</td>
              <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
              <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">$${item.price.toFixed(2)}</td>
              <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
          `
        )
        .join('');

      await sendEmail(
        user.email,
        `Order Confirmation #${order.id}`,
        `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #ff00cc;">Thank You for Your Order! 🎉</h1>
            <p>Dear ${user.name || 'Customer'},</p>
            <p>Your order has been successfully placed. Here are the details:</p>
            
            <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Order ID:</strong> ${order.id}</p>
              <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
              <p><strong>Status:</strong> ${order.status}</p>
              ${shippingAddress ? `<p><strong>Shipping Address:</strong> ${shippingAddress}</p>` : ''}
            </div>
            
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <thead>
                <tr style="background: #ff00cc; color: white;">
                  <th style="padding: 10px; text-align: left;">Product</th>
                  <th style="padding: 10px; text-align: center;">Quantity</th>
                  <th style="padding: 10px; text-align: right;">Price</th>
                  <th style="padding: 10px; text-align: right;">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                ${orderItemsHtml}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="3" style="padding: 10px; text-align: right; font-weight: bold;">Total:</td>
                  <td style="padding: 10px; text-align: right; font-weight: bold; color: #ff00cc;">$${total.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
            
            <p>We will notify you once your order is shipped.</p>
            <p>If you have any questions, please contact us at support@preciousstones.com</p>
            <hr />
            <p style="font-size: 12px; color: #666;">Best regards,<br/>Hafiz Sajid Syed<br/>Administrator, Precious Stones Factory</p>
          </div>
        `
      );
    } catch (emailError) {
      console.error('Order confirmation email failed:', emailError);
      // Don't return error - order already succeeded
    }

    // Send notification email to admin
    try {
      await sendEmail(
        'hafiz.sajid.syed@gmail.com',
        `New Order #${order.id}`,
        `
          <div style="font-family: Arial, sans-serif;">
            <h1>New Order Received! 🎉</h1>
            <p><strong>Order ID:</strong> ${order.id}</p>
            <p><strong>Customer:</strong> ${user.name || user.email}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Total:</strong> $${total.toFixed(2)}</p>
            ${shippingAddress ? `<p><strong>Shipping Address:</strong> ${shippingAddress}</p>` : ''}
            <p><strong>Items:</strong> ${order.items.length} products</p>
            <p><a href="https://yourdomain.com/dashboard/orders/${order.id}">View Order Details</a></p>
          </div>
        `
      );
    } catch (emailError) {
      console.error('Admin notification email failed:', emailError);
    }

    // Return success response
    return NextResponse.json({
      success: true,
      orderId: order.id,
      total: total,
      message: 'Order placed successfully! Check your email for confirmation.',
    });

  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to process checkout. Please try again.' },
      { status: 500 }
    );
  }
}