import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "60 s"), // 5 requests per 60 seconds but should be set based on functionality i.e more room for searches for example around 100 and around 25 for something like /api/overview
});

export async function POST(request: Request) {
  // STEP 1: Authenticate
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // 🚦Rate limit per user
  const { success } = await ratelimit.limit(session.user.id);
  if (!success) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  // Safe to continue after limiting rate
  // STEP 2: Parse request body
  const { category, limit } = await request.json();

  if (!category || !limit) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  // STEP 3: Update user's budget in DB
  const client = await clientPromise;
  const db = client.db("budget-friend");

  await db
    .collection("budgets")
    .updateOne(
      { userId: session.user.id, category },
      { $set: { limit } },
      { upsert: true }
    );

  // STEP 4: Respond safely
  return NextResponse.json({
    success: true,
    message: "Budget updated",
    data: { category, limit },
  });
}
// Second protected API route example
