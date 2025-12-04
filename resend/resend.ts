import { Resend } from "resend";

const resend = new Resend("re_cPVuViaJ_2Z8GYQa9ZezAcDHpPVdFVpQu");

resend.emails.send({
  from: "onboarding@resend.dev",
  to: "ebenezerukwe@gmail.com",
  subject: "Hello World",
  html: "<p>Congrats on sending your <strong>first email</strong>!</p>",
});
