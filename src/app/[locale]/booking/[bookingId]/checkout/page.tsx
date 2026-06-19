import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/payments/stripe";
import { finalizeBooking } from "@/lib/payments/finalize";
import { startPayment } from "./actions";
import type { AvailabilitySlot, Booking, Payment, Service } from "@/lib/supabase/types";

type BookingRow = Booking & {
  services: Service | null;
  availability_slots: AvailabilitySlot | null;
};

export default async function CheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; bookingId: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { locale, bookingId } = await params;
  const { status } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("consulting");

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    return (
      <section className="mx-auto max-w-md px-4 py-20 text-center sm:px-6">
        <p className="text-ink/70">{t("loginRequired")}</p>
      </section>
    );
  }

  // Stripe redirects back here before the webhook may have landed (especially
  // in local dev without `stripe listen`) — verify directly as a fallback.
  if (status === "success") {
    const admin = createAdminClient();
    const { data: payment } = await admin
      .from("payments")
      .select("*")
      .eq("booking_id", bookingId)
      .eq("provider", "stripe")
      .order("created_at", { ascending: false })
      .limit(1)
      .single<Payment>();

    if (payment?.provider_ref) {
      const stripeSession = await getStripe().checkout.sessions.retrieve(
        payment.provider_ref,
      );
      if (stripeSession.payment_status === "paid") {
        await finalizeBooking({
          bookingId,
          success: true,
          providerRef: stripeSession.id,
          locale,
        });
      }
    }
  }

  const { data: booking } = await supabase
    .from("bookings")
    .select("*, services(*), availability_slots(*)")
    .eq("id", bookingId)
    .single<BookingRow>();

  if (!booking) {
    return (
      <section className="mx-auto max-w-md px-4 py-20 text-center sm:px-6">
        <p className="text-ink/70">—</p>
      </section>
    );
  }

  const titleKey = locale === "fa" ? "title_fa" : "title_en";
  const formatter = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const priceLabel =
    booking.currency === "IRR"
      ? `${booking.amount.toLocaleString("fa-IR")} تومان`
      : `$${booking.amount}`;

  return (
    <section className="mx-auto max-w-md px-4 py-20 sm:px-6">
      <h1 className="text-2xl font-bold text-ink">
        {booking.services?.[titleKey]}
      </h1>
      {booking.availability_slots && (
        <p className="mt-2 text-ink/65">
          {formatter.format(new Date(booking.availability_slots.start_time))}
        </p>
      )}
      <p className="mt-4 text-3xl font-bold text-purple">{priceLabel}</p>

      {booking.status === "confirmed" && (
        <div className="mt-8 rounded-2xl bg-teal/10 p-5 text-teal">
          ✓ {t("bookButton")}
        </div>
      )}

      {booking.status === "cancelled" && (
        <div className="mt-8 rounded-2xl bg-coral/10 p-5 text-coral">
          <p>✕</p>
          <Link href="/services/consulting" className="mt-3 inline-block font-semibold">
            {t("selectSlot")}
          </Link>
        </div>
      )}

      {booking.status === "pending_payment" && (
        <form action={startPayment.bind(null, bookingId)} className="mt-8">
          <button
            type="submit"
            className="w-full rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark"
          >
            {t("bookButton")}
          </button>
        </form>
      )}
    </section>
  );
}
