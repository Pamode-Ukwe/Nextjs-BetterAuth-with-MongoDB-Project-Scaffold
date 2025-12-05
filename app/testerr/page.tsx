import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  }); // Component level authentication/middleware

  if (!session) {
    redirect("/login");
  }

  return <h1 className="text-center text-2xl">Welcome {session.user.name}</h1>;
}
