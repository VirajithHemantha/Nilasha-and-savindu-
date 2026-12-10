// Guest-name helpers shared by the /admin link generator and the personalised invitation page.
import { invitation } from "./data";

export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;
export type Prefix = (typeof PREFIXES)[number];

/** Trims, collapses repeated whitespace and strips control characters. */
export function cleanName(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

/**
 * Combines the prefix with the guest name.
 * "Dear" is a greeting style, not a title: the message already starts with "Dear",
 * so it adds nothing to the display name (avoids "Dear Dear Sanjaya").
 */
export function displayName(prefix: Prefix, rawName: string): string {
  const name = cleanName(rawName);
  if (!name) return "";
  switch (prefix) {
    case "Family":
      return `${name} and Family`;
    case "Dear":
      return name;
    default:
      return `${prefix} ${name}`;
  }
}

export const greeting = (name: string) => `Dear ${name} ❤️`;

/** `{baseURL}/{guestName}` with the display name safely URL-encoded. */
export function inviteLink(baseUrl: string, name: string): string {
  return `${baseUrl.replace(/\/+$/, "")}/${encodeURIComponent(name)}`;
}

export function inviteMessage(name: string, link: string): string {
  return [
    greeting(name),
    "",
    "With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.",
    "",
    "Please view our wedding invitation and all the event details through the link below 🌐:",
    "",
    link,
    "",
    "Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.",
    "",
    "With love,",
    `❤️ ${invitation.groom} & ${invitation.bride}`,
  ].join("\n");
}

/** Reads the guest name back out of the URL segment (tolerates already-decoded params). */
export function guestFromSegment(segment: string): string {
  let value = segment;
  try {
    if (/%[0-9a-f]{2}/i.test(value)) value = decodeURIComponent(value);
  } catch {
    // malformed escape sequence: use as-is
  }
  return cleanName(value);
}
