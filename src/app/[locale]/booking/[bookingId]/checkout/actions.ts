"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPaymentProvider } from "@/lib/payments";
import type { Booking } from "@/lib/supabase/types";

export async function startPayment(bookingId: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    throw new Error("not_authenticated");
  }

  const admin = createAdminClient();
  const { data: booking } = await admin
    .from("bookings")
    .select("*")
    .eq("id", bookingId)
    .eq("user_id", userData.user.id)
    .single<Booking>();

  if (!booking || booking.status !== "pending_payment") {
    throw new Error("booking_not_payable");
  }

  const providerName = booking.currency === "IRR" ? "zarinpal" : "stripe";
  const provider = getPaymentProvider(providerName);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const session = await provider.createPayment(booking, baseUrl);

  await admin.from("payments").insert({
    booking_id: booking.id,
    provider: providerName,
    provider_ref: session.providerRef,
    status: "initiated",
  });

  redirect(session.redirectUrl);
}
