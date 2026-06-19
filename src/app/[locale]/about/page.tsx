import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { ReactElement } from "react";

const VALUE_ICONS: Record<string, ReactElement> = {
  Clarity: (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L12.5 7.5H18L13.5 11L15.5 17L10 13.5L4.5 17L6.5 11L2 7.5H7.5L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Humanity: (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none">
      <path d="M10 17C10 17 3 12.5 3 7.5C3 5 5 3 7.5 3C9 3 10 4 10 4C10 4 11 3 12.5 3C15 3 17 5 17 7.5C17 12.5 10 17 10 17Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Excitement: (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none">
      <path d="M10 2V6M10 14V18M2 10H6M14 10H18M4.5 4.5L7.5 7.5M12.5 12.5L15.5 15.5M15.5 4.5L12.5 7.5M7.5 12.5L4.5 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Accessibility: (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="4" r="2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M5 8H15M10 8V18M7 13H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Honesty: (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L12 7H18L13 11L15 17L10 13.5L5 17L7 11L2 7H8L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

const VALUE_COLORS = [
  "border-purple/20 bg-purple/5",
  "border-teal/20 bg-teal/5",
  "border-coral/20 bg-coral/5",
  "border-purple/20 bg-purple/5",
  "border-teal/20 bg-teal/5",
];

const VALUE_ICON_COLORS = [
  "text-purple bg-purple/10",
  "text-teal bg-teal/10",
  "text-coral bg-coral/10",
  "text-purple bg-purple/10",
  "text-teal bg-teal/10",
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const values = t.raw("values") as { title: string; body: string }[];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(83,74,183,0.09),transparent)]" />
        <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <div className="grid items-center gap-12 sm:grid-cols-[240px_1fr]">
            {/* Photo placeholder */}
            <div className="relative mx-auto w-full max-w-[240px] sm:mx-0">
              <div className="aspect-square w-full rounded-3xl bg-gradient-to-br from-purple via-purple-dark to-teal" />
              <div className="absolute -bottom-3 -right-3 rounded-2xl border border-white bg-white p-3 shadow-lg">
                <p className="text-xs font-semibold text-purple">AI & Data</p>
                <p className="text-base font-bold text-ink">9+ years</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
                {t("eyebrow")}
              </p>
              <h1 className="mt-3 text-4xl font-bold leading-tight text-ink sm:text-5xl">
                {t("headline")}
              </h1>
              <p className="mt-5 leading-relaxed text-ink/65">
                {t("bodyPlaceholder")}
              </p>

              {/* Quick stat pills */}
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-purple/20 bg-purple/8 px-4 py-1.5 text-sm font-semibold text-purple">
                  5+ years AI Research
                </span>
                <span className="rounded-full border border-teal/20 bg-teal/8 px-4 py-1.5 text-sm font-semibold text-teal">
                  4+ years Data Analysis
                </span>
              </div>

              <Link
                href="/services/consulting"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-purple px-7 py-3 text-sm font-semibold text-white shadow-sm shadow-purple/20 transition hover:bg-purple-dark"
              >
                Book a consulting session
                <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none"><path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">
          {t("valuesHeadline")}
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <div
              key={value.title}
              className={`rounded-2xl border p-6 ${VALUE_COLORS[i % VALUE_COLORS.length]}`}
            >
              <div className={`mb-4 w-fit rounded-lg p-2 ${VALUE_ICON_COLORS[i % VALUE_ICON_COLORS.length]}`}>
                {VALUE_ICONS[value.title] ?? (
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                )}
              </div>
              <h3 className="font-semibold text-ink">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{value.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
