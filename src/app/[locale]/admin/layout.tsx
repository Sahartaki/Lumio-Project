import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Link } from "@/i18n/navigation";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isSupabaseConfigured()) {
    redirect(`/${locale}`);
  }

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    redirect(`/${locale}/auth/login?next=/${locale}/admin`);
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();

  if (profile?.role !== "admin") {
    redirect(`/${locale}`);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav className="mb-8 flex items-center gap-6 border-b border-ink/10 pb-4 text-sm font-medium">
        <Link href="/admin" className="text-ink/80 hover:text-purple">
          Overview
        </Link>
        <Link href="/admin/availability" className="text-ink/80 hover:text-purple">
          Availability
        </Link>
        <Link href="/admin/bookings" className="text-ink/80 hover:text-purple">
          Bookings
        </Link>
      </nav>
      {children}
    </div>
  );
}
