import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import clientPromise from "./mongodb";
import { nextCookies } from "better-auth/next-js";

const client = await clientPromise;
const db = client.db("budget-friend");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
    sendResetPassword: async ({ user, url }) => {
      const email = user.email;
      console.log("RESET PASSWORD LINK:", url);
      console.log("RESET EMAIL TO:", email);
      // TODO: send email with Resend, Mailgun, etc.
    },
  },
  features: { passwordReset: { enabled: true } },
  plugins: [nextCookies()],
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
});

// async function createAuth() {
//   const client = await clientPromise; // resolve the MongoClient
//   const db = client.db("myDatabase"); // get the Db object

//   return betterAuth({
//     database: mongodbAdapter(db),
//     emailAndPassword: {
//       enabled: true,
//     },
//     plugins: [nextCookies()],
//   });
// }

// export const auth = await createAuth();
