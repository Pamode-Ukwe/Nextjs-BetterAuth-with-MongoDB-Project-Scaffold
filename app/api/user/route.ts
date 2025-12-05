import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // 🚧 1. Protect the route (server-side)
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  // ❌ 2. Block unauthorized users
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // 3. Rate limiting logic would go here (omitted for brevity)
  // ✅ 4. Authenticated user can access data
  return NextResponse.json({
    message: "Welcome!",
    user: session.user, // includes id, email, etc.
  });
}
// API route protection example with user fetching
// rate limiting
