/* One place to configure where contact forms are sent.
   Used by the contact page form AND the contact popup.

   Put your endpoint here, for example a Formspree URL:
     "https://formspree.io/f/xxxxxxx"
   or your own API route (e.g. "/api/contact").
   While it is empty the forms only show the success message (demo mode). */
export const CONTACT_ENDPOINT = "";

export async function sendContactForm(data: FormData): Promise<void> {
  if (!CONTACT_ENDPOINT) return; // demo mode: pretend it worked

  const res = await fetch(CONTACT_ENDPOINT, {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("Failed to send message");
}
