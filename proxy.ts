
import { NextRequest, NextResponse } from "next/server";
import { parseSetCookie } from "cookie";

import { checkSession } from "./lib/api/serverApi";

const privateRoutes = ["/profile", "/notes"];
const publicRoutes = ["/sign-in", "/sign-up"];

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

  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  let isAuthenticated = Boolean(accessToken);
  let refreshedCookies: ReturnType<typeof parseSetCookie>[] = [];

  if (!accessToken && refreshToken) {
    try {
      const sessionResponse = await checkSession(
        request.headers.get("cookie") ?? "",
      );

      isAuthenticated =
        sessionResponse.status >= 200 &&
        sessionResponse.status < 300;

      const setCookie = sessionResponse.headers["set-cookie"];

      if (setCookie) {
        const cookieArray = Array.isArray(setCookie)
          ? setCookie
          : [setCookie];

        refreshedCookies = cookieArray.map((cookie) =>
          parseSetCookie(cookie),
        );
      }
    } catch {
      isAuthenticated = false;
    }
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
    if (cookie.value) {
      response.cookies.set(cookie.name, cookie.value, {
        ...(cookie.domain && { domain: cookie.domain }),
        ...(cookie.path && { path: cookie.path }),
        ...(cookie.expires && { expires: cookie.expires }),
        ...(cookie.maxAge !== undefined && {
          maxAge: cookie.maxAge,
        }),
        ...(cookie.httpOnly !== undefined && {
          httpOnly: cookie.httpOnly,
        }),
        ...(cookie.secure !== undefined && {
          secure: cookie.secure,
        }),
        ...(cookie.sameSite && {
          sameSite: cookie.sameSite,
        }),
      });
    }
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