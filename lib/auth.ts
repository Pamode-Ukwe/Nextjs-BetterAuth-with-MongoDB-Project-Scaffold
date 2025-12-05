import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import clientPromise from "./mongodb";
import { nextCookies } from "better-auth/next-js";

export const auth = await (async () => {
  const client = await clientPromise;
  const db = client.db("budget-friend");

  return betterAuth({
    database: mongodbAdapter(db),

    emailAndPassword: {
      enabled: true,
      sendResetPassword: async ({ user, url }) => {
        console.log("RESET LINK:", url);
        console.log("SEND EMAIL TO:", user.email);
      },
    },

    features: {
      passwordReset: { enabled: true },
    },

    plugins: [nextCookies()],

    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID! as string,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET! as string,
      },
    },
  });
})();
