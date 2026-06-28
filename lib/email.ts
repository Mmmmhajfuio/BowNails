// Sends an email notification using the Resend API (https://resend.com).
// Uses plain fetch so no extra npm dependency is required.
//
// Setup (one-time):
//   1. Create a free account at https://resend.com
//   2. Get an API key from the dashboard
//   3. Add these to your hosting provider's environment variables
//      (and to a local .env.local file for local testing):
//        RESEND_API_KEY=re_xxxxxxxxxxxx
//        OWNER_EMAIL=the-salon-owner@example.com
//        RESEND_FROM_EMAIL=Bow Nails <onboarding@resend.dev>
//   On Resend's free tier you can send from "onboarding@resend.dev" without
//   verifying a custom domain — good enough to get notifications working
//   immediately. Verifying your own domain later lets you send from a
//   bownails.gr address instead.

interface ReservationEmailInput {
  id: string
  service: string
  date: string
  time: string
  name: string
  phone: string
  notes: string
}

function formatDateForEmail(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString("el-GR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
}

export async function sendReservationNotificationEmail(reservation: ReservationEmailInput) {
  const apiKey = process.env.RESEND_API_KEY
  const ownerEmail = process.env.OWNER_EMAIL
  const fromEmail = process.env.RESEND_FROM_EMAIL ?? "Bow Nails <onboarding@resend.dev>"

  if (!apiKey || !ownerEmail) {
    // Not configured yet — skip silently instead of breaking the booking flow.
    console.warn(
      "[email] RESEND_API_KEY ή OWNER_EMAIL δεν έχουν ρυθμιστεί — δεν στάλθηκε email ειδοποίησης."
    )
    return { sent: false as const, reason: "not_configured" as const }
  }

  const subject = `Νέο ραντεβού: ${reservation.name} — ${formatDateForEmail(reservation.date)} ${reservation.time}`

  const html = `
    <div style="font-family: sans-serif; font-size: 15px; color: #222; line-height: 1.6;">
      <h2 style="margin-bottom: 4px;">Νέο ραντεβού στο Bow Nails</h2>
      <p style="color: #666; margin-top: 0;">Κωδικός: <code>${reservation.id}</code></p>
      <table style="border-collapse: collapse; margin-top: 12px;">
        <tr><td style="padding: 4px 12px 4px 0; color: #666;">Υπηρεσία</td><td><strong>${reservation.service}</strong></td></tr>
        <tr><td style="padding: 4px 12px 4px 0; color: #666;">Ημερομηνία</td><td>${formatDateForEmail(reservation.date)}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0; color: #666;">Ώρα</td><td>${reservation.time}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0; color: #666;">Όνομα</td><td>${reservation.name}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0; color: #666;">Τηλέφωνο</td><td><a href="tel:${reservation.phone}">${reservation.phone}</a></td></tr>
        ${reservation.notes ? `<tr><td style="padding: 4px 12px 4px 0; color: #666; vertical-align: top;">Σημειώσεις</td><td>${reservation.notes}</td></tr>` : ""}
      </table>
    </div>
  `.trim()

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: ownerEmail,
        subject,
        html,
      }),
    })

    if (!res.ok) {
      const errText = await res.text().catch(() => "")
      console.error("[email] Η αποστολή email απέτυχε:", res.status, errText)
      return { sent: false as const, reason: "request_failed" as const }
    }

    return { sent: true as const }
  } catch (err) {
    console.error("[email] Σφάλμα κατά την αποστολή email:", err)
    return { sent: false as const, reason: "exception" as const }
  }
}
