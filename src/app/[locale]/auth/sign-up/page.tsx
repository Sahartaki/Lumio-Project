import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AuthForm } from "@/components/auth/AuthForm";

export default async function SignUpPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("auth.signup");

  return (
    <section className="mx-auto max-w-md px-4 py-20 sm:px-6">
      <h1 className="text-2xl font-bold text-ink">{t("headline")}</h1>
      <p className="mt-2 text-ink/65">{t("body")}</p>

      <div className="mt-8">
        <AuthForm
          mode="signup"
          redirectTo="/dashboard"
          labels={{
            fullName: t("fullName"),
            email: t("email"),
            password: t("password"),
            submit: t("submit"),
          }}
        />
      </div>

      <p className="mt-6 text-sm text-ink/65">
        {t("haveAccount")}{" "}
        <Link href="/auth/login" className="font-semibold text-purple">
          {t("loginLink")}
        </Link>
      </p>
    </section>
  );
}
