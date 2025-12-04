// middleware.ts
import { auth } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export default async function middleware(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers });

  const isLoggedIn = !!session?.session;

  const publicRoutes = ["/", "/login", "/signup", "/forgotpwd", "/resetpwd"];

  if (!isLoggedIn && !publicRoutes.includes(req.nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
  runtime: "nodejs",
};
// If you get and error related to the runtime, ensure that your Next.js version supports the "nodejs" runtime in middleware.
// Do this at the top of the route: export const runtime = "nodejs";
