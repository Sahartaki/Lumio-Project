import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

function ConsultingIcon() {
  return (
    <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
      <path d="M26 5H6C4.9 5 4 5.9 4 7V20C4 21.1 4.9 22 6 22H10L14 26L18 22H26C27.1 22 28 21.1 28 20V7C28 5.9 27.1 5 26 5Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10.5 13.5H21.5M10.5 10H21.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
    </svg>
  );
}

function DataIcon() {
  return (
    <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
      <path d="M4 26H28M8 26V18M13 26V10M18 26V15M23 26V8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ProjectsIcon() {
  return (
    <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
      <path d="M6 6H26C27.1 6 28 6.9 28 8V24C28 25.1 27.1 26 26 26H6C4.9 26 4 25.1 4 24V8C4 6.9 4.9 6 6 6Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M11 15.5L14.5 19L21 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function CoursesIcon() {
  return (
    <svg className="h-8 w-8" viewBox="0 0 32 32" fill="none">
      <path d="M16 5L4 11L16 17L28 11L16 5Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 11V22M28 11V22" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
      <path d="M10 14.5V24C10 24 12.5 27 16 27C19.5 27 22 24 22 24V14.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const SERVICE_CONFIGS = [
  {
    key: "consulting",
    href: "/services/consulting",
    live: true,
    Icon: ConsultingIcon,
    iconClass: "text-purple bg-purple/10",
    borderClass: "hover:border-purple/30",
  },
  {
    key: "dataAnalysis",
    href: "/services",
    live: false,
    Icon: DataIcon,
    iconClass: "text-teal bg-teal/10",
    borderClass: "hover:border-teal/30",
  },
  {
    key: "customProjects",
    href: "/services",
    live: false,
    Icon: ProjectsIcon,
    iconClass: "text-coral bg-coral/10",
    borderClass: "hover:border-coral/20",
  },
  {
    key: "courses",
    href: "/services",
    live: false,
    Icon: CoursesIcon,
    iconClass: "text-purple bg-purple/10",
    borderClass: "hover:border-purple/30",
  },
] as const;

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");

  return (
    <>
      {/* Page header */}
      <section className="relative overflow-hidden bg-paper">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(83,74,183,0.09),transparent)]" />
        <div className="relative mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
            {t("eyebrow")}
          </p>
          <h1 className="mt-3 text-4xl font-bold text-ink sm:text-5xl">
            {t("headline")}
          </h1>
          <p className="mt-5 text-lg text-ink/65">{t("subheadline")}</p>
        </div>
      </section>

      {/* Service cards */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {SERVICE_CONFIGS.map(({ key, href, live, Icon, iconClass, borderClass }) => (
            <div
              key={key}
              className={`flex flex-col rounded-2xl border border-ink/8 bg-white p-8 shadow-sm transition duration-200 ${!live ? "" : "hover:-translate-y-1 hover:shadow-lg"} ${borderClass}`}
            >
              <div className={`mb-6 w-fit rounded-xl p-3 ${iconClass}`}>
                <Icon />
              </div>

              {!live && (
                <span className="mb-3 inline-block w-fit rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold text-coral">
                  {t("comingSoon")}
                </span>
              )}

              <h2 className="text-xl font-semibold text-ink">
                {t(`${key}.title`)}
              </h2>
              <p className="mt-3 flex-1 leading-relaxed text-ink/60">
                {t(`${key}.description`)}
              </p>

              <div className="mt-7">
                {live ? (
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full bg-purple px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-purple/20 transition hover:bg-purple-dark"
                  >
                    {t("learnMore")}
                    <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none"><path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Link>
                ) : (
                  <span className="inline-block rounded-full bg-ink/5 px-6 py-2.5 text-sm font-semibold text-ink/35">
                    {t("comingSoon")}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
