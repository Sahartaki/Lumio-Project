"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Booking, BookingStatus } from "@/lib/supabase/types";

async function requireAdmin() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error("not_authenticated");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();
  if (profile?.role !== "admin") throw new Error("not_admin");
}

export async function setBookingStatus(bookingId: string, status: BookingStatus) {
  await requireAdmin();
  const admin = createAdminClient();

  const { data: booking } = await admin
    .from("bookings")
    .select("*")
    .eq("id", bookingId)
    .single<Booking>();
  if (!booking) return;

  await admin.from("bookings").update({ status }).eq("id", bookingId);
  await admin
    .from("availability_slots")
    .update({ is_booked: status === "confirmed" || status === "paid" })
    .eq("id", booking.slot_id);

  revalidatePath("/admin/bookings");
}
