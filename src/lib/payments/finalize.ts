import { createAdminClient } from "@/lib/supabase/admin";
import { sendBookingConfirmationEmail } from "@/lib/email";
import type { Booking } from "@/lib/supabase/types";

/**
 * Confirms or cancels a booking after a payment attempt resolves.
 * Idempotent — safe to call from both the provider callback/webhook and a
 * client-side fallback check, whichever resolves first.
 */
export async function finalizeBooking(params: {
  bookingId: string;
  success: boolean;
  providerRef: string | null;
  locale?: string;
}) {
  const admin = createAdminClient();

  const { data: booking } = await admin
    .from("bookings")
    .select("*")
    .eq("id", params.bookingId)
    .single<Booking>();

  if (!booking || booking.status === "confirmed" || booking.status === "cancelled") {
    return; // Already finalized or not found — no-op.
  }

  await admin
    .from("payments")
    .update({
      status: params.success ? "succeeded" : "failed",
      provider_ref: params.providerRef,
    })
    .eq("booking_id", booking.id);

  await admin
    .from("bookings")
    .update({ status: params.success ? "confirmed" : "cancelled" })
    .eq("id", booking.id);

  await admin
    .from("availability_slots")
    .update({ is_booked: params.success })
    .eq("id", booking.slot_id);

  if (params.success) {
    const [{ data: slot }, { data: authUser }] = await Promise.all([
      admin
        .from("availability_slots")
        .select("start_time")
        .eq("id", booking.slot_id)
        .single(),
      admin.auth.admin.getUserById(booking.user_id),
    ]);

    const email = authUser?.user?.email;
    if (email && slot) {
      await sendBookingConfirmationEmail({
        to: email,
        fullName: authUser?.user?.user_metadata?.full_name ?? null,
        startTime: slot.start_time,
        locale: params.locale ?? "fa",
      });
    }
  }
}
