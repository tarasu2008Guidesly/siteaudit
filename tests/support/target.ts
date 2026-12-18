export function targetUrl(): string {
  const raw = process.env.TARGET_URL;
  if (!raw) {
    throw new Error("Set TARGET_URL to the site to audit, for example TARGET_URL=https://example.com/ npx playwright test");
  }
  const url = new URL(raw);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("TARGET_URL must be an http or https address.");
  }
  return url.toString();
}

/** Booking/checkout walk runs only when FLOW_WALK=1 (sites with a book-then-checkout flow). */
export function flowWalkEnabled(): boolean {
  return process.env.FLOW_WALK === "1";
}

export function sameHost(left: string, right: string): boolean {
  const a = new URL(left).hostname.toLowerCase().replace(/^www\./, "");
  const b = new URL(right).hostname.toLowerCase().replace(/^www\./, "");
  return a === b;
}

const FORBIDDEN_PATH =
  /(?:^|\/)(checkout|cart|payment|payments|pay|billing|credit-?card|login|log-in|signin|sign-in|wp-admin|wp-login|delete-account|account\/delete)(?:\/|$)/i;

export function forbiddenAddress(raw: string): boolean {
  try {
    const url = new URL(raw);
    return FORBIDDEN_PATH.test(decodeURIComponent(url.pathname));
  } catch {
    return true;
  }
}

export function forbiddenControl(label: string): boolean {
  return /pay\b|place order|submit payment|complete purchase|buy now|credit card|delete account|\bdelete\b/i.test(label);
}
