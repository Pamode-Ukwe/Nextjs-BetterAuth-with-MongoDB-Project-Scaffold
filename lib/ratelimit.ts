import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Reusable rate limiter factory for shorter limits
export const createRateLimiter = (limit: number, window: string) => {
  return new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(5, "60 s"),
    analytics: true,
  });
};
