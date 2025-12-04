import { auth } from "@/lib/auth";

export async function POST(req: Request) {
  const { email } = await req.json();

  const result = await auth.api.forgetPassword({
    body: {
      email,
      redirectTo: "http://localhost:3000/resetpwd",
    },
  });

  return Response.json(result);
}
