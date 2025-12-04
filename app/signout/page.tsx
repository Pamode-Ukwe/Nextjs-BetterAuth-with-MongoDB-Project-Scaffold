"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function SignOutButton() {
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut(
      {
        callbackURL: "/", // redirect after logout
      },
      {
        onRequest: () => {
          toast("Signing you out...");
        },
        onSuccess: () => {
          toast.success("Signed out successfully!");
          router.push("/");
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      }
    );
  };

  return (
    <Button
      onClick={handleSignOut}
      variant="outline"
      className="hover:bg-black/80 hover:text-white transition"
    >
      Sign Out
    </Button>
  );
}
