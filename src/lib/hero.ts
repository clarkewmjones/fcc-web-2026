// To change the homepage hero:
//  - Graphic hero: drop the graphic into src/assets/hero/, then update image, alt, href. Delete `video`.
//  - Video hero: put the compressed MP4 in public/videos/, set `video` below; `image` is the still shown
//    while loading and for visitors with "reduce motion" turned on.
import type { StaticImageData } from "next/image";
import image from "@/assets/hero/2026-10-12-come-be-refreshed-poster.jpg";

type Hero = {
  image: StaticImageData;
  alt: string;
  href: string;
  video?: { src: string; headline: string; subline: string; ctaLabel: string };
};

// Optional banner shown above the hero until the end of `until` (YYYY-MM-DD, Central time), then it
// disappears on its own. To retire it early or reuse the slot, edit/delete BANNER.
import bannerImage from "@/assets/hero/2026-12-20-christmas-concert.jpg";

// `href` makes the banner clickable; `background` fills the sides on very wide screens.
export const BANNER: { image: StaticImageData; alt: string; until: string; href?: string; background: string } | null = {
  image: bannerImage,
  alt: "Community Candlelight Christmas Concert, 6pm Sunday, December 20, 2026. Sing along carols with real candlelight. The Bradford Family singing and ringing handbells. Christmas cookies. Faith Community Church.",
  until: "2026-12-20",
  href: "/christmas-concert",
  background: "#242222",
};

function isActive(until: string) {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
  return today <= until;
}

export function getActiveBanner() {
  return BANNER && isActive(BANNER.until) ? BANNER : null;
}

// Invitation video shown on the home page under the banner until the end of `until`, then it disappears.
export const INVITE_VIDEO: {
  until: string;
  src: string;
  poster: string;
  eyebrow: string;
  title: string;
  detail: string;
  href: string;
  cta: string;
} | null = {
  until: "2026-12-20",
  src: "/videos/2026-12-20-candlelight-invitation.mp4",
  poster: "/videos/2026-12-20-candlelight-invitation.jpg",
  eyebrow: "You are invited",
  title: "Community Candlelight Christmas Concert",
  detail: "Sunday, December 20 \u00b7 6:00 PM \u00b7 Free admission \u00b7 2969 N Lindbergh Blvd, St. Ann",
  href: "/christmas-concert",
  cta: "Details & directions",
};

export function getActiveInviteVideo() {
  return INVITE_VIDEO && isActive(INVITE_VIDEO.until) ? INVITE_VIDEO : null;
}

// Slim promo strip shown above the hero until the end of `until`, linking to a details page.
export const PROMO: {
  until: string;
  href: string;
  thumb: string;
  thumbSize: [number, number];
  eyebrow: string;
  title: string;
  detail: string;
  cta: string;
} | null = {
  until: "2026-11-21",
  href: "/thanksgiving",
  thumb: "/flyers/thanksgiving-dinner-2026.jpg",
  thumbSize: [1459, 1868],
  eyebrow: "Everyone is invited",
  title: "Thanksgiving Dinner",
  detail: "Saturday, Nov 21 · 6pm · Five Oaks Community Center, Olivette",
  cta: "View & share the invitation",
};

export function getActivePromo() {
  return PROMO && isActive(PROMO.until) ? PROMO : null;
}

export const HERO: Hero = {
  image,
  alt: "Come. Be Refreshed. — a forest stream at Faith Community Church",
  href: "/visit",
  video: {
    src: "/videos/2026-10-12-come-be-refreshed.mp4",
    headline: "Come. Be Refreshed.",
    subline: "Sundays 11:00 AM & 6:00 PM\n2969 N Lindbergh Blvd, St. Ann, MO 63074",
    ctaLabel: "Plan Your Visit",
  },
};
