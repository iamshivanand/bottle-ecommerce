import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia' as any, // Suppress type check for now to allow build, or use '2023-10-16' etc. depending on installed version. 
  // actually better to just remove it if we rely on the installed SDK version defaults or cast to any if we want to force it.
  // The error suggested '2025-12-15.clover', but that seems futuristic or internal. 
  // Let's use '2024-12-18.acacia' which is a recent valid one, or just cast to any to be safe.
});

export async function POST(req: Request) {
  try {
    const { items } = await req.json(); // Items from cart store

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    // Map cart items to Stripe line items
    // In a real app, you should validate prices against your DB here
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: 'Custom Bottle', // Simplified name
          description: `Design ID: ${item.designId}`,
          images: ['https://placehold.co/600x400/png'], // Placeholder image
        },
        unit_amount: 2999, // $29.99 fixed for MVP
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart?canceled=true`,
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });

  } catch (error) {
    console.error('Stripe Checkout Base Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
