"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Service } from "@/lib/supabase/types";

export async function createBooking(
  slotId: string,
  locale: string,
): Promise<{ bookingId: string } | { error: string }> {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    return { error: "not_authenticated" };
  }

  const admin = createAdminClient();

  const { data: slot } = await admin
    .from("availability_slots")
    .select("*")
    .eq("id", slotId)
    .single();

  if (!slot || slot.is_booked) {
    return { error: "slot_unavailable" };
  }

  const { data: service } = await admin
    .from("services")
    .select("*")
    .eq("id", slot.service_id)
    .single<Service>();

  if (!service) {
    return { error: "service_not_found" };
  }

  // Soft-lock the slot — fails if another request already booked it (race-safe).
  const { data: lockedSlot } = await admin
    .from("availability_slots")
    .update({ is_booked: true })
    .eq("id", slotId)
    .eq("is_booked", false)
    .select()
    .single();

  if (!lockedSlot) {
    return { error: "slot_unavailable" };
  }

  const currency = locale === "fa" ? "IRR" : "USD";
  const amount = currency === "IRR" ? service.price_irr : service.price_usd;

  const { data: booking, error } = await admin
    .from("bookings")
    .insert({
      user_id: userData.user.id,
      service_id: service.id,
      slot_id: slotId,
      status: "pending_payment",
      amount,
      currency,
    })
    .select()
    .single();

  if (error || !booking) {
    // Roll back the slot lock if the booking insert failed.
    await admin
      .from("availability_slots")
      .update({ is_booked: false })
      .eq("id", slotId);
    return { error: "booking_failed" };
  }

  return { bookingId: booking.id };
}
