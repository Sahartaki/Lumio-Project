import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthForm } from "@/components/auth/AuthForm";

export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("auth.resetPassword");

  return (
    <section className="mx-auto max-w-md px-4 py-20 sm:px-6">
      <h1 className="text-2xl font-bold text-ink">{t("headline")}</h1>

      <div className="mt-8">
        <AuthForm
          mode="reset"
          redirectTo="/auth/login"
          labels={{ email: t("email"), submit: t("submit") }}
        />
      </div>
    </section>
  );
}
