"use client";

import { Button } from "@/components/ui/button";
import SignOutButton from "@/app/signout/page";
import Link from "next/link";

export default function HeaderClient({ session }: { session: any }) {
  return (
    <header className="flex items-center justify-between p-4">
      <h1 className="text-xl font-semibold">BF</h1>

      {session ? (
        <SignOutButton />
      ) : (
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      )}
    </header>
  );
}
