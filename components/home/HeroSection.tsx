import Image from "next/image";
import { Button } from "../ui/Button";
import heroSectionImage from "../../public/hero-image.png";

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
          backgroundImage: `radial-gradient(circle, #9dc4d8 1.2px, transparent 1.2px)`,
          backgroundSize: "24px 24px",
          opacity: 0.28,
        }}
      />

      <svg
        className="absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="glowPrimary" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2FA8D5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#2FA8D5" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glowSecondary" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0B4F8A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0B4F8A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="arcFill1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2FA8D5" stopOpacity="0" />
            <stop offset="40%" stopColor="#2FA8D5" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#0B4F8A" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="arcFill2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2FA8D5" stopOpacity="0" />
            <stop offset="50%" stopColor="#2FA8D5" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0B4F8A" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="leftFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="55%" stopColor="white" stopOpacity="0.90" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>

          {/* Badge pill gradient */}
          <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8F5FB" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Ambient glow behind image area */}
        <ellipse
          cx="1120"
          cy="400"
          rx="420"
          ry="360"
          fill="url(#glowPrimary)"
        />
        <ellipse
          cx="1260"
          cy="240"
          rx="280"
          ry="220"
          fill="url(#glowSecondary)"
        />

        {/* Primary arc sweep */}
        <path
          d="M 580,0 Q 1000,320 1440,260 L 1440,0 Z"
          fill="url(#arcFill1)"
        />
        <path
          d="M 680,0 Q 1060,380 1440,360 L 1440,0 Z"
          fill="url(#arcFill2)"
        />

        {/* Arc edge strokes */}
        <path
          d="M 580,0 Q 1000,320 1440,260"
          fill="none"
          stroke="rgba(47,168,213,0.22)"
          strokeWidth="0.8"
        />
        <path
          d="M 680,0 Q 1060,380 1440,360"
          fill="none"
          stroke="rgba(47,168,213,0.10)"
          strokeWidth="0.6"
        />

        {/* Lower arc */}
        <path
          d="M 0,820 Q 480,760 900,820 Q 1180,860 1440,780 L 1440,900 L 0,900 Z"
          fill="rgba(47,168,213,0.032)"
        />
        <path
          d="M 0,820 Q 480,760 900,820 Q 1180,860 1440,780"
          fill="none"
          stroke="rgba(47,168,213,0.12)"
          strokeWidth="0.6"
        />

        {/* Concentric rings — top right */}
        <circle
          cx="1370"
          cy="72"
          r="300"
          fill="none"
          stroke="rgba(11,79,138,0.045)"
          strokeWidth="0.8"
        />
        <circle
          cx="1370"
          cy="72"
          r="200"
          fill="none"
          stroke="rgba(47,168,213,0.065)"
          strokeWidth="0.8"
        />
        <circle
          cx="1370"
          cy="72"
          r="110"
          fill="none"
          stroke="rgba(47,168,213,0.085)"
          strokeWidth="0.8"
        />
        <circle
          cx="1370"
          cy="72"
          r="40"
          fill="none"
          stroke="rgba(47,168,213,0.10)"
          strokeWidth="0.8"
        />

        {/* Accent dots */}
        <circle cx="1140" cy="195" r="4" fill="rgba(47,168,213,0.30)" />
        <circle cx="1320" cy="128" r="2.5" fill="rgba(11,79,138,0.20)" />
        <circle cx="960" cy="352" r="3" fill="rgba(47,168,213,0.22)" />
        <circle cx="1400" cy="360" r="2" fill="rgba(47,168,213,0.18)" />
        <circle cx="830" cy="695" r="2.5" fill="rgba(47,168,213,0.16)" />
        <circle cx="1250" cy="540" r="1.8" fill="rgba(11,79,138,0.14)" />

        {/* Rotated squares */}
        <rect
          x="1088"
          y="158"
          width="8"
          height="8"
          rx="1.5"
          fill="none"
          stroke="rgba(47,168,213,0.28)"
          strokeWidth="1.2"
          transform="rotate(35 1092 162)"
        />
        <rect
          x="1295"
          y="296"
          width="6"
          height="6"
          rx="1"
          fill="none"
          stroke="rgba(11,79,138,0.18)"
          strokeWidth="1.2"
          transform="rotate(20 1298 299)"
        />
        <rect
          x="862"
          y="598"
          width="9"
          height="9"
          rx="1.5"
          fill="none"
          stroke="rgba(47,168,213,0.20)"
          strokeWidth="1.2"
          transform="rotate(45 866 602)"
        />
        <rect
          x="1450"
          y="475"
          width="7"
          height="7"
          rx="1"
          fill="none"
          stroke="rgba(11,79,138,0.13)"
          strokeWidth="1.2"
          transform="rotate(30 1453 478)"
        />

        {/* Tick marks */}
        <line
          x1="1072"
          y1="86"
          x2="1100"
          y2="86"
          stroke="rgba(47,168,213,0.20)"
          strokeWidth="0.8"
        />
        <line
          x1="1072"
          y1="94"
          x2="1086"
          y2="94"
          stroke="rgba(47,168,213,0.12)"
          strokeWidth="0.8"
        />
        <line
          x1="772"
          y1="648"
          x2="800"
          y2="648"
          stroke="rgba(47,168,213,0.16)"
          strokeWidth="0.8"
        />
        <line
          x1="772"
          y1="656"
          x2="790"
          y2="656"
          stroke="rgba(47,168,213,0.10)"
          strokeWidth="0.8"
        />

        {/* Left white fade */}
        <rect x="0" y="0" width="700" height="900" fill="url(#leftFade)" />
      </svg>

      <div className="container-shell relative z-10 grid min-h-[calc(100vh-5rem)] items-center gap-12 py-12 lg:grid-cols-[1fr_1.08fr] lg:py-14">
        {/* LEFT */}
        <div className="space-y-7">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(47,168,213,0.28)] bg-gradient-to-r from-[#eaf5fb] to-white px-4 py-2 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-(--color-accent)" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-(--color-primary)">
              Nepal&apos;s Premier Ophthalmic Equipment Supplier
            </span>
          </div>

          <div className="space-y-5">
            <h1 className="text-[clamp(2.6rem,5vw,4.2rem)] leading-[1.0]">
              Trusted{" "}
              <span className="text-(--color-primary)">
                Eye Care Instruments
              </span>{" "}
              for Clearer Outcomes
            </h1>
            <p className="max-w-lg text-[1.04rem] leading-relaxed text-(--color-text-muted)">
              Spriha International supplies hospitals and clinics across Nepal
              with certified diagnostic, surgical, and therapeutic ophthalmic
              equipment from world-renowned manufacturers.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/products">Explore Products</Button>
            <Button href="/about" variant="outline">
              About Us
            </Button>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-3 pt-1">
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

        {/* RIGHT — image */}
        <div className="relative">
          {/* Glow ring behind card */}
          <div className="absolute -inset-4 -z-10 rounded-[44px] bg-[rgba(47,168,213,0.08)] blur-2xl" />

          <div className="relative overflow-hidden rounded-[32px] border border-[rgba(220,232,240,0.90)] bg-(--color-surface) p-3 shadow-[0_32px_80px_-32px_rgba(11,79,138,0.30)]">
            {/* Inner top shine */}
            <div className="absolute inset-x-8 top-0 h-16 rounded-b-full bg-[rgba(47,168,213,0.10)] blur-xl" />
            <div className="absolute inset-0 rounded-[32px] ring-1 ring-white/60 ring-inset" />

            <Image
              src={heroSectionImage}
              alt="Eye care equipment"
              priority
              loading="eager"
              className="relative z-10 w-full rounded-[24px] border border-[rgba(220,232,240,0.80)] object-cover shadow-[0_12px_32px_-16px_rgba(11,79,138,0.20)]"
            />

            {/* Floating badge on image — "ISO Certified" */}
            <div className="absolute bottom-6 left-6 flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-(--color-primary)">
                <svg
                  className="h-3.5 w-3.5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div>
                <p className="text-[0.7rem] font-bold uppercase tracking-wide text-(--color-primary)">
                  ISO Certified
                </p>
                <p className="text-[0.65rem] text-(--color-text-muted)">
                  Globally sourced equipment
                </p>
              </div>
            </div>

            {/* Floating badge top-right — "50+ Products" */}
            <div className="absolute right-6 top-6 flex items-center gap-2 rounded-xl border border-white/80 bg-white/90 px-3 py-2 shadow-md backdrop-blur-sm">
              <div className="h-2 w-2 rounded-full bg-(--color-accent)" />
              <p className="text-[0.7rem] font-semibold text-(--color-primary)">
                50+ Products Available
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
