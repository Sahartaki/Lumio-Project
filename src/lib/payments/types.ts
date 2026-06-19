import type { Booking } from "@/lib/supabase/types";

export interface PaymentSession {
  /** URL to redirect the customer to in order to complete payment. */
  redirectUrl: string;
  /** Provider-side reference for this payment attempt (authority/session id). */
  providerRef: string;
}

export interface PaymentProvider {
  name: "zarinpal" | "stripe";
  /** Starts a payment for the given booking and returns where to send the customer. */
  createPayment(booking: Booking, callbackBaseUrl: string): Promise<PaymentSession>;
}
