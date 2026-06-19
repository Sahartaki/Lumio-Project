import type { Booking } from "@/lib/supabase/types";
import type { PaymentProvider, PaymentSession } from "./types";

const isSandbox = process.env.ZARINPAL_SANDBOX !== "false";
const API_BASE = isSandbox
  ? "https://sandbox.zarinpal.com/pg/v4/payment"
  : "https://api.zarinpal.com/pg/v4/payment";
const START_PAY_BASE = isSandbox
  ? "https://sandbox.zarinpal.com/pg/StartPay"
  : "https://www.zarinpal.com/pg/StartPay";

interface ZarinpalRequestResponse {
  data: { code: number; authority: string; message: string };
  errors: unknown[];
}

interface ZarinpalVerifyResponse {
  data: { code: number; ref_id?: number; message: string };
  errors: unknown[];
}

export const zarinpalProvider: PaymentProvider = {
  name: "zarinpal",

  async createPayment(
    booking: Booking,
    callbackBaseUrl: string,
  ): Promise<PaymentSession> {
    const res = await fetch(`${API_BASE}/request.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        merchant_id: process.env.ZARINPAL_MERCHANT_ID,
        amount: booking.amount,
        callback_url: `${callbackBaseUrl}/api/payments/zarinpal/callback?booking_id=${booking.id}`,
        description: "Lumio — AI Consulting session",
      }),
    });

    const json = (await res.json()) as ZarinpalRequestResponse;
    if (json.data?.code !== 100) {
      throw new Error(json.data?.message ?? "Zarinpal payment request failed");
    }

    return {
      redirectUrl: `${START_PAY_BASE}/${json.data.authority}`,
      providerRef: json.data.authority,
    };
  },
};

export async function verifyZarinpalPayment(
  authority: string,
  amount: number,
): Promise<{ success: boolean; refId?: number }> {
  const res = await fetch(`${API_BASE}/verify.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      merchant_id: process.env.ZARINPAL_MERCHANT_ID,
      amount,
      authority,
    }),
  });

  const json = (await res.json()) as ZarinpalVerifyResponse;
  // 100 = newly verified, 101 = already verified (treat both as success)
  const success = json.data?.code === 100 || json.data?.code === 101;
  return { success, refId: json.data?.ref_id };
}
