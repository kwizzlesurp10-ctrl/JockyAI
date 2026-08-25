import Stripe from 'stripe';
import { NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'dummy_key', {
  apiVersion: '2026-07-29.dahlia',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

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
    
    const imageUrl = session.metadata?.public_image_url;
    const customerName = session.customer_details?.name;
    const customerAddress = session.customer_details?.address;

    if (imageUrl && customerAddress) {
      try {
        // Send order to Printify
        const printifyRes = await fetch(`https://api.printify.com/v1/shops/${process.env.PRINTIFY_SHOP_ID}/orders.json`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.PRINTIFY_API_TOKEN}`
          },
          body: JSON.stringify({
            external_id: session.id,
            label: 'Jocky AI Order',
            line_items: [
              {
                product_id: 'blueprint-id-for-jockstrap', // Replace with real blueprint ID later
                variant_id: 'default-variant',
                quantity: 1,
                print_areas: {
                  front: imageUrl // The AI generated seamless pattern URL
                }
              }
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
            }
          })
        });

        if (!printifyRes.ok) {
          console.error('Printify Order Failed:', await printifyRes.text());
        } else {
          console.log('Order successfully sent to Printify!');
        }
      } catch (e) {
        console.error('Error hitting Printify API', e);
      }
    }
  }

  return NextResponse.json({ received: true });
}
