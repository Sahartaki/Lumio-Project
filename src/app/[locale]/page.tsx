import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

function ConsultingIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 28 28" fill="none">
      <path d="M23 5H5C3.9 5 3 5.9 3 7V18C3 19.1 3.9 20 5 20H9L13 24L17 20H23C24.1 20 25 19.1 25 18V7C25 5.9 24.1 5 23 5Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.5 12.5H18.5M9.5 9H18.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
    </svg>
  );
}

function DataIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 28 28" fill="none">
      <path d="M3 22H25M7 22V15M12 22V9M17 22V13M22 22V7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ProjectsIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 28 28" fill="none">
      <path d="M5 5H23C24.1 5 25 5.9 25 7V21C25 22.1 24.1 23 23 23H5C3.9 23 3 22.1 3 21V7C3 5.9 3.9 5 5 5Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 13L12.5 16.5L19 10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function CoursesIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 28 28" fill="none">
      <path d="M14 4L3 9.5L14 15L25 9.5L14 4Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 9.5V19.5M25 9.5V19.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
      <path d="M9 12V21C9 21 11 23 14 23C17 23 19 21 19 21V12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const SERVICE_ICONS = {
  consulting: ConsultingIcon,
  dataAnalysis: DataIcon,
  customProjects: ProjectsIcon,
  courses: CoursesIcon,
};

const SERVICE_ICON_COLORS: Record<string, string> = {
  consulting: "text-purple bg-purple/10 group-hover:bg-purple group-hover:text-white",
  dataAnalysis: "text-teal bg-teal/10 group-hover:bg-teal group-hover:text-white",
  customProjects: "text-coral bg-coral/10 group-hover:bg-coral group-hover:text-white",
  courses: "text-purple bg-purple/10 group-hover:bg-purple group-hover:text-white",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tServices = await getTranslations("services");

  const services = [
    ["consulting", "/services/consulting", false],
    ["dataAnalysis", "/services", true],
    ["customProjects", "/services", true],
    ["courses", "/services", true],
  ] as const;

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-paper">
        {/* Radial gradient backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-5%,rgba(83,74,183,0.11),transparent)]" />
        <div className="pointer-events-none absolute -top-48 -right-48 h-[600px] w-[600px] rounded-full bg-purple/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 -left-48 h-[600px] w-[600px] rounded-full bg-teal/8 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:py-36">
          {/* Eyebrow pill */}
          <span className="inline-flex items-center gap-2 rounded-full border border-purple/25 bg-purple/8 px-4 py-1.5 text-sm font-semibold text-purple">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            {t("eyebrow")}
          </span>

          {/* Brand hero statement — from brand guide p.7 */}
          <h1 className="mt-6 font-display text-6xl font-bold leading-none tracking-tight text-ink sm:text-7xl lg:text-8xl">
            The story{" "}
            <span className="relative inline-block">
              writes itself
              <span className="text-teal">.</span>
            </span>
          </h1>

          {/* Supporting headline */}
          <p className="mx-auto mt-6 max-w-xl text-xl font-semibold text-ink/70 sm:text-2xl">
            {t("headline")}
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink/55 sm:text-lg">
            {t("subheadline")}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/services/consulting"
              className="rounded-full bg-purple px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple/25 transition duration-200 hover:-translate-y-0.5 hover:bg-purple-dark active:translate-y-0"
            >
              {t("ctaPrimary")}
            </Link>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-8 py-3.5 text-sm font-semibold text-ink transition duration-200 hover:border-purple/40 hover:text-purple"
            >
              {t("ctaSecondary")}
              <svg className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" viewBox="0 0 14 14" fill="none">
                <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trust band ── */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <p className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.2em] text-teal">
            {t("trustEyebrow")}
          </p>
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
            <div>
              <p className="text-5xl font-bold tracking-tight text-white">5+</p>
              <p className="mt-2 text-sm text-paper/55">Years of AI Research</p>
            </div>
            <div>
              <p className="text-5xl font-bold tracking-tight text-white">4+</p>
              <p className="mt-2 text-sm text-paper/55">Years of Data Analysis</p>
            </div>
            <div>
              <p className="text-5xl font-bold tracking-tight text-white">1:1</p>
              <p className="mt-2 text-sm text-paper/55">Personalized Sessions</p>
            </div>
          </div>
          <p className="mx-auto mt-10 max-w-lg text-center text-sm text-paper/50">
            {t("trustBody")}
          </p>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
            {t("servicesEyebrow")}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
            {t("servicesHeadline")}
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([key, href, comingSoon]) => {
            const Icon = SERVICE_ICONS[key];
            const iconStyle = SERVICE_ICON_COLORS[key];
            return (
              <Link
                key={key}
                href={href}
                className="group flex flex-col rounded-2xl border border-ink/8 bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1.5 hover:border-purple/20 hover:shadow-xl"
              >
                <div className={`mb-5 w-fit rounded-xl p-2.5 transition duration-200 ${iconStyle}`}>
                  <Icon />
                </div>
                {comingSoon && (
                  <span className="mb-3 inline-block w-fit rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold text-coral">
                    {tServices("comingSoon")}
                  </span>
                )}
                <h3 className="text-base font-semibold text-ink transition group-hover:text-purple">
                  {tServices(`${key}.title`)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
                  {tServices(`${key}.description`)}
                </p>
                {!comingSoon && (
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-purple opacity-0 transition duration-200 group-hover:opacity-100">
                    {tServices("bookNow")}
                    <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none"><path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── About snippet ── */}
      <section className="bg-purple/5">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-4 py-24 sm:px-6 md:grid-cols-[1fr_1.4fr]">
          {/* Photo placeholder with floating badge */}
          <div className="relative mx-auto w-full max-w-[260px] md:mx-0">
            <div className="aspect-square w-full rounded-3xl bg-gradient-to-br from-purple via-purple-dark to-teal opacity-90" />
            <div className="absolute -bottom-4 -right-4 rounded-2xl border border-white bg-white p-4 shadow-xl">
              <p className="text-xs font-semibold text-teal">Combined experience</p>
              <p className="mt-0.5 text-xl font-bold text-ink">9+ years</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple">
              {t("aboutEyebrow")}
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-snug text-ink sm:text-4xl">
              {t("aboutHeadline")}
            </h2>
            <p className="mt-5 leading-relaxed text-ink/65">{t("aboutBody")}</p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-1.5 font-semibold text-purple transition hover:text-purple-dark"
            >
              {t("aboutCta")}
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center sm:px-14">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {t("finalCtaHeadline")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-paper/55">
            {t("finalCtaBody")}
          </p>
          <Link
            href="/services/consulting"
            className="mt-10 inline-block rounded-full bg-teal px-9 py-4 text-sm font-semibold text-white shadow-lg shadow-teal/20 transition duration-200 hover:-translate-y-0.5 hover:bg-teal-dark"
          >
            {t("finalCtaButton")}
          </Link>
        </div>
      </section>
    </>
  );
}
