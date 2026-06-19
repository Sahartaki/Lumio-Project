import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AuthForm } from "@/components/auth/AuthForm";

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string }>;
}) {
  const { locale } = await params;
  const { next } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("auth.login");

  // `next` (set by the proxy redirect) is locale-prefixed (e.g. /fa/dashboard);
  // next-intl's router re-adds the current locale, so strip the prefix here.
  const redirectTo = next ? next.replace(/^\/(fa|en)/, "") || "/" : "/dashboard";

  return (
    <section className="mx-auto max-w-md px-4 py-20 sm:px-6">
      <h1 className="text-2xl font-bold text-ink">{t("headline")}</h1>

      <div className="mt-8">
        <AuthForm
          mode="login"
          redirectTo={redirectTo}
          labels={{
            email: t("email"),
            password: t("password"),
            submit: t("submit"),
          }}
        />
      </div>

      <div className="mt-6 flex flex-col gap-2 text-sm text-ink/65">
        <Link href="/auth/reset-password" className="font-semibold text-purple">
          {t("forgotPassword")}
        </Link>
        <p>
          {t("noAccount")}{" "}
          <Link href="/auth/sign-up" className="font-semibold text-purple">
            {t("signupLink")}
          </Link>
        </p>
      </div>
    </section>
  );
}
