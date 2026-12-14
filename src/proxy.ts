import { NextResponse, type NextRequest } from "next/server";

// Vietnamese has no URL prefix: "/about" is served from app/[lang=vi]/about.
// "/vi/..." is let through rather than redirected because the proxy also sees
// its own rewritten path (a redirect there loops); canonical tags point to "/about".
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (/^\/(vi|en)(\/|$)/.test(pathname)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/vi${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and any path with a file extension (icons, sitemap.xml, robots.txt...).
  matcher: ["/((?!_next/|.*\\.).*)"],
};
