"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { createBooking } from "@/app/[locale]/services/consulting/actions";
import type { AvailabilitySlot } from "@/lib/supabase/types";

export function SlotPicker({
  slots,
  locale,
  labels,
  isLoggedIn,
}: {
  slots: AvailabilitySlot[];
  locale: string;
  labels: { selectSlot: string; noSlots: string; loginRequired: string; bookButton: string };
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatter = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  async function handleBook() {
    if (!selectedId) return;

    if (!isLoggedIn) {
      router.push(`/auth/login?next=/services/consulting`);
      return;
    }

    setPending(true);
    setError(null);
    const result = await createBooking(selectedId, locale);
    if ("error" in result) {
      setError(result.error);
      setPending(false);
      return;
    }
    router.push(`/booking/${result.bookingId}/checkout`);
  }

  if (slots.length === 0) {
    return <p className="text-ink/60">{labels.noSlots}</p>;
  }

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-ink/70">
        {labels.selectSlot}
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {slots.map((slot) => (
          <button
            key={slot.id}
            type="button"
            onClick={() => setSelectedId(slot.id)}
            className={`rounded-xl border px-4 py-3 text-start text-sm transition ${
              selectedId === slot.id
                ? "border-purple bg-purple/5 text-purple"
                : "border-ink/15 text-ink/80 hover:border-purple/40"
            }`}
          >
            {formatter.format(new Date(slot.start_time))}
          </button>
        ))}
      </div>

      {error && <p className="mt-3 text-sm text-coral">{error}</p>}

      <button
        type="button"
        onClick={handleBook}
        disabled={!selectedId || pending}
        className="mt-6 w-full rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark disabled:opacity-40 sm:w-auto"
      >
        {isLoggedIn ? labels.bookButton : labels.loginRequired}
      </button>
    </div>
  );
}
