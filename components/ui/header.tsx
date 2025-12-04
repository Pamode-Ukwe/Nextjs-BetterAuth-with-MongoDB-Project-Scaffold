import Link from "next/link";
import SignOutButton from "@/app/signout/page";

export default function Header() {
  const isLoggedIn = false; // Get this from your session logic

  return (
    <header className="flex justify-between items-center p-4 border-b">
      <Link href="/" className="text-xl font-bold">
        BF
      </Link>

      <div>
        {isLoggedIn ? (
          <SignOutButton />
        ) : (
          <Link
            href="/login"
            className="px-4 py-2 rounded-md bg-black text-white hover:bg-black/80"
          >
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
