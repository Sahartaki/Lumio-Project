import { Resend } from "resend";

export async function sendBookingConfirmationEmail(params: {
  to: string;
  fullName: string | null;
  startTime: string;
  locale: string;
}) {
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL) {
    return; // Email is optional until Resend is configured.
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const formatter = new Intl.DateTimeFormat(
    params.locale === "fa" ? "fa-IR" : "en-US",
    { dateStyle: "full", timeStyle: "short" },
  );
  const when = formatter.format(new Date(params.startTime));

  const isFa = params.locale === "fa";
  const subject = isFa
    ? "رزرو مشاوره شما تایید شد"
    : "Your Lumio consulting session is confirmed";
  const body = isFa
    ? `سلام${params.fullName ? " " + params.fullName : ""}،\n\nجلسه مشاوره شما برای ${when} تایید شد. به‌زودی منتظر شما هستم.\n\nlumio.`
    : `Hi${params.fullName ? " " + params.fullName : ""},\n\nYour Lumio consulting session is confirmed for ${when}. Looking forward to it.\n\nlumio.`;

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL,
    to: params.to,
    subject,
    text: body,
  });
}
