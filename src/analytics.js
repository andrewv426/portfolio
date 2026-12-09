import { track } from "@vercel/analytics";

// Custom events for Vercel Web Analytics. Props stay flat strings so they
// show up as filters in the dashboard.
export function trackSocial(label, from) {
  track("Social Click", { label, from });
}

export function trackPostOpen(slug, from) {
  track("Post Open", { slug, from });
}

export function trackOutbound(label, href, from) {
  track("Outbound Click", { label, href, from });
}
