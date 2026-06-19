import { getTranslations, setRequestLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { AvailabilitySlot, Booking, Service } from "@/lib/supabase/types";

type BookingRow = Booking & {
  services: Service | null;
  availability_slots: AvailabilitySlot | null;
};

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dashboard");

  if (!isSupabaseConfigured()) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h1 className="text-2xl font-bold text-ink">{t("headline")}</h1>
        <p className="mt-4 text-ink/65">{t("empty")}</p>
      </section>
    );
  }

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    redirect({ href: "/auth/login", locale });
  }

  const { data: bookings } = await supabase
    .from("bookings")
    .select("*, services(*), availability_slots(*)")
    .order("created_at", { ascending: false })
    .returns<BookingRow[]>();

  const titleKey = locale === "fa" ? "title_fa" : "title_en";
  const dateFormatter = new Intl.DateTimeFormat(
    locale === "fa" ? "fa-IR" : "en-US",
    { dateStyle: "medium", timeStyle: "short" },
  );

  // eslint-disable-next-line react-hooks/purity -- server component, re-evaluated fresh per request
  const now = Date.now();
  const upcoming = (bookings ?? []).filter(
    (b) =>
      b.availability_slots &&
      new Date(b.availability_slots.start_time).getTime() >= now &&
      b.status !== "cancelled",
  );
  const past = (bookings ?? []).filter((b) => !upcoming.includes(b));

  function BookingCard({ booking }: { booking: BookingRow }) {
    return (
      <div className="rounded-2xl border border-ink/10 bg-white p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-ink">
            {booking.services?.[titleKey] ?? "—"}
          </h3>
          <span className="rounded-full bg-purple/10 px-3 py-1 text-xs font-semibold text-purple">
            {t(`status.${booking.status}`)}
          </span>
        </div>
        {booking.availability_slots && (
          <p className="mt-2 text-sm text-ink/65">
            {dateFormatter.format(
              new Date(booking.availability_slots.start_time),
            )}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-2xl font-bold text-ink">{t("headline")}</h1>

      {(bookings ?? []).length === 0 ? (
        <p className="mt-6 text-ink/65">{t("empty")}</p>
      ) : (
        <div className="mt-8 space-y-10">
          <div>
            <h2 className="text-lg font-semibold text-ink/80">
              {t("upcoming")}
            </h2>
            <div className="mt-4 space-y-3">
              {upcoming.length === 0 && (
                <p className="text-sm text-ink/50">{t("empty")}</p>
              )}
              {upcoming.map((b) => (
                <BookingCard key={b.id} booking={b} />
              ))}
            </div>
          </div>

          {past.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-ink/80">
                {t("past")}
              </h2>
              <div className="mt-4 space-y-3">
                {past.map((b) => (
                  <BookingCard key={b.id} booking={b} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
