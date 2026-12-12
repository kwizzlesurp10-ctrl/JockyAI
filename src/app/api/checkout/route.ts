import Stripe from 'stripe';
import { NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'dummy_key', {
  apiVersion: '2026-07-29.dahlia',
});

type CheckoutOpts = {
  imageUrl: string;
  priceCents: number;
  productName: string;
  productType: string;
};

async function buildCheckout({ imageUrl, priceCents, productName, productType }: CheckoutOpts) {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: productName,
              description: 'Your custom printed bespoke hardware.',
              images: [imageUrl],
            },
            unit_amount: priceCents,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      shipping_address_collection: {
        allowed_countries: ['US', 'CA', 'GB'],
      },
      metadata: {
        public_image_url: imageUrl,
        product_type: productType,
      },
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/?canceled=true`,
    });

    return NextResponse.redirect(session.url as string, 303);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('imageUrl');
  const productType = (searchParams.get('type') || 'boxer-brief').toString();

  if (!imageUrl) {
    return NextResponse.json({ error: 'Image URL is required' }, { status: 400 });
  }

  // Fulfillment tier → product config. Default ships the on-demand, fully
  // automated boxer-brief base (Printify/Merchize). The premium jockstrap
  // option routes through ABC Underwear (semi-automated) via the webhook.
  const isJock = productType === 'jockstrap';
  const priceCents = isJock ? 4800 /* $48.00 */ : 3200 /* $32.00 */;
  const productName = isJock
    ? '1-of-1 Custom Jocky AI Jockstrap'
    : '1-of-1 Custom Jocky AI Boxer Briefs';

  return buildCheckout({ imageUrl, priceCents, productName, productType });
}
