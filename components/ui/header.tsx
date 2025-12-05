import { auth } from "@/lib/auth";
import HeaderClient from "@/components/ui/headerclient";
import { headers } from "next/headers";

export default async function Header() {
  const h = await headers();

  const session = await auth.api.getSession({
    headers: h,
  });

  // Server-side session

  return <HeaderClient session={session} />;
}
