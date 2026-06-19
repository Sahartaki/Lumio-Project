import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { LogoutButton } from "@/components/layout/LogoutButton";

export async function HeaderAuthLinks() {
  const t = await getTranslations("nav");
  const user = isSupabaseConfigured()
    ? (await (await createClient()).auth.getUser()).data.user
    : null;

  if (user) {
    return (
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Link
          href="/dashboard"
          className="text-sm font-medium text-ink/80 transition hover:text-purple"
        >
          {t("dashboard")}
        </Link>
        <LogoutButton label={t("logout")} />
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-3 sm:flex">
      <Link
        href="/auth/login"
        className="text-sm font-medium text-ink/80 transition hover:text-purple"
      >
        {t("login")}
      </Link>
      <Link
        href="/services/consulting"
        className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-dark"
      >
        {t("bookNow")}
      </Link>
    </div>
  );
}
