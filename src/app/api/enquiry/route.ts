import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { contact } from "@/lib/site";

/**
 * Booking enquiries are appended to a local JSONL file and handed off to the
 * admin over WhatsApp. Nothing leaves this machine: no third-party form
 * service, no analytics vendor, no external API.
 *
 * To move this to email or a CRM later, replace `persist()` only — the client
 * contract stays the same.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "enquiries.jsonl");

type Payload = Record<string, unknown>;

const REQUIRED = ["parentName", "parentPhone", "childAge", "grade"] as const;
const MAX_FIELD_LENGTH = 2000;
const CONTROL_CHARS = /\p{Cc}/gu;

function sanitise(value: unknown): string {
  if (Array.isArray(value)) return value.map(sanitise).filter(Boolean).join(", ");
  if (value == null) return "";
  return String(value).replace(CONTROL_CHARS, " ").trim().slice(0, MAX_FIELD_LENGTH);
}

async function persist(record: Payload) {
  await mkdir(DATA_DIR, { recursive: true });
  await appendFile(DATA_FILE, `${JSON.stringify(record)}\n`, "utf8");
}

/** A readable WhatsApp brief so the admin has everything without opening a dashboard. */
function buildWhatsAppMessage(d: Record<string, string>) {
  const lines = [
    "*New Oak Academy enquiry*",
    "",
    `*Parent:* ${d.parentName}`,
    `*Phone:* ${d.parentPhone}`,
    d.parentEmail && `*Email:* ${d.parentEmail}`,
    "",
    `*Child:* ${d.childName || "—"} (age ${d.childAge}, ${d.grade})`,
    `*Curriculum:* ${d.curriculum || "—"}`,
    d.services && `*Programme:* ${d.services}`,
    d.subjects && `*Subjects:* ${d.subjects}`,
    "",
    d.challenges && `*Learning challenges:* ${d.challenges}`,
    d.goals && `*Goals:* ${d.goals}`,
    "",
    `*Preferred time:* ${d.preferredTime || "—"}`,
    d.preferredDays && `*Preferred days:* ${d.preferredDays}`,
    d.frequency && `*Frequency:* ${d.frequency}`,
    d.tutorPreference && `*Tutor preference:* ${d.tutorPreference}`,
    "",
    d.intent && `_Enquiry type: ${d.intent}_`,
    d.heardFrom && `_Heard about us via: ${d.heardFrom}_`,
  ].filter(Boolean);

  return lines.join("\n");
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: a hidden field only automated submitters will fill in.
  if (sanitise(body.company)) {
    return NextResponse.json({ ok: true, whatsappUrl: null });
  }

  const data: Record<string, string> = {};
  for (const [key, value] of Object.entries(body)) {
    if (key === "company") continue;
    data[key] = sanitise(value);
  }

  const missing = REQUIRED.filter((field) => !data[field]);
  if (missing.length) {
    return NextResponse.json(
      { ok: false, error: `Please complete: ${missing.join(", ")}.`, missing },
      { status: 422 },
    );
  }

  const record = { ...data, receivedAt: new Date().toISOString() };

  try {
    await persist(record);
  } catch (error) {
    // A failed write must not cost us the lead — the WhatsApp handoff still works.
    console.error("[enquiry] Failed to write to local store:", error);
  }

  const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(data))}`;

  return NextResponse.json({ ok: true, whatsappUrl });
}
