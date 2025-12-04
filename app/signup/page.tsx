"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { FaGoogle } from "react-icons/fa";

const signUpSchema = z
  .object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Passwords must match"),
    name: z.string().min(2, "Name is too short"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const values = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      confirmPassword: formData.get("confirmPassword") as string,
      name: formData.get("name") as string,
    };

    const parsed = signUpSchema.safeParse(values);

    if (!parsed.success) {
      setLoading(false);
      toast.error(parsed.error.issues[0].message);
      return;
    }

    await authClient.signUp.email(
      {
        email: values.email,
        password: values.password,
        name: values.name,
        callbackURL: "/verified",
      },
      {
        onRequest: () => {
          toast("Creating account...", { duration: 3000 });
        },
        onSuccess: () => {
          toast.success("Successful!");
          router.push("/verified");
        },
        onError: (ctx) => {
          toast.error(ctx.error.message || "Account not created");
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
          Create an Account
        </h1>

        <Input name="name" placeholder="Name" disabled={loading} />
        <Input
          name="email"
          placeholder="Email"
          type="email"
          disabled={loading}
        />
        <Input
          name="password"
          placeholder="Password"
          type="password"
          disabled={loading}
        />
        <Input
          name="confirmPassword"
          placeholder="Confirm password"
          type="password"
          disabled={loading}
        />

        <Button className="w-full" disabled={loading} type="submit">
          {loading ? "Creating..." : "Sign Up"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <a href="/login" className="underline hover:text-black">
            Login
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
