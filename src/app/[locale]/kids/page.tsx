import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function KidsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("kids");

  const features = [
    {
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L15 8.5H22L16.5 12.5L18.5 19.5L12 15.5L5.5 19.5L7.5 12.5L2 8.5H9L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      label: "Playful & fun learning",
    },
    {
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
          <path d="M12 3C7 3 3 7 3 12C3 17 7 21 12 21C17 21 21 17 21 12C21 7 17 3 12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 8V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      label: "No technical background needed",
    },
    {
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
          <path d="M12 4L4 8V12C4 16.4 7.4 20.5 12 21.5C16.6 20.5 20 16.4 20 12V8L12 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      label: "Safe, age-appropriate content",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background blobs */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-teal/8 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-coral/8 blur-3xl" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-28 text-center sm:px-6">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-coral/10 px-4 py-1.5 text-sm font-semibold text-coral">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" />
          {t("eyebrow")}
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {t("headline")}
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/65">
          {t("body")}
        </p>

        {/* Feature pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {features.map((f) => (
            <div
              key={f.label}
              className="flex items-center gap-2.5 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink/70 shadow-sm"
            >
              <span className="text-teal">{f.icon}</span>
              {f.label}
            </div>
          ))}
        </div>

        {/* Visual placeholder */}
        <div className="relative mt-14 aspect-video w-full max-w-md overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-br from-teal via-purple to-coral opacity-80" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <svg className="mx-auto h-12 w-12 opacity-80" viewBox="0 0 48 48" fill="none">
                <path d="M24 8L6 18V30C6 38.8 14.1 46.3 24 47.9C33.9 46.3 42 38.8 42 30V18L24 8Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 24L21 29L32 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p className="mt-3 text-sm font-semibold opacity-80">Coming soon</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <a
          href="mailto:hello@lumio.ai"
          className="mt-12 inline-flex items-center gap-2 rounded-full bg-teal px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal/20 transition duration-200 hover:-translate-y-0.5 hover:bg-teal-dark"
        >
          {t("cta")}
          <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none"><path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </a>
      </div>
    </section>
  );
}
