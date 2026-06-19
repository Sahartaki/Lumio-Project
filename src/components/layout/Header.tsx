import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { HeaderAuthLinks } from "@/components/layout/HeaderAuthLinks";
import { MobileMenu } from "@/components/layout/MobileMenu";

export async function Header() {
  const t = await getTranslations("nav");

  const navLinks = (
    <>
      <Link
        href="/services"
        className="transition duration-150 hover:text-purple"
      >
        {t("services")}
      </Link>
      <Link
        href="/kids"
        className="transition duration-150 hover:text-purple"
      >
        {t("kids")}
      </Link>
      <Link
        href="/about"
        className="transition duration-150 hover:text-purple"
      >
        {t("about")}
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-ink/8 bg-paper/95 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink/70 md:flex">
          {navLinks}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <HeaderAuthLinks />
          <Link
            href="/services/consulting"
            className="rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-purple/20 transition duration-150 hover:bg-purple-dark"
          >
            {t("bookNow")}
          </Link>
        </div>

        {/* Mobile menu */}
        <MobileMenu>
          <nav className="flex flex-col gap-4 text-sm font-medium text-ink/80">
            {navLinks}
          </nav>
          <div className="border-t border-ink/8 pt-4">
            <Link
              href="/services/consulting"
              className="block w-full rounded-full bg-purple px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-purple-dark"
            >
              {t("bookNow")}
            </Link>
          </div>
          <div className="flex items-center gap-3 border-t border-ink/8 pt-4">
            <LanguageSwitcher />
          </div>
          <HeaderAuthLinks />
        </MobileMenu>
      </div>
    </header>
  );
}
