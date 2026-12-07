
import { NextRequest, NextResponse } from "next/server";

const privateRoutes = ["/profile", "/notes"];
const publicRoutes = ["/sign-in", "/sign-up"];

interface SessionResponse {
  success: boolean;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPrivateRoute = privateRoutes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`),
  );

  const isPublicRoute = publicRoutes.includes(pathname);

  if (!isPrivateRoute && !isPublicRoute) {
    return NextResponse.next();
  }

  let isAuthenticated = false;
  let refreshedCookies: string[] = [];

  try {
    const sessionUrl = new URL("/api/auth/session", request.url);

    const sessionResponse = await fetch(sessionUrl, {
      headers: {
        Cookie: request.headers.get("cookie") ?? "",
      },
      cache: "no-store",
    });

    const sessionData =
      (await sessionResponse.json()) as SessionResponse;

    isAuthenticated =
      sessionResponse.ok && sessionData.success === true;

    refreshedCookies = sessionResponse.headers.getSetCookie();
  } catch {
    isAuthenticated = false;
  }

  let response: NextResponse;

  if (isPrivateRoute && !isAuthenticated) {
    response = NextResponse.redirect(
      new URL("/sign-in", request.url),
    );
  } else if (isPublicRoute && isAuthenticated) {
    response = NextResponse.redirect(
      new URL("/profile", request.url),
    );
  } else {
    response = NextResponse.next();
  }

  for (const cookie of refreshedCookies) {
    response.headers.append("set-cookie", cookie);
  }

  return response;
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/notes/:path*",
    "/sign-in",
    "/sign-up",
  ],
};