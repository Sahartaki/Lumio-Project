import { createClient } from "@/lib/supabase/server";
import type { AvailabilitySlot, Service } from "@/lib/supabase/types";
import { addSlot, deleteSlot } from "./actions";

export default async function AdminAvailabilityPage() {
  const supabase = await createClient();

  const { data: service } = await supabase
    .from("services")
    .select("*")
    .eq("slug", "consulting")
    .single<Service>();

  const { data: slots } = await supabase
    .from("availability_slots")
    .select("*")
    .eq("service_id", service?.id ?? "")
    .order("start_time", { ascending: true })
    .returns<AvailabilitySlot[]>();

  const formatter = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Availability — AI Consulting</h1>

      {service && (
        <form action={addSlot} className="mt-6 flex flex-wrap items-end gap-3">
          <input type="hidden" name="serviceId" value={service.id} />
          <div>
            <label className="mb-1 block text-xs font-medium text-ink/60">
              Start time
            </label>
            <input
              type="datetime-local"
              name="startTime"
              required
              className="rounded-xl border border-ink/15 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink/60">
              Duration (minutes)
            </label>
            <input
              type="number"
              name="durationMinutes"
              defaultValue={service.duration_minutes}
              required
              className="w-32 rounded-xl border border-ink/15 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-dark"
          >
            Add slot
          </button>
        </form>
      )}

      <div className="mt-8 space-y-2">
        {(slots ?? []).length === 0 && (
          <p className="text-sm text-ink/50">No slots yet.</p>
        )}
        {(slots ?? []).map((slot) => (
          <div
            key={slot.id}
            className="flex items-center justify-between rounded-xl border border-ink/10 bg-white px-4 py-3"
          >
            <div>
              <p className="text-sm font-medium text-ink">
                {formatter.format(new Date(slot.start_time))}
              </p>
              <p className="text-xs text-ink/50">
                {slot.is_booked ? "Booked" : "Open"}
              </p>
            </div>
            {!slot.is_booked && (
              <form action={deleteSlot.bind(null, slot.id)}>
                <button
                  type="submit"
                  className="text-sm font-medium text-coral hover:underline"
                >
                  Remove
                </button>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
