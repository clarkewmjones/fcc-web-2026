import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";

export const revalidate = 3600;

const TITLE = "Community Candlelight Christmas Concert — Sunday, December 20 | Faith Community Church";
const SHARE_TITLE = "Community Candlelight Christmas Concert — Sunday, Dec 20 at 6pm";
const DESCRIPTION =
  "Sing along carols with real candlelight, The Bradford Family singing and ringing handbells, and Christmas cookies. Sunday, December 20, 2026 at 6pm, Faith Community Church, St. Ann, MO. Free admission, everyone welcome.";
const PAGE_URL = "https://www.fccstlouis.org/christmas-concert";
const FLYER = "/flyers/christmas-concert-2026.jpg";
const SHARE_IMAGE = "/flyers/christmas-concert-2026-share-v2.jpg";
const LAST_DAY = "2026-12-20";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/christmas-concert" },
  openGraph: {
    type: "website",
    url: "/christmas-concert",
    title: SHARE_TITLE,
    description: DESCRIPTION,
    siteName: "Faith Community Church",
    images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: SHARE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function ChristmasConcertPage() {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
  const passed = today > LAST_DAY;

  return (
    <main className="min-h-[60vh] bg-cream">
      <div className="bg-navy px-6 pt-13 pb-11">
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-2.5 font-work text-[11px] font-bold tracking-[0.2em] text-gold">YOU ARE INVITED</div>
          <h1 className="font-montserrat text-[clamp(26px,4vw,46px)] leading-tight font-extrabold tracking-[0.04em] text-white">
            COMMUNITY CANDLELIGHT CHRISTMAS CONCERT
          </h1>
          <p className="mt-3 max-w-[560px] font-work text-base font-light text-white/65">
            Sing along carols with real candlelight. The Bradford Family singing and ringing handbells. Christmas
            cookies!
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 px-6 py-13 lg:grid-cols-[minmax(0,480px)_1fr]">
        <div className="order-2 lg:order-1">
          <Image
            src={FLYER}
            alt="Community Candlelight Christmas Concert flyer. 6pm Sunday, December 20, 2026. Sing along carols with real candlelight. The Bradford Family singing and ringing handbells. Christmas cookies. Faith Community Church, 2969 N Lindbergh, St. Ann, MO 63074. Pastor Rick Jones, (314) 607-1424, www.fccstlouis.org."
            width={1103}
            height={1426}
            priority
            sizes="(min-width: 1024px) 480px, 100vw"
            className="h-auto w-full shadow-lg"
          />
        </div>

        <div className="order-1 lg:order-2">
          {passed && (
            <p className="mb-6 border-l-4 border-gold bg-warm-gray px-4 py-3 font-work text-[15px] text-navy">
              This concert has taken place. Thank you to everyone who joined us, and Merry Christmas!
            </p>
          )}

          <div className="mb-2 font-work text-[11px] font-bold tracking-[0.2em] text-gold">WHEN</div>
          <div className="mb-7 font-montserrat text-[clamp(22px,3vw,30px)] leading-tight font-extrabold text-navy">
            Sunday, December 20, 2026
            <br />
            <span className="text-fcc-blue">6:00 PM</span>
          </div>

          <div className="mb-7 border-l-4 border-gold bg-warm-gray px-5 py-4">
            <div className="font-montserrat text-lg font-extrabold tracking-[0.08em] text-navy">FREE ADMISSION</div>
            <div className="font-work text-[15px] text-ink">Everyone is welcome. Bring your family and friends!</div>
          </div>

          <div className="mb-7">
            <div className="mb-2 font-work text-[11px] font-bold tracking-[0.2em] text-gold">WATCH THE INVITATION</div>
            <video
              controls
              playsInline
              preload="metadata"
              poster="/videos/2026-12-20-candlelight-invitation.jpg"
              className="aspect-[9/16] max-h-[70vh] w-[min(280px,100%)] bg-black shadow-lg"
            >
              <source src="/videos/2026-12-20-candlelight-invitation.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="mb-7 bg-navy px-8 py-8">
            <div className="mb-3 font-work text-[11px] font-bold tracking-[0.2em] text-gold">WHERE</div>
            <div className="mb-3 font-playfair text-[22px] font-bold text-white">Faith Community Church</div>
            <div className="mb-6 font-work text-[15px] leading-[1.8] text-white/75">
              2969 N Lindbergh Blvd
              <br />
              St. Ann, MO 63074
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=2969+N+Lindbergh+Blvd+St+Ann+MO+63074"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold px-6 py-3 font-work text-[13px] font-bold tracking-[0.06em] text-white"
            >
              GET DIRECTIONS <span className="text-base">▶</span>
            </a>
          </div>

          <div className="mb-8">
            <h2 className="mb-4 font-montserrat text-lg font-extrabold tracking-[0.08em] text-navy">
              SHARE THE INVITATION
            </h2>
            <ShareButtons
              url={PAGE_URL}
              title={SHARE_TITLE}
              text="You're invited to the Community Candlelight Christmas Concert at Faith Community Church, Sunday, December 20 at 6pm. Carols by candlelight, The Bradford Family, and Christmas cookies! Free admission, everyone welcome."
              flyerHref={FLYER}
              flyerFilename="FCC-Christmas-Concert-2026.jpg"
            />
          </div>

          <div className="bg-warm-gray px-8 py-7">
            <div className="mb-2 font-work text-[11px] font-bold tracking-[0.2em] text-gold">QUESTIONS?</div>
            <div className="font-work text-[15px] leading-[1.9] text-ink">
              <strong className="text-navy">Pastor Rick Jones</strong>
              <br />
              Cell/Text: (314) 607-1424
              <br />
              <a href="mailto:info@fccstlouis.org" className="text-fcc-blue">
                info@fccstlouis.org
              </a>
            </div>
          </div>

          <div className="mt-8">
            <Link href="/events" className="font-work text-[13px] font-semibold tracking-[0.08em] text-fcc-blue">
              ← ALL UPCOMING EVENTS
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
