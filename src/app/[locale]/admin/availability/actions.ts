"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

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

  return supabase;
}

export async function addSlot(formData: FormData) {
  const supabase = await requireAdmin();
  const serviceId = formData.get("serviceId") as string;
  const startTime = formData.get("startTime") as string;
  const durationMinutes = Number(formData.get("durationMinutes"));

  const start = new Date(startTime);
  const end = new Date(start.getTime() + durationMinutes * 60_000);

  await supabase.from("availability_slots").insert({
    service_id: serviceId,
    start_time: start.toISOString(),
    end_time: end.toISOString(),
  });

  revalidatePath("/admin/availability");
}

export async function deleteSlot(slotId: string) {
  const supabase = await requireAdmin();
  await supabase.from("availability_slots").delete().eq("id", slotId).eq("is_booked", false);
  revalidatePath("/admin/availability");
}
