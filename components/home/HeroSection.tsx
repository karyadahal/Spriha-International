import Image from "next/image";
import { Button } from "../ui/Button";
import heroSectionImage from "../../public/hero-section-image.png";

const stats = [
  { value: "50+", label: "Products", sub: "Curated for modern eye care" },
  {
    value: "100+",
    label: "Hospitals Served",
    sub: "Trusted by clinics across Nepal",
  },
  {
    value: "All Nepal",
    label: "Delivery Reach",
    sub: "Nationwide support coverage",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Dot grid base */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `radial-gradient(circle, #9dc4d8 1.5px, transparent 1.5px)`,
          backgroundSize: "24px 24px",
          opacity: 0.45,
        }}
      />

      {/* Flowing wave ribbons — the main background element */}
      <svg
        className="absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ribbon 1 — widest, lightest */}
        <path
          d="M -100 600 Q 200 200 500 450 Q 800 700 1100 300 Q 1300 150 1600 400"
          fill="none"
          stroke="rgba(47,168,213,0.13)"
          strokeWidth="120"
          strokeLinecap="round"
        />
        {/* Ribbon 2 — medium */}
        <path
          d="M -100 650 Q 250 280 520 500 Q 820 720 1120 320 Q 1320 170 1600 450"
          fill="none"
          stroke="rgba(11,79,138,0.055)"
          strokeWidth="60"
          strokeLinecap="round"
        />
        {/* Ribbon 3 — thin accent line */}
        <path
          d="M -100 640 Q 260 260 530 490 Q 830 710 1130 310 Q 1330 160 1600 440"
          fill="none"
          stroke="rgba(47,168,213,0.25)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Ribbon 4 — second wave, lower */}
        <path
          d="M -100 820 Q 300 500 650 680 Q 950 860 1200 600 Q 1380 450 1600 650"
          fill="none"
          stroke="rgba(47,168,213,0.08)"
          strokeWidth="90"
          strokeLinecap="round"
        />
        {/* Ribbon 5 — thin accent on second wave */}
        <path
          d="M -100 818 Q 300 498 650 678 Q 950 858 1200 598 Q 1380 448 1600 648"
          fill="none"
          stroke="rgba(11,79,138,0.12)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Large faint circle — top right */}
        <circle
          cx="1320"
          cy="80"
          r="280"
          fill="none"
          stroke="rgba(47,168,213,0.07)"
          strokeWidth="1.5"
        />
        <circle
          cx="1320"
          cy="80"
          r="200"
          fill="none"
          stroke="rgba(47,168,213,0.05)"
          strokeWidth="1"
        />

        {/* Small accent circles */}
        <circle cx="1180" cy="220" r="6" fill="rgba(47,168,213,0.25)" />
        <circle cx="980" cy="140" r="4" fill="rgba(11,79,138,0.15)" />
        <circle cx="1380" cy="320" r="3" fill="rgba(47,168,213,0.20)" />
        <circle cx="820" cy="680" r="5" fill="rgba(47,168,213,0.18)" />
        <circle cx="1050" cy="750" r="3" fill="rgba(11,79,138,0.12)" />

        {/* Small rotated squares */}
        <rect
          x="1240"
          y="380"
          width="10"
          height="10"
          rx="2"
          fill="none"
          stroke="rgba(11,79,138,0.15)"
          strokeWidth="1.5"
          transform="rotate(35 1245 385)"
        />
        <rect
          x="900"
          y="200"
          width="8"
          height="8"
          rx="1"
          fill="none"
          stroke="rgba(47,168,213,0.20)"
          strokeWidth="1.5"
          transform="rotate(20 904 204)"
        />
        <rect
          x="1100"
          y="600"
          width="12"
          height="12"
          rx="2"
          fill="none"
          stroke="rgba(11,79,138,0.12)"
          strokeWidth="1.5"
          transform="rotate(45 1106 606)"
        />

        {/* Corner fade — top left white fade so text stays clean */}
        <defs>
          <radialGradient id="leftFade" cx="0%" cy="50%" r="55%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="620" height="900" fill="url(#leftFade)" />
      </svg>

      <div className="container-shell relative z-10 grid min-h-[calc(100vh-5rem)] items-center gap-10 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:py-14">
        {/* LEFT */}
        <div className="space-y-6">
          <div className="space-y-5">
            <p className="inline-flex rounded-full border border-[rgba(47,168,213,0.30)] bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-(--color-primary) shadow-sm">
              Nepal&apos;s Premier Ophthalmic Equipment Supplier
            </p>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-[clamp(2.85rem,5.4vw,4.7rem)] leading-[0.98]">
                Trusted{" "}
                <span className="text-(--color-primary)">
                  Eye Care Instruments
                </span>{" "}
                for Clearer Outcomes
              </h1>
              <p className="max-w-2xl text-[1.04rem] text-(--color-text-muted) lg:text-[1.08rem]">
                Spriha International supplies hospitals and clinics across Nepal
                with certified diagnostic, surgical, and therapeutic ophthalmic
                equipment from world-renowned manufacturers.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="/products">Explore Products</Button>
            <Button href="/about" variant="outline">
              About Us
            </Button>
          </div>

          <div className="grid gap-3 pt-1 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <div
                key={stat.value}
                className={`relative rounded-[22px] border bg-white px-3 py-5 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 ${
                  index === 1
                    ? "border-(--color-border) border-t-2 border-t-(--color-accent)"
                    : "border-(--color-border) border-t-2 border-t-(--color-primary)"
                }`}
              >
                <div className="space-y-1">
                  <p className="font-display text-[1.72rem] leading-none text-(--color-primary) sm:text-[1.86rem]">
                    {stat.value}
                  </p>
                  <p className="text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-(--color-text)">
                    {stat.label}
                  </p>
                  <p className="text-[0.78rem] leading-snug text-(--color-text-muted)">
                    {stat.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-[34px] border border-[rgba(220,232,240,0.95)] bg-(--color-surface) p-3 shadow-[0_26px_70px_-42px_rgba(11,79,138,0.28)] sm:p-4">
            <div className="absolute inset-x-10 top-0 h-20 rounded-b-full bg-[rgba(47,168,213,0.08)] blur-xl" />
            <div className="absolute inset-0 rounded-[34px] ring-1 ring-white/55 ring-inset" />
            <Image
              src={heroSectionImage}
              alt="Eye care equipment"
              priority
              loading="eager"
              className="relative z-10 w-full rounded-[28px] border border-[rgba(220,232,240,0.95)] bg-white object-cover shadow-[0_18px_40px_-28px_rgba(11,79,138,0.24)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
