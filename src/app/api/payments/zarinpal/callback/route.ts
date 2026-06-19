import { NextResponse } from "next/server";
import { verifyZarinpalPayment } from "@/lib/payments/zarinpal";
import { finalizeBooking } from "@/lib/payments/finalize";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Booking } from "@/lib/supabase/types";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const bookingId = searchParams.get("booking_id");
  const authority = searchParams.get("Authority");
  const zarinpalStatus = searchParams.get("Status");

  if (!bookingId || !authority) {
    return NextResponse.redirect(`${origin}/fa`);
  }

  const admin = createAdminClient();
  const { data: booking } = await admin
    .from("bookings")
    .select("*")
    .eq("id", bookingId)
    .single<Booking>();

  let success = false;
  if (booking && zarinpalStatus === "OK") {
    const result = await verifyZarinpalPayment(authority, booking.amount);
    success = result.success;
  }

  await finalizeBooking({
    bookingId,
    success,
    providerRef: authority,
    locale: "fa",
  });

  return NextResponse.redirect(
    `${origin}/fa/booking/${bookingId}/checkout?status=${success ? "success" : "failed"}`,
  );
}
