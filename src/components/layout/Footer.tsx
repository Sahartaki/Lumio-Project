import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");

  return (
    <footer className="border-t border-ink/10 bg-ink text-paper/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand — matches pages 9–10 logo treatment in brand guide */}
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-semibold text-white">
                lumio<span className="text-teal">.</span>
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-wide text-paper/40">
                the story writes itself.
              </span>
            </div>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.15em] text-paper/35">
              AI theory → real-world impact
            </p>
            <a
              href="mailto:hello@lumio.ai"
              className="mt-3 inline-block text-sm text-teal transition hover:text-teal-dark"
            >
              hello@lumio.ai
            </a>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-paper/40">
              {tNav("services")}
            </p>
            <nav className="flex flex-col gap-3 text-sm">
              <Link href="/services/consulting" className="transition hover:text-teal">
                AI Consulting
              </Link>
              <Link href="/services" className="transition hover:text-teal">
                Data Analysis
              </Link>
              <Link href="/services" className="transition hover:text-teal">
                Custom Projects
              </Link>
              <Link href="/services" className="transition hover:text-teal">
                Online Courses
              </Link>
            </nav>
          </div>

          {/* Pages */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-paper/40">
              Pages
            </p>
            <nav className="flex flex-col gap-3 text-sm">
              <Link href="/kids" className="transition hover:text-teal">
                {tNav("kids")}
              </Link>
              <Link href="/about" className="transition hover:text-teal">
                {tNav("about")}
              </Link>
              <Link href="/services/consulting" className="transition hover:text-teal">
                {tNav("bookNow")}
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start gap-3 border-t border-ink/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-paper/35">
            © {new Date().getFullYear()} Lumio. {t("rights")}
          </p>
          <div className="flex gap-4 text-xs text-paper/35">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
