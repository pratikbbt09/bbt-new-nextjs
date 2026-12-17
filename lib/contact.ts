/* Contact forms (contact page + popup) are emailed to the admin through
   Web3Forms (https://web3forms.com): a form-to-email service, so no backend
   of our own is needed.

   Setup: create an access key at https://web3forms.com with the admin email
   address, then put it in .env.local:
     NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
   The key is tied to the admin email and is safe to expose in the browser;
   submissions can only ever be delivered to that address. */
const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const LABELS: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  subject: "Service", // the "Subject" dropdown
  message: "Message",
};

/* ---------------- validation (shared by both forms) ---------------- */

export const SUBJECTS = [
  "Website Development",
  "UI / UX Design",
  "Digital Marketing",
  "Other",
] as const;

export const LIMITS = {
  nameMin: 2,
  nameMax: 60,
  emailMax: 254,
  phoneMax: 20,
  messageMin: 10,
  messageMax: 2000,
} as const;

export type ContactField = "name" | "email" | "phone" | "subject" | "message";
export type ContactErrors = Partial<Record<ContactField, string>>;

const NAME_RE = /^\p{L}[\p{L}\s.'-]*$/u; // letters, spaces, . ' -
const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const PHONE_CHARS_RE = /^\+?[\d\s()-]+$/; // optional leading +, digits, spaces, ( ) -

function validateField(field: ContactField, raw: string): string | undefined {
  const v = raw.trim();
  switch (field) {
    case "name":
      if (!v) return "Please enter your name.";
      if (v.length < LIMITS.nameMin)
        return `Name must be at least ${LIMITS.nameMin} characters.`;
      if (v.length > LIMITS.nameMax)
        return `Name must be under ${LIMITS.nameMax} characters.`;
      if (!NAME_RE.test(v))
        return "Name can only contain letters, spaces, dots, hyphens and apostrophes.";
      return;
    case "email":
      if (!v) return "Please enter your email address.";
      if (v.length > LIMITS.emailMax || !EMAIL_RE.test(v) || v.includes(".."))
        return "Please enter a valid email address (e.g. name@example.com).";
      return;
    case "phone": {
      if (!v) return; // optional
      const digits = v.replace(/\D/g, "");
      if (!PHONE_CHARS_RE.test(v) || digits.length < 10 || digits.length > 15)
        return "Please enter a valid phone number (10–15 digits).";
      return;
    }
    case "subject":
      if (!(SUBJECTS as readonly string[]).includes(v))
        return "Please select a subject.";
      return;
    case "message":
      if (!v) return "Please enter your message.";
      if (v.length < LIMITS.messageMin)
        return `Message must be at least ${LIMITS.messageMin} characters.`;
      if (v.length > LIMITS.messageMax)
        return `Message must be under ${LIMITS.messageMax} characters.`;
      return;
  }
}

const FIELDS: ContactField[] = ["name", "email", "phone", "subject", "message"];

export function isContactField(name: string): name is ContactField {
  return (FIELDS as string[]).includes(name);
}

/** Validate one field, e.g. on blur. */
export function validateContactField(
  field: ContactField,
  value: string,
): string | undefined {
  return validateField(field, value);
}

/** Validate the whole form. Empty object = valid. */
export function validateContact(data: FormData): ContactErrors {
  const errors: ContactErrors = {};
  for (const f of FIELDS) {
    const msg = validateField(f, String(data.get(f) ?? ""));
    if (msg) errors[f] = msg;
  }
  return errors;
}

/* ---------------- sending ---------------- */

export async function sendContactForm(
  data: FormData,
  source: string,
): Promise<void> {
  if (!ACCESS_KEY) {
    throw new Error(
      "NEXT_PUBLIC_WEB3FORMS_KEY is not set: contact form cannot send email.",
    );
  }

  const get = (k: string) => String(data.get(k) ?? "").trim();

  // Honeypot: a hidden field only spam bots fill in. Pretend success, send nothing.
  if (get("botcheck")) return;

  // Last line of defence: never send invalid data, even if a form skips its check
  if (Object.keys(validateContact(data)).length) {
    throw new Error("Contact form data is invalid.");
  }

  const name = get("name");
  const service = get("subject");

  const payload: Record<string, string> = {
    access_key: ACCESS_KEY,
    // Email subject line the admin sees in their inbox
    subject: `New enquiry${service ? `: ${service}` : ""} from ${name}`,
    from_name: "Byte Brilliance Tech Website",
    replyto: get("email"), // admin can hit "Reply" to answer the visitor
    "Submitted from": source,
  };
  for (const [key, label] of Object.entries(LABELS)) {
    const value = get(key);
    if (value) payload[label] = value;
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const json = (await res.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
  } | null;
  if (!res.ok || !json?.success) {
    throw new Error(json?.message || "Failed to send message");
  }
}
