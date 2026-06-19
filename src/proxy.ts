import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { updateSession } from "./lib/supabase/middleware";

const handleIntl = createMiddleware(routing);

const ADMIN_PATH = /^\/(fa|en)\/admin(\/|$)/;
const DASHBOARD_PATH = /^\/(fa|en)\/dashboard(\/|$)/;

export default async function middleware(request: NextRequest) {
  const intlResponse = handleIntl(request);
  const { response, user } = await updateSession(request, intlResponse);

  const { pathname } = request.nextUrl;
  const locale = pathname.split("/")[1] || routing.defaultLocale;

  if (!user && (ADMIN_PATH.test(pathname) || DASHBOARD_PATH.test(pathname))) {
    const loginUrl = new URL(`/${locale}/auth/login`, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
