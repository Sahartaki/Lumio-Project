import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { AvailabilitySlot, Booking, Service } from "@/lib/supabase/types";
import { setBookingStatus } from "./actions";

type BookingRow = Booking & {
  services: Service | null;
  availability_slots: AvailabilitySlot | null;
};

const STATUS_STYLES: Record<string, string> = {
  pending_payment: "bg-ink/10 text-ink/60",
  paid: "bg-teal/10 text-teal",
  confirmed: "bg-teal/10 text-teal",
  cancelled: "bg-coral/10 text-coral",
};

export default async function AdminBookingsPage() {
  const supabase = await createClient();
  const { data: bookings } = await supabase
    .from("bookings")
    .select("*, services(*), availability_slots(*)")
    .order("created_at", { ascending: false })
    .returns<BookingRow[]>();

  const admin = createAdminClient();
  const emails = new Map<string, string>();
  for (const booking of bookings ?? []) {
    if (!emails.has(booking.user_id)) {
      const { data } = await admin.auth.admin.getUserById(booking.user_id);
      emails.set(booking.user_id, data.user?.email ?? "—");
    }
  }

  const formatter = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Bookings</h1>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-ink/10 text-left text-ink/50">
              <th className="py-2 pr-4">Customer</th>
              <th className="py-2 pr-4">Service</th>
              <th className="py-2 pr-4">Time</th>
              <th className="py-2 pr-4">Amount</th>
              <th className="py-2 pr-4">Status</th>
              <th className="py-2 pr-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(bookings ?? []).map((booking) => (
              <tr key={booking.id} className="border-b border-ink/5">
                <td className="py-3 pr-4">{emails.get(booking.user_id)}</td>
                <td className="py-3 pr-4">{booking.services?.title_en}</td>
                <td className="py-3 pr-4">
                  {booking.availability_slots
                    ? formatter.format(
                        new Date(booking.availability_slots.start_time),
                      )
                    : "—"}
                </td>
                <td className="py-3 pr-4">
                  {booking.currency === "IRR"
                    ? `${booking.amount.toLocaleString()} IRT`
                    : `$${booking.amount}`}
                </td>
                <td className="py-3 pr-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[booking.status]}`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  {booking.status !== "cancelled" && (
                    <form action={setBookingStatus.bind(null, booking.id, "cancelled")}>
                      <button className="text-coral hover:underline">Cancel</button>
                    </form>
                  )}
                  {booking.status === "paid" && (
                    <form action={setBookingStatus.bind(null, booking.id, "confirmed")}>
                      <button className="text-teal hover:underline">Confirm</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(bookings ?? []).length === 0 && (
          <p className="py-6 text-sm text-ink/50">No bookings yet.</p>
        )}
      </div>
    </div>
  );
}
