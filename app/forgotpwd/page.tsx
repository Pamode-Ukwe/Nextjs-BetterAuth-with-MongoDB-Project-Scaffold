"use client";

import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { authClient } from "@/lib/auth-client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;

    const parsed = forgotPasswordSchema.safeParse({ email });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      setLoading(false);
      return;
    }

    try {
      const res = await authClient.forgetPassword({
        email,
        redirectTo: "http://localhost:3000/resetpwd",
      });

      console.log("FORGOT PASSWORD RESPONSE:", res);

      toast.success("Reset link sent! Check your email.");
    } catch (err: any) {
      console.error("FORGOT ERROR:", err);
      toast.error(err?.message || "Something went wrong.");
    }
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-xl border p-6 shadow"
      >
        <h1 className="mb-4 text-center text-2xl font-semibold">
          Forgot Password
        </h1>

        <Input
          name="email"
          type="email"
          placeholder="Enter your email"
          required
          disabled={loading}
        />

        <Button className="w-full" type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>
    </div>
  );
}
