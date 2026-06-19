import Stripe from "stripe";
import type { Booking } from "@/lib/supabase/types";
import type { PaymentProvider, PaymentSession } from "./types";

let stripeClient: Stripe | null = null;

function getStripe(): Stripe {
  if (!stripeClient) {
    stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY!);
  }
  return stripeClient;
}

export const stripeProvider: PaymentProvider = {
  name: "stripe",

  async createPayment(
    booking: Booking,
    callbackBaseUrl: string,
  ): Promise<PaymentSession> {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: booking.amount * 100, // dollars -> cents
            product_data: { name: "Lumio — AI Consulting session" },
          },
        },
      ],
      metadata: { booking_id: booking.id },
      success_url: `${callbackBaseUrl}/booking/${booking.id}/checkout?status=success`,
      cancel_url: `${callbackBaseUrl}/booking/${booking.id}/checkout?status=cancelled`,
    });

    return {
      redirectUrl: session.url!,
      providerRef: session.id,
    };
  },
};

export { getStripe };
