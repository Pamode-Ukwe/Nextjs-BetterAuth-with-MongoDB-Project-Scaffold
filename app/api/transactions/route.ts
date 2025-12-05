import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import { createRateLimiter } from "@/lib/ratelimit";
//import { headers } from "next/headers";

// 5 writes per minute per user
const limiter = createRateLimiter(5, "60 s");

export async function POST(request: Request) {
  // Get headers (required by BetterAuth)
  //const requestHeaders = headers();

  // Authenticate (BetterAuth requires headers explicitly)
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // 🚦 2. Rate limiting
  const { success } = await limiter.limit(session.user.id);

  if (!success) {
    return NextResponse.json(
      { error: "Too many requests — try again later." },
      { status: 429 }
    );
  }

  // Buisness logic to store transaction
  const body = await request.json();

  const transaction = {
    userId: session.user.id,
    amount: body.amount,
    category: body.category,
    date: new Date(),
  };

  return NextResponse.json({
    success: true,
    transaction,
  });
}
// Protected API route with Rate limiting example
