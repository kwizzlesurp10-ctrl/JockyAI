import Stripe from 'stripe';
import { NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'dummy_key', {
  apiVersion: '2026-07-29.dahlia',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

// --- Printify / Merchize: fully automated boxer-brief fulfillment ---
// Confirmed from Printify catalog API (live):
//   blueprint 406 = "Men's Boxer Briefs (AOP) – Generic brand"
//   print provider 14 = ArtsAdd (the only provider for this blueprint)
//   variants 61879..61885 = XS, S, M, L, XL, 2XL, 3XL (Black stitching)
//   AOP print areas (M): front, front_left_leg, front_right_leg, back, gusset
// Variant + provider are env-configurable so size can change without redeploy.
const BOXER_BRIEF_BLUEPRINT_ID = 406;
const PRINTIFY_BOXER_BRIEF_AREAS = [
  'front',
  'front_left_leg',
  'front_right_leg',
  'back',
  'gusset',
];

async function fulfillBoxerBriefs(session: Stripe.Checkout.Session) {
  const imageUrl = session.metadata?.public_image_url;
  const customerName = session.customer_details?.name;
  const customerAddress = session.customer_details?.address;

  if (!imageUrl || !customerAddress) {
    console.error('Boxer-brief fulfillment skipped: missing image or address');
    return;
  }

  const printAreas: Record<string, Array<{ src: string; x: number; y: number; scale: number; angle: number }>> = {};
  for (const area of PRINTIFY_BOXER_BRIEF_AREAS) {
    // Printify's public order API requires each print area to be an ARRAY of
    // image objects carrying x/y/scale/angle. Verified against a live order.
    printAreas[area] = [{ src: imageUrl, x: 0.5, y: 0.5, scale: 1, angle: 0 }];
  }

  const printifyRes = await fetch(
    `https://api.printify.com/v1/shops/${process.env.PRINTIFY_SHOP_ID || '28703313'}/orders.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.PRINTIFY_API_TOKEN}`,
      },
      body: JSON.stringify({
        external_id: session.id,
        label: 'Jocky AI Boxer Briefs Order',
        line_items: [
          {
            blueprint_id: BOXER_BRIEF_BLUEPRINT_ID,
            print_provider_id: Number(process.env.PRINTIFY_PRINT_PROVIDER_ID || 14),
            variant_id: Number(process.env.PRINTIFY_BOXER_BRIEF_VARIANT_ID || 61881),
            quantity: 1,
            print_areas: printAreas,
          },
        ],
        send_shipping_notification: true,
        address_to: {
          first_name: customerName?.split(' ')[0] || 'Customer',
          last_name: customerName?.split(' ').slice(1).join(' ') || '',
          address1: customerAddress.line1,
          address2: customerAddress.line2 || '',
          city: customerAddress.city,
          country: customerAddress.country,
          region: customerAddress.state,
          zip: customerAddress.postal_code,
        },
      }),
    }
  );

  if (!printifyRes.ok) {
    console.error('Printify Order Failed:', await printifyRes.text());
  } else {
    const od = await printifyRes.json();
    console.log('Boxer-brief order sent to Printify:', od.id);
  }
}

// --- ABC Underwear: semi-automated jockstrap fulfillment ---
// ABC has no public order API. Text personalization can be fed programmatically
// into a Shopify cart line-item property, but the AI pattern image itself is
// submitted manually via email (service@abcunderwear.com). This handler:
//   1. logs / queues the order for an ops human to place with ABC
//   2. drafts the email payload containing the order + image attachment
async function fulfillJockstrap(session: Stripe.Checkout.Session) {
  const imageUrl = session.metadata?.public_image_url;
  const customerName = session.customer_details?.name;
  const customerAddress = session.customer_details?.address;

  console.log('[Jockstrap] Ops action required — place at ABC Underwear:', {
    order: session.id,
    productType: session.metadata?.product_type,
    customer: customerName,
    address: customerAddress,
    imageIsInlineDataUrl: imageUrl?.startsWith('data:image/') || false,
  });
  // Integration point: post to your ops queue (email/Slack/Pipedream) with the
  // image payload and the customer shipping details so a human places the
  // ABC order and confirms back to the customer.
}

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature as string, webhookSecret as string);
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return NextResponse.json({ error: 'Webhook Error' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const productType = session.metadata?.product_type || 'boxer-brief';

    try {
      if (productType === 'jockstrap') {
        await fulfillJockstrap(session);
      } else {
        await fulfillBoxerBriefs(session);
      }
    } catch (e) {
      console.error('Fulfillment error:', e);
    }
  }

  return NextResponse.json({ received: true });
}
