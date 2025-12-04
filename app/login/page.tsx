"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FaGoogle } from "react-icons/fa";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);

    const values = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    const parsed = loginSchema.safeParse(values);

    if (!parsed.success) {
      setLoading(false);
      toast.error(parsed.error.issues[0].message);
      return;
    }

    await authClient.signIn.email(
      {
        email: values.email,
        password: values.password,
        callbackURL: "/verified",
      },
      {
        onRequest: () => {
          toast("Signing you in...");
        },
        onSuccess: () => {
          toast.success("Logged in successfully!");
          router.push("/verified");
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      }
    );

    setLoading(false);
  }
  const handleLoginWithGoogle = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/verified",
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-xl border p-6 shadow"
      >
        <h1 className="mb-4 text-center text-2xl font-semibold">
          Welcome back
        </h1>

        <Input
          name="email"
          type="email"
          placeholder="Email"
          required
          disabled={loading}
        />
        <Input
          name="password"
          type="password"
          placeholder="Password"
          required
          disabled={loading}
        />

        <Button className="w-full" type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          <a href="/forgotpwd" className="hover:text-black">
            Forgot password?
          </a>
        </p>
        <p className="text-center text-sm text-muted-foreground">
          Don’t have an account?{" "}
          <a href="/signup" className="underline hover:text-black">
            Sign up
          </a>
        </p>
        <div className="text-xs text-gray-800 w-fit mx-auto font-semibold">
          OR
        </div>

        <Button
          className="w-full bg-white text-black hover:bg-black/80 hover:text-white"
          onClick={handleLoginWithGoogle}
          disabled={loading}
          type="button"
        >
          <FaGoogle />
          Continue with Google
        </Button>
      </form>
    </div>
  );
}
