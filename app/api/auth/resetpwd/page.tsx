import { auth } from "@/lib/auth";

export async function POST(req: Request) {
  const { newPassword, token } = await req.json();

  const result = await auth.api.resetPassword({
    body: {
      newPassword,
    },
    query: {
      token,
    },
  });

  return Response.json(result);
}
