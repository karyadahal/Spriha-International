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
          opacity: 0.4,
        }}
      />

      {/* SVG background — clean architectural shapes */}
      <svg
        className="absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradient for the main diagonal band */}
          <linearGradient id="bandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2FA8D5" stopOpacity="0.13" />
            <stop offset="50%" stopColor="#2FA8D5" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#0B4F8A" stopOpacity="0.04" />
          </linearGradient>

          {/* Gradient for second thinner band */}
          <linearGradient id="bandGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2FA8D5" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#0B4F8A" stopOpacity="0.02" />
          </linearGradient>

          {/* Left side white fade to protect text */}
          <linearGradient id="leftWhiteFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="70%" stopColor="white" stopOpacity="0.92" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>

          {/* Radial glow for accent circle */}
          <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2FA8D5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2FA8D5" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── MAIN DIAGONAL BAND ── */}
        {/* Wide soft fill — sweeps bottom-left to top-right cleanly */}
        <polygon
          points="420,900  1600,0  1600,280  420,900"
          fill="url(#bandGrad)"
        />
        {/* Slightly offset second layer for depth */}
        <polygon
          points="560,900  1600,100  1600,420  560,900"
          fill="url(#bandGrad2)"
        />

        {/* ── CRISP EDGE LINES on the band ── */}
        {/* Top edge of main band */}
        <line
          x1="420"
          y1="900"
          x2="1600"
          y2="0"
          stroke="rgba(47,168,213,0.30)"
          strokeWidth="1"
        />
        {/* Bottom edge of main band */}
        <line
          x1="560"
          y1="900"
          x2="1600"
          y2="100"
          stroke="rgba(11,79,138,0.10)"
          strokeWidth="1"
        />
        {/* Inner accent line — parallel, slightly inside */}
        <line
          x1="480"
          y1="900"
          x2="1600"
          y2="40"
          stroke="rgba(47,168,213,0.15)"
          strokeWidth="0.75"
        />

        {/* ── SECOND SMALLER BAND — lower, subtler ── */}
        <polygon
          points="0,780  800,900  1600,520  1600,620  800,900  0,860"
          fill="rgba(47,168,213,0.045)"
        />
        <line
          x1="0"
          y1="780"
          x2="1600"
          y2="520"
          stroke="rgba(47,168,213,0.12)"
          strokeWidth="0.75"
        />

        {/* ── GEOMETRIC ACCENTS ── */}
        {/* Large concentric rings — top right corner */}
        <circle
          cx="1380"
          cy="60"
          r="260"
          fill="none"
          stroke="rgba(11,79,138,0.055)"
          strokeWidth="1"
        />
        <circle
          cx="1380"
          cy="60"
          r="180"
          fill="none"
          stroke="rgba(47,168,213,0.07)"
          strokeWidth="1"
        />
        <circle
          cx="1380"
          cy="60"
          r="100"
          fill="none"
          stroke="rgba(47,168,213,0.09)"
          strokeWidth="1"
        />

        {/* Glow blob behind the image area */}
        <ellipse cx="1150" cy="450" rx="320" ry="280" fill="url(#glowGrad)" />

        {/* Small precise dots — on the band */}
        <circle cx="1180" cy="210" r="4.5" fill="rgba(47,168,213,0.35)" />
        <circle cx="1340" cy="140" r="3" fill="rgba(11,79,138,0.20)" />
        <circle cx="980" cy="380" r="3.5" fill="rgba(47,168,213,0.25)" />
        <circle cx="1420" cy="380" r="2.5" fill="rgba(47,168,213,0.20)" />
        <circle cx="850" cy="700" r="3" fill="rgba(47,168,213,0.18)" />
        <circle cx="1260" cy="560" r="2" fill="rgba(11,79,138,0.15)" />

        {/* Small rotated squares — precise, architectural */}
        <rect
          x="1100"
          y="160"
          width="9"
          height="9"
          rx="1.5"
          fill="none"
          stroke="rgba(47,168,213,0.30)"
          strokeWidth="1.5"
          transform="rotate(35 1104 164)"
        />
        <rect
          x="1300"
          y="300"
          width="7"
          height="7"
          rx="1"
          fill="none"
          stroke="rgba(11,79,138,0.20)"
          strokeWidth="1.5"
          transform="rotate(20 1303 303)"
        />
        <rect
          x="870"
          y="600"
          width="10"
          height="10"
          rx="1.5"
          fill="none"
          stroke="rgba(47,168,213,0.22)"
          strokeWidth="1.5"
          transform="rotate(45 875 605)"
        />
        <rect
          x="1460"
          y="480"
          width="8"
          height="8"
          rx="1"
          fill="none"
          stroke="rgba(11,79,138,0.15)"
          strokeWidth="1.5"
          transform="rotate(30 1464 484)"
        />

        {/* Horizontal tick marks — subtle grid reference lines */}
        <line
          x1="1080"
          y1="88"
          x2="1110"
          y2="88"
          stroke="rgba(47,168,213,0.22)"
          strokeWidth="1"
        />
        <line
          x1="1080"
          y1="96"
          x2="1095"
          y2="96"
          stroke="rgba(47,168,213,0.14)"
          strokeWidth="1"
        />
        <line
          x1="780"
          y1="650"
          x2="810"
          y2="650"
          stroke="rgba(47,168,213,0.18)"
          strokeWidth="1"
        />
        <line
          x1="780"
          y1="658"
          x2="798"
          y2="658"
          stroke="rgba(47,168,213,0.11)"
          strokeWidth="1"
        />

        {/* Left white fade — keeps text area completely clean */}
        <rect x="0" y="0" width="700" height="900" fill="url(#leftWhiteFade)" />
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
