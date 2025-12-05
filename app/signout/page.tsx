"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function SignOutButton() {
  async function handleSignout() {
    await authClient.signOut(
      {},
      {
        onSuccess() {
          toast.success("Signed out successfully!");
          window.location.reload(); // refresh header state
        },
        onError(ctx) {
          toast.error(ctx.error.message);
        },
      }
    );
  }

  return (
    <Button variant="outline" onClick={handleSignout}>
      Sign out
    </Button>
  );
}
