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
          backgroundImage: `radial-gradient(circle, #9dc4d8 1.2px, transparent 1.2px)`,
          backgroundSize: "24px 24px",
          opacity: 0.28,
        }}
      />

      {/* SVG background — refined arcs replacing hard diagonal polygons */}
      <svg
        className="absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Ambient glow for the image area */}
          <radialGradient id="glowPrimary" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2FA8D5" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#2FA8D5" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glowSecondary" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0B4F8A" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#0B4F8A" stopOpacity="0" />
          </radialGradient>

          {/* Arc fills — fade in from left */}
          <linearGradient id="arcFill1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2FA8D5" stopOpacity="0" />
            <stop offset="40%" stopColor="#2FA8D5" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#0B4F8A" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="arcFill2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2FA8D5" stopOpacity="0" />
            <stop offset="50%" stopColor="#2FA8D5" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0B4F8A" stopOpacity="0.03" />
          </linearGradient>

          {/* Left white fade — protects text area */}
          <linearGradient id="leftFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="60%" stopColor="white" stopOpacity="0.88" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ── AMBIENT GLOW — behind image card ── */}
        <ellipse
          cx="1120"
          cy="420"
          rx="400"
          ry="340"
          fill="url(#glowPrimary)"
        />
        <ellipse
          cx="1240"
          cy="280"
          rx="260"
          ry="200"
          fill="url(#glowSecondary)"
        />

        {/* ── PRIMARY ARC — gentle Bézier sweep, replaces hard diagonal polygon ── */}
        <path
          d="M 580,0 Q 1000,320 1440,260 L 1440,0 Z"
          fill="url(#arcFill1)"
        />
        {/* Secondary layer for depth */}
        <path
          d="M 680,0 Q 1060,380 1440,360 L 1440,0 Z"
          fill="url(#arcFill2)"
        />

        {/* ── ARC EDGE STROKES — single hairline per arc ── */}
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

        {/* ── LOWER ARC — subtle bottom curve ── */}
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

        {/* ── CONCENTRIC RINGS — top right, frame image area ── */}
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

        {/* ── ACCENT DOTS — sparse, on or near the arc ── */}
        <circle cx="1140" cy="195" r="4" fill="rgba(47,168,213,0.30)" />
        <circle cx="1320" cy="128" r="2.5" fill="rgba(11,79,138,0.20)" />
        <circle cx="960" cy="352" r="3" fill="rgba(47,168,213,0.22)" />
        <circle cx="1400" cy="360" r="2" fill="rgba(47,168,213,0.18)" />
        <circle cx="830" cy="695" r="2.5" fill="rgba(47,168,213,0.16)" />
        <circle cx="1250" cy="540" r="1.8" fill="rgba(11,79,138,0.14)" />

        {/* ── ROTATED SQUARES — architectural micro-accents ── */}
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

        {/* ── TICK MARKS — subtle grid reference lines ── */}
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

        {/* ── LEFT WHITE FADE — keeps text area completely clean ── */}
        <rect x="0" y="0" width="700" height="900" fill="url(#leftFade)" />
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
