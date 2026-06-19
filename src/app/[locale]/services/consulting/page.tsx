import { getTranslations, setRequestLocale } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SlotPicker } from "@/components/booking/SlotPicker";
import type { AvailabilitySlot, Service } from "@/lib/supabase/types";

export default async function ConsultingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("consulting");

  let service: Service | null = null;
  let slots: AvailabilitySlot[] = [];
  let isLoggedIn = false;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();
    isLoggedIn = Boolean(userData.user);

    const { data: serviceData } = await supabase
      .from("services")
      .select("*")
      .eq("slug", "consulting")
      .single<Service>();
    service = serviceData ?? null;

    if (service) {
      const { data: slotsData } = await supabase
        .from("availability_slots")
        .select("*")
        .eq("service_id", service.id)
        .eq("is_booked", false)
        .gte("start_time", new Date().toISOString())
        .order("start_time", { ascending: true })
        .returns<AvailabilitySlot[]>();
      slots = slotsData ?? [];
    }
  }

  const price = service
    ? locale === "fa"
      ? `${service.price_irr.toLocaleString("fa-IR")} تومان`
      : `$${service.price_usd}`
    : null;

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
        {t("headline")}
      </h1>
      <p className="mt-5 text-ink/70">{t("description")}</p>

      <div className="mt-8 flex flex-wrap gap-8 rounded-2xl border border-ink/10 bg-white p-6">
        <div>
          <p className="text-xs font-semibold uppercase text-ink/45">
            {t("durationLabel")}
          </p>
          <p className="mt-1 text-lg font-semibold text-ink">
            {t("duration")}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-ink/45">
            {t("priceLabel")}
          </p>
          <p className="mt-1 text-lg font-semibold text-ink">
            {price ?? "—"}
          </p>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold text-ink">
          {t("whatYouGetHeadline")}
        </h2>
        <ul className="mt-3 space-y-2">
          {(t.raw("whatYouGet") as string[]).map((item) => (
            <li key={item} className="flex gap-2 text-ink/70">
              <span className="text-teal">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 rounded-2xl border border-ink/10 bg-white p-6">
        {service ? (
          <SlotPicker
            slots={slots}
            locale={locale}
            isLoggedIn={isLoggedIn}
            labels={{
              selectSlot: t("selectSlot"),
              noSlots: t("noSlots"),
              loginRequired: t("loginRequired"),
              bookButton: t("bookButton"),
            }}
          />
        ) : (
          <p className="text-ink/60">{t("noSlots")}</p>
        )}
      </div>

      <p className="mt-8 text-sm text-ink/45">{t("comingSoonNote")}</p>
    </section>
  );
}
