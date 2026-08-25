import { twMerge } from "tailwind-merge";

type ClassValue = string | number | null | false | undefined | ClassValue[];

/**
 * Join class names and resolve Tailwind conflicts on a "last one wins" basis.
 *
 * The merge matters: components layer a caller's `className` on top of their
 * own base classes, and without it an override like `hidden` silently loses to
 * a base `inline-flex` depending on stylesheet order rather than on intent.
 */
export function cn(...inputs: ClassValue[]): string {
  const parts: string[] = [];

  for (const item of inputs) {
    if (!item) continue;
    if (Array.isArray(item)) {
      const nested = cn(...item);
      if (nested) parts.push(nested);
    } else {
      parts.push(String(item));
    }
  }

  return twMerge(parts.join(" "));
}
