import { Link } from "@/i18n/navigation";

export default function AdminOverviewPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Admin</h1>
      <p className="mt-2 text-ink/65">
        Manage bookable time slots and review consulting bookings.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/availability"
          className="rounded-2xl border border-ink/10 bg-white p-6 hover:border-purple/40"
        >
          <h2 className="font-semibold text-ink">Availability</h2>
          <p className="mt-1 text-sm text-ink/60">
            Add or remove bookable consulting slots.
          </p>
        </Link>
        <Link
          href="/admin/bookings"
          className="rounded-2xl border border-ink/10 bg-white p-6 hover:border-purple/40"
        >
          <h2 className="font-semibold text-ink">Bookings</h2>
          <p className="mt-1 text-sm text-ink/60">
            View and manage customer bookings.
          </p>
        </Link>
      </div>
    </div>
  );
}
