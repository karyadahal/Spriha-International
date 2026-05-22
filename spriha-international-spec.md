# Spriha International — Website Build Specification
> Use this document as the complete reference to scaffold and code the entire Next.js website for **Spriha International**, a Nepal-based company that imports and sells ophthalmic (eye care) equipment to hospitals and clinics.

---

## 0. Project Overview

| Field | Value |
|---|---|
| Company | Spriha International |
| Business | Importer & distributor of ophthalmic/eye care equipment for hospitals and clinics in Nepal |
| Framework | **Next.js 14+ (App Router)** |
| Styling | **Tailwind CSS v3** |
| Language | TypeScript |
| Font Strategy | Use `next/font` — pair **Playfair Display** (headings) with **DM Sans** (body) |
| Icons | `lucide-react` |
| Image placeholder | Use `https://placehold.co/{W}x{H}?text={label}` for all product/hero images |

---

## 1. Design System

### 1.1 Color Palette
The site uses a **clean white + deep medical blue + soft cyan accent** palette. It conveys clinical precision, trust, and professionalism.

```css
/* globals.css — CSS variables */
:root {
  --color-bg:         #FFFFFF;
  --color-surface:    #F4F8FB;       /* very light blue-grey for card backgrounds */
  --color-border:     #DCE8F0;
  --color-primary:    #0B4F8A;       /* deep medical blue — primary CTAs, headings */
  --color-primary-hover: #083A67;
  --color-accent:     #2FA8D5;       /* cyan-blue — highlights, icons, tags */
  --color-accent-light: #E8F5FB;     /* pale cyan — pill backgrounds, hover states */
  --color-text:       #1A2A3A;       /* near-black with blue tint */
  --color-text-muted: #5A7A90;
  --color-white:      #FFFFFF;
}
```

### 1.2 Typography
```css
/* Headings  → Playfair Display (serif, elegant) */
/* Body text → DM Sans (clean, modern, readable) */

h1 { font-size: clamp(2.2rem, 5vw, 3.8rem); font-weight: 700; line-height: 1.15; }
h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 600; line-height: 1.25; }
h3 { font-size: 1.25rem; font-weight: 600; }
body { font-size: 1rem; line-height: 1.7; }
```

### 1.3 Spacing & Layout
- Max content width: **1200px**, centered with horizontal padding `px-6 md:px-12`
- Section vertical padding: `py-20`
- Card border-radius: `rounded-2xl`
- Subtle shadow on cards: `shadow-sm hover:shadow-md transition-shadow`
- Use a **12-column CSS grid** for product layouts

### 1.4 Buttons
```
Primary:   bg-[--color-primary] text-white px-6 py-3 rounded-full font-medium hover:bg-[--color-primary-hover] transition
Outline:   border border-[--color-primary] text-[--color-primary] px-6 py-3 rounded-full hover:bg-[--color-accent-light] transition
Ghost:     text-[--color-primary] underline-offset-4 hover:underline
```

### 1.5 Subtle Decorative Details
- Use a very faint radial gradient behind hero sections: `bg-[radial-gradient(ellipse_at_top,_#E8F5FB_0%,_#FFFFFF_70%)]`
- Thin horizontal rule: `border-t border-[--color-border]`
- Blue left-border accent on section labels: `border-l-4 border-[--color-accent] pl-3 text-sm uppercase tracking-widest text-[--color-text-muted]`

---

## 2. Project Structure

```
spriha-international/
├── app/
│   ├── layout.tsx              ← Root layout (Navbar + Footer)
│   ├── page.tsx                ← Home page
│   ├── about/
│   │   └── page.tsx
│   ├── products/
│   │   ├── page.tsx            ← All products with category filter
│   │   └── [slug]/
│   │       └── page.tsx        ← Individual product detail page
│   └── contact/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── WhatWeDoSection.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── WhyChooseUs.tsx
│   │   └── CTABanner.tsx
│   ├── products/
│   │   ├── ProductCard.tsx
│   │   ├── CategoryFilter.tsx
│   │   └── ProductGrid.tsx
│   ├── about/
│   │   ├── MissionSection.tsx
│   │   └── StatsSection.tsx
│   ├── contact/
│   │   └── ContactForm.tsx
│   └── ui/
│       ├── SectionLabel.tsx    ← Reusable "eyebrow" label
│       ├── Badge.tsx
│       └── Button.tsx
├── data/
│   └── products.ts             ← All product data as a typed array
├── types/
│   └── index.ts
└── public/
```

---

## 3. Data Model

### 3.1 `types/index.ts`
```typescript
export type Category = {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide-react icon name
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  tagline: string;
  description: string;
  features: string[];
  imageUrl: string;
  badge?: string; // e.g. "New", "Best Seller"
};
```

### 3.2 `data/products.ts` — Use This Exact Data

#### Categories (3 total)

```typescript
export const categories: Category[] = [
  {
    id: "diagnostic",
    name: "Diagnostic Equipment",
    description: "Precision instruments for comprehensive eye examinations and vision assessment.",
    icon: "Eye",
  },
  {
    id: "surgical",
    name: "Surgical Instruments",
    description: "High-grade tools designed for ophthalmic surgical procedures.",
    icon: "Stethoscope",
  },
  {
    id: "therapeutic",
    name: "Therapeutic & Vision Therapy",
    description: "Equipment for vision rehabilitation, therapy, and patient care.",
    icon: "Activity",
  },
];
```

#### Products (10 per category = 30 total)

```typescript
export const products: Product[] = [

  // ── DIAGNOSTIC (10) ──────────────────────────────────────────────

  {
    id: "d1", slug: "autorefractor-ark-1",
    name: "AutoRefractor ARK-1",
    categoryId: "diagnostic",
    tagline: "Fast, accurate refractive error measurement",
    description: "The ARK-1 autorefractor delivers reliable objective refraction results in seconds. Ideal for busy outpatient clinics requiring high patient throughput without compromising accuracy.",
    features: ["Measurement time < 0.3 seconds", "Fogging method for relaxed accommodation", "Large-capacity memory", "Built-in printer"],
    imageUrl: "https://placehold.co/600x400?text=AutoRefractor+ARK-1",
    badge: "Best Seller",
  },
  {
    id: "d2", slug: "digital-slit-lamp-sl900",
    name: "Digital Slit Lamp SL-900",
    categoryId: "diagnostic",
    tagline: "Superior anterior segment visualization",
    description: "The SL-900 slit lamp combines LED illumination with a high-resolution digital camera for detailed imaging of the cornea, lens, and anterior chamber.",
    features: ["LED coaxial illumination", "5-step magnification (6×–40×)", "Integrated 12MP digital camera", "USB image export"],
    imageUrl: "https://placehold.co/600x400?text=Slit+Lamp+SL-900",
  },
  {
    id: "d3", slug: "non-contact-tonometer-nct200",
    name: "Non-Contact Tonometer NCT-200",
    categoryId: "diagnostic",
    tagline: "Comfortable IOP measurement without drops",
    description: "Measure intraocular pressure quickly and hygienically. The NCT-200 uses a gentle air puff to assess IOP, making it suitable for patients of all ages including children.",
    features: ["Auto alignment & auto shoot", "IOP range: 0–60 mmHg", "3 consecutive readings averaged", "Color LCD touch display"],
    imageUrl: "https://placehold.co/600x400?text=Tonometer+NCT-200",
  },
  {
    id: "d4", slug: "fundus-camera-fc500",
    name: "Digital Fundus Camera FC-500",
    categoryId: "diagnostic",
    tagline: "Crystal-clear retinal imaging",
    description: "Capture high-resolution retinal fundus images for diabetic retinopathy screening, glaucoma monitoring, and optic disc documentation.",
    features: ["45° field of view", "14MP CMOS sensor", "Non-mydriatic option", "Built-in DICOM compatibility"],
    imageUrl: "https://placehold.co/600x400?text=Fundus+Camera+FC-500",
    badge: "New",
  },
  {
    id: "d5", slug: "digital-lensometer-lm800",
    name: "Digital Lensometer LM-800",
    categoryId: "diagnostic",
    tagline: "Precise spectacle lens analysis",
    description: "The LM-800 auto lensometer accurately measures sphere, cylinder, axis, prism, and UV transmission of both single vision and progressive lenses.",
    features: ["Automatic measurement", "Dot-matrix LED display", "Fits all lens types including progressives", "UV measurement function"],
    imageUrl: "https://placehold.co/600x400?text=Lensometer+LM-800",
  },
  {
    id: "d6", slug: "visual-field-analyzer-vf300",
    name: "Visual Field Analyzer VF-300",
    categoryId: "diagnostic",
    tagline: "Comprehensive perimetry for glaucoma detection",
    description: "The VF-300 automated perimeter delivers full-threshold and SITA-fast test strategies, essential for glaucoma diagnosis and progression monitoring.",
    features: ["SITA Standard & Fast strategies", "Goldmann stimulus sizes I–V", "Cloud data storage", "Intuitive patient guidance system"],
    imageUrl: "https://placehold.co/600x400?text=Visual+Field+VF-300",
  },
  {
    id: "d7", slug: "corneal-topographer-ct100",
    name: "Corneal Topographer CT-100",
    categoryId: "diagnostic",
    tagline: "Detailed corneal surface mapping",
    description: "The CT-100 provides precise corneal topography for keratoconus detection, contact lens fitting, and pre/post-surgical evaluation.",
    features: ["Placido disc technology", "11,000 data points measured", "Color-coded curvature maps", "Ortho-K follow-up software"],
    imageUrl: "https://placehold.co/600x400?text=Corneal+Topographer+CT-100",
  },
  {
    id: "d8", slug: "oct-scanner-oct2000",
    name: "OCT Scanner OCT-2000",
    categoryId: "diagnostic",
    tagline: "High-resolution retinal cross-section imaging",
    description: "The OCT-2000 provides non-invasive cross-sectional imaging of retinal layers with micrometer precision, enabling early detection of macular disease and glaucoma.",
    features: ["Speed: 70,000 A-scans/sec", "Axial resolution: 5 µm", "Macula & disc analysis protocols", "AI-assisted layer segmentation"],
    imageUrl: "https://placehold.co/600x400?text=OCT+Scanner+OCT-2000",
    badge: "New",
  },
  {
    id: "d9", slug: "led-vision-chart-vc600",
    name: "LED Vision Chart VC-600",
    categoryId: "diagnostic",
    tagline: "Bright, precise visual acuity testing",
    description: "The VC-600 provides uniform, flicker-free LED illumination for reliable Snellen and LogMAR acuity testing in any clinical environment.",
    features: ["Optotype: Snellen, LogMAR, E-chart, Landolt C", "Remote control operation", "Adjustable brightness levels", "Polarized option for binocular testing"],
    imageUrl: "https://placehold.co/600x400?text=LED+Vision+Chart+VC-600",
  },
  {
    id: "d10", slug: "phoropter-ph500",
    name: "Digital Phoropter PH-500",
    categoryId: "diagnostic",
    tagline: "Efficient subjective refraction",
    description: "Replace heavy manual phoropter heads with the PH-500 motorized digital phoropter. Controlled via tablet for fast, comfortable, and precise subjective refraction.",
    features: ["Motorized sphere & cylinder control", "Wireless tablet interface", "Integrated near vision rod", "Lightweight ergonomic design"],
    imageUrl: "https://placehold.co/600x400?text=Digital+Phoropter+PH-500",
  },

  // ── SURGICAL (10) ────────────────────────────────────────────────

  {
    id: "s1", slug: "phacoemulsification-system-phaco800",
    name: "Phacoemulsification System PHACO-800",
    categoryId: "surgical",
    tagline: "Advanced cataract surgery platform",
    description: "The PHACO-800 delivers precise ultrasound energy for safe, efficient lens emulsification during cataract surgery, with real-time IOP compensation.",
    features: ["OZil torsional ultrasound", "Active fluidics control", "Customizable surgical profiles", "Built-in peristaltic pump"],
    imageUrl: "https://placehold.co/600x400?text=Phaco+System+800",
    badge: "Best Seller",
  },
  {
    id: "s2", slug: "ophthalmic-surgical-microscope-sm1200",
    name: "Surgical Microscope SM-1200",
    categoryId: "surgical",
    tagline: "Exceptional clarity for ophthalmic surgery",
    description: "The SM-1200 surgical microscope offers superior optics and coaxial illumination for anterior and posterior segment procedures.",
    features: ["Magnification: 3.4×–22.3×", "Motorized zoom & focus", "BIOM posterior segment module-ready", "Integrated video output"],
    imageUrl: "https://placehold.co/600x400?text=Surgical+Microscope+SM-1200",
  },
  {
    id: "s3", slug: "vitrectomy-system-vit700",
    name: "Vitrectomy System VIT-700",
    categoryId: "surgical",
    tagline: "High-speed vitreoretinal surgery",
    description: "The VIT-700 supports 23G, 25G, and 27G vitrectomy with a high cutter rate for minimal traction and fast fluid management.",
    features: ["Cutter rate up to 10,000 cpm", "Dual pneumatic drive", "Multifunction footpedal", "Integrated BIOM illumination"],
    imageUrl: "https://placehold.co/600x400?text=Vitrectomy+VIT-700",
  },
  {
    id: "s4", slug: "ophthalmic-laser-yag300",
    name: "YAG Laser YAG-300",
    categoryId: "surgical",
    tagline: "Precise posterior capsulotomy & iridotomy",
    description: "The YAG-300 Nd:YAG laser system delivers controlled bursts for effective posterior capsule opacification treatment and peripheral iridotomy.",
    features: ["Energy range: 0.1–10 mJ", "Single/burst shot modes", "Integrated slit lamp delivery", "Aiming beam: 635 nm diode"],
    imageUrl: "https://placehold.co/600x400?text=YAG+Laser+300",
  },
  {
    id: "s5", slug: "diode-laser-dl532",
    name: "Diode Laser DL-532",
    categoryId: "surgical",
    tagline: "Versatile retinal photocoagulation",
    description: "The DL-532 diode laser performs retinal photocoagulation for diabetic retinopathy, retinal tears, and age-related macular degeneration treatment.",
    features: ["Wavelength: 532 nm green", "Power: 10–3000 mW", "Slit lamp & indirect delivery", "Pattern scan (PASCAL) capable"],
    imageUrl: "https://placehold.co/600x400?text=Diode+Laser+DL-532",
  },
  {
    id: "s6", slug: "femtosecond-laser-fs200",
    name: "Femtosecond Laser FS-200",
    categoryId: "surgical",
    tagline: "Blade-free LASIK flap creation",
    description: "The FS-200 offers fast, reproducible corneal flap creation with sub-micron precision for LASIK procedures — improving outcomes and reducing variability.",
    features: ["Pulse rate: 200 kHz", "Flap thickness accuracy: ±5 µm", "Programmable flap parameters", "Quiet, vibration-free operation"],
    imageUrl: "https://placehold.co/600x400?text=Femtosecond+Laser+FS-200",
    badge: "New",
  },
  {
    id: "s7", slug: "cryotherapy-unit-cryo100",
    name: "Cryotherapy Unit CRYO-100",
    categoryId: "surgical",
    tagline: "Controlled freeze for retinal treatment",
    description: "The CRYO-100 ophthalmic cryotherapy unit is used to treat retinal detachment, retinal tears, and tumors through precise controlled freezing.",
    features: ["Temperature range: −80°C", "Nitrous oxide-based system", "Ergonomic handheld probe", "Foot-switch control"],
    imageUrl: "https://placehold.co/600x400?text=Cryotherapy+CRYO-100",
  },
  {
    id: "s8", slug: "surgical-instrument-set-sis50",
    name: "Ophthalmic Instrument Set SIS-50",
    categoryId: "surgical",
    tagline: "Complete 50-piece surgical instrument kit",
    description: "A comprehensive stainless steel surgical instrument set covering cataract, glaucoma, and corneal procedures — designed for the modern ophthalmic theatre.",
    features: ["50 instruments included", "Medical-grade stainless steel", "Titanium-coated tips", "Autoclave-safe storage case"],
    imageUrl: "https://placehold.co/600x400?text=Instrument+Set+SIS-50",
  },
  {
    id: "s9", slug: "electrosurgery-unit-esu400",
    name: "Electrosurgery Unit ESU-400",
    categoryId: "surgical",
    tagline: "Precision cutting and coagulation",
    description: "The ESU-400 provides high-frequency electrical current for cutting and hemostasis during ophthalmic procedures, compatible with all standard ophthalmic electrodes.",
    features: ["Bipolar & monopolar modes", "Power: up to 400 W", "Digital power display", "Multiple safety protection circuits"],
    imageUrl: "https://placehold.co/600x400?text=ESU-400",
  },
  {
    id: "s10", slug: "operating-table-ot300",
    name: "Ophthalmic Operating Table OT-300",
    categoryId: "surgical",
    tagline: "Purpose-built for ophthalmic surgery",
    description: "The OT-300 is an electrically adjustable surgical table designed specifically for ophthalmic procedures, ensuring optimal patient positioning and surgeon ergonomics.",
    features: ["Electric height adjustment: 65–95 cm", "Trendelenburg & reverse Trendelenburg", "Wireless foot control", "X-ray transparent tabletop"],
    imageUrl: "https://placehold.co/600x400?text=Operating+Table+OT-300",
  },

  // ── THERAPEUTIC (10) ─────────────────────────────────────────────

  {
    id: "t1", slug: "vision-therapy-system-vts1",
    name: "Vision Therapy System VTS-1",
    categoryId: "therapeutic",
    tagline: "Comprehensive binocular vision rehabilitation",
    description: "The VTS-1 is a computerized vision therapy platform designed for optometrists treating amblyopia, convergence insufficiency, and binocular vision disorders.",
    features: ["20+ therapy programs", "Dichoptic treatment mode for amblyopia", "Progress tracking dashboard", "Pediatric-friendly interface"],
    imageUrl: "https://placehold.co/600x400?text=Vision+Therapy+VTS-1",
    badge: "Best Seller",
  },
  {
    id: "t2", slug: "low-vision-aid-lva500",
    name: "Low Vision Aid System LVA-500",
    categoryId: "therapeutic",
    tagline: "Enhancing independence for visually impaired",
    description: "The LVA-500 electronic magnifier system helps patients with low vision read, write, and recognize faces, enhancing daily independence.",
    features: ["Magnification: 2×–70×", "Full-color & high-contrast modes", "Foldable portable design", "Battery life: 8 hours"],
    imageUrl: "https://placehold.co/600x400?text=Low+Vision+LVA-500",
  },
  {
    id: "t3", slug: "ortho-k-fitting-kit-ok200",
    name: "Ortho-K Fitting Kit OK-200",
    categoryId: "therapeutic",
    tagline: "Myopia control through overnight lens fitting",
    description: "A complete orthokeratology fitting kit including trial lenses, topography-guided fitting software, and clinical reference guides.",
    features: ["Trial lens set: 40 lenses", "Compatible with major Ortho-K brands", "Fitting guide & clinical manual", "Carry case included"],
    imageUrl: "https://placehold.co/600x400?text=Ortho-K+Kit+OK-200",
  },
  {
    id: "t4", slug: "amblyopia-patching-system-aps100",
    name: "Amblyopia Patching System APS-100",
    categoryId: "therapeutic",
    tagline: "Effective lazy eye treatment for children",
    description: "The APS-100 includes calibrated occlusion patches and a compliance-tracking companion app, ensuring optimal patching schedules for amblyopic children.",
    features: ["Hypoallergenic adhesive patches", "4 sizes (infant to adult)", "Companion app with wear reminders", "Progress reporting for clinicians"],
    imageUrl: "https://placehold.co/600x400?text=Amblyopia+APS-100",
  },
  {
    id: "t5", slug: "red-green-bar-reader-rgb50",
    name: "Red-Green Bar Reader RGB-50",
    categoryId: "therapeutic",
    tagline: "Classic binocular vision therapy tool",
    description: "A simple yet effective tool for anti-suppression and binocular vision therapy, used alongside red-green anaglyphic glasses.",
    features: ["Durable acrylic construction", "Multiple bar widths", "Compatible with standard anaglyphic glasses", "Used in clinic & home therapy"],
    imageUrl: "https://placehold.co/600x400?text=Bar+Reader+RGB-50",
  },
  {
    id: "t6", slug: "convergence-trainer-ct50",
    name: "Convergence Trainer CT-50",
    categoryId: "therapeutic",
    tagline: "Strengthening eye convergence muscles",
    description: "The CT-50 brock string and convergence trainer kit helps clinicians treat convergence insufficiency through structured exercises.",
    features: ["Brock string (3m)", "Marsden ball included", "Step-by-step exercise guide", "Suitable for all ages"],
    imageUrl: "https://placehold.co/600x400?text=Convergence+CT-50",
  },
  {
    id: "t7", slug: "color-vision-test-cvt300",
    name: "Color Vision Test Set CVT-300",
    categoryId: "therapeutic",
    tagline: "Comprehensive color deficiency screening",
    description: "The CVT-300 set includes Ishihara plates, Farnsworth D-15, and HRR pseudoisochromatic plates for thorough color vision assessment.",
    features: ["Ishihara 38-plate set", "Farnsworth D-15 panel", "HRR plates (4th edition)", "Illuminant C daylight lamp included"],
    imageUrl: "https://placehold.co/600x400?text=Color+Vision+CVT-300",
  },
  {
    id: "t8", slug: "electroretinography-erg100",
    name: "Electroretinography System ERG-100",
    categoryId: "therapeutic",
    tagline: "Objective retinal function assessment",
    description: "The ERG-100 measures the electrical response of retinal cells to light stimulation — essential for diagnosing retinal dystrophies and monitoring drug toxicity.",
    features: ["Full-field & pattern ERG", "ISCEV standard protocols", "Wireless electrode system", "Automated waveform analysis"],
    imageUrl: "https://placehold.co/600x400?text=ERG+System+100",
    badge: "New",
  },
  {
    id: "t9", slug: "dry-eye-treatment-det200",
    name: "Dry Eye Treatment Device DET-200",
    categoryId: "therapeutic",
    tagline: "Targeted relief for dry eye syndrome",
    description: "The DET-200 delivers controlled warm thermal pulsation to the meibomian glands, improving lipid layer quality and reducing dry eye symptoms.",
    features: ["Pulsating thermal massage", "12-minute treatment cycle", "Single-use eye cup system", "Compatible with all eye shapes"],
    imageUrl: "https://placehold.co/600x400?text=Dry+Eye+DET-200",
  },
  {
    id: "t10", slug: "trial-lens-set-tls200",
    name: "Trial Lens Set TLS-200",
    categoryId: "therapeutic",
    tagline: "Complete subjective refraction toolkit",
    description: "A professional 266-piece trial lens set in a durable foam-lined case, covering sphere, cylinder, prism, and accessories for complete refraction.",
    features: ["266 lenses total", "CR-39 optical plastic lenses", "Metal rims with anti-reflection coating", "Foam-lined aluminum carry case"],
    imageUrl: "https://placehold.co/600x400?text=Trial+Lens+TLS-200",
  },
];
```

---

## 4. Pages Specification

### 4.1 Home Page (`app/page.tsx`)

Build the following sections **in order**:

#### A. Hero Section
- Full-width, min-height `100vh`, centered content
- Background: faint radial gradient (`#E8F5FB` → `#FFFFFF`)
- Decorative: subtle blue blurred circle blob top-right (CSS `blur-3xl opacity-30`)
- Content:
  - Eyebrow label: `"Nepal's Premier Ophthalmic Equipment Supplier"`
  - H1: `"Precision Eye Care Equipment for Modern Healthcare"`
  - Subtext: `"Spriha International supplies hospitals and clinics across Nepal with certified diagnostic, surgical, and therapeutic ophthalmic equipment from world-renowned manufacturers."`
  - Two buttons: `[Explore Products]` (primary) linking to `/products`, `[About Us]` (outline) linking to `/about`
  - Stat bar below buttons: 3 stats inline — **"50+ Products"**, **"100+ Hospitals Served"**, **"Nationwide Delivery"** — separated by thin vertical dividers
- Hero image: a large placeholder image `https://placehold.co/700x500?text=Eye+Care+Equipment` positioned right side on `md:` screens (two-column grid layout)

#### B. What We Do Section
- Section label: `"Our Expertise"`
- H2: `"Comprehensive Eye Care Solutions"`
- Three feature cards side-by-side (`md:grid-cols-3`), each with:
  - Lucide icon (in a rounded `bg-[--color-accent-light]` square)
  - Bold title
  - Short description
  - Content:
    1. **Diagnostic Equipment** — Eye icon — "From autorefractors to OCT scanners, we supply precision diagnostic instruments that enable early detection and accurate diagnosis."
    2. **Surgical Instruments** — Scissors icon — "Phacoemulsification systems, surgical microscopes, and laser units sourced from certified global manufacturers."
    3. **Vision Therapy** — Activity icon — "Therapeutic devices and vision rehabilitation tools for optometrists and vision therapy specialists."

#### C. Featured Products Section
- Section label: `"Featured Products"`
- H2: `"Trusted by Eye Care Professionals"`
- Show **6 products** (pick 2 from each category) using the `ProductCard` component
- `[View All Products]` button centered below, linking to `/products`

#### D. Why Choose Us Section
- Light blue background (`bg-[--color-surface]`)
- H2: `"Why Spriha International?"`
- 4-column icon grid:
  1. **Certified Products** — ShieldCheck icon — "All equipment meets CE and ISO international quality standards."
  2. **After-Sales Support** — Wrench icon — "We provide installation, training, and long-term maintenance support."
  3. **Nationwide Reach** — MapPin icon — "Serving hospitals and clinics across all provinces of Nepal."
  4. **Expert Guidance** — Users icon — "Our team of ophthalmic professionals helps you choose the right equipment."

#### E. CTA Banner
- Dark blue background (`bg-[--color-primary]`), white text
- H2: `"Ready to Upgrade Your Eye Care Facility?"`
- Subtext: `"Contact our team today for product demos, pricing, and consultation."`
- Button: `[Get in Touch]` (white background, blue text) → `/contact`

---

### 4.2 Products Page (`app/products/page.tsx`)

- Hero band at top: blue background, H1 `"Our Products"`, subtitle text
- Category filter tabs (horizontal pill tabs):
  - `All`, `Diagnostic Equipment`, `Surgical Instruments`, `Therapeutic & Vision Therapy`
  - On click, filter `products` array by `categoryId`
  - Use `useState` for active filter
- Product grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` with `gap-8`
- Each `ProductCard` shows:
  - Product image (full width, `aspect-video`, `object-cover`, `rounded-t-2xl`)
  - Category badge (small pill with `--color-accent-light` bg)
  - Product name (H3)
  - Tagline (muted text)
  - `[View Details]` ghost button → `/products/[slug]`
  - If product has `badge` prop → show small top-right absolute badge (`"New"` in green, `"Best Seller"` in amber)

---

### 4.3 Product Detail Page (`app/products/[slug]/page.tsx`)

- Use `generateStaticParams` from `products.ts` for static generation
- Layout: two-column on desktop (image left, details right)
- Left: large product image
- Right:
  - Category badge
  - Product name (H1)
  - Tagline (muted, italic)
  - Full description
  - Key Features list (checkmark icons, `--color-accent`)
  - `[Contact for Pricing]` primary button → `/contact`
  - `[← Back to Products]` ghost link
- Below the two-column: a `"You might also like"` section showing 3 products from the same category

---

### 4.4 About Page (`app/about/page.tsx`)

Sections in order:

#### A. Page Hero
- H1: `"About Spriha International"`
- Subtext: `"Committed to advancing eye care across Nepal"`
- Background: same radial gradient as home hero

#### B. Our Story
- Two-column: image left, text right
- Image placeholder: `https://placehold.co/600x500?text=Our+Team`
- Text content:
  ```
  Spriha International was founded with a single purpose — to make world-class ophthalmic equipment 
  accessible to every hospital and clinic across Nepal. Starting from Kathmandu, we have grown into 
  a trusted partner for eye care professionals nationwide, supplying certified diagnostic, surgical, 
  and therapeutic equipment from leading global manufacturers.

  We understand the challenges faced by eye care providers in Nepal — limited access to quality 
  instruments, lack of after-sales support, and the high cost of importing equipment. Spriha 
  International was built to solve exactly these problems. We handle everything from procurement 
  and quality certification to delivery, installation, and technical training.

  Our team includes experienced optometrists, biomedical engineers, and logistics professionals 
  who are passionate about improving the quality of eye care in Nepal. We believe that every 
  patient — regardless of where they live — deserves access to accurate diagnosis and effective 
  treatment.
  ```

#### C. Our Mission & Vision
- Two cards side by side:
  - **Mission**: `"To be Nepal's most trusted ophthalmic equipment partner by supplying quality-certified instruments, providing exceptional after-sales support, and empowering eye care professionals to deliver better patient outcomes."`
  - **Vision**: `"A Nepal where every eye care clinic — urban or rural — has access to the precision instruments needed to diagnose and treat patients with confidence."`

#### D. Stats Bar
- 4 stats in a horizontal band (blue background):
  - **50+** Products in Portfolio
  - **100+** Hospitals & Clinics Served
  - **7** Provinces Covered
  - **5+** Years of Experience

#### E. Our Values
- 3 cards: **Integrity**, **Quality**, **Partnership**
- Brief descriptions under each

---

### 4.5 Contact Page (`app/contact/page.tsx`)

- Two-column layout on desktop:

**Left column — Contact Info:**
- H2: `"Get in Touch"`
- Subtext: `"Whether you need a product demo, pricing information, or technical support — our team is ready to help."`
- Three info items with icons:
  - 📍 **Address**: Kathmandu, Bagmati Province, Nepal
  - 📞 **Phone**: +977-XXXXXXXXXX
  - 📧 **Email**: info@sprihainternational.com
- Business hours: Sunday–Friday, 9:00 AM – 6:00 PM

**Right column — Contact Form:**
- Form fields:
  - Full Name (text input, required)
  - Email Address (email input, required)
  - Contact Number (tel input, required)
  - Message (textarea, 4 rows, optional)
- Submit button: `"Send Message"` (primary, full-width)
- On submit: show a simple inline success message `"Thank you! We'll get back to you soon."` (no actual API call needed — just `useState` toggle)
- Form styling: all inputs have `border border-[--color-border] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[--color-accent]`

---

## 5. Layout Components

### 5.1 Navbar (`components/layout/Navbar.tsx`)

- Sticky top, `backdrop-blur-sm bg-white/90 border-b border-[--color-border]`
- Left: Company logo text — `"Spriha"` in `--color-primary` (Playfair Display bold) + `"International"` in `--color-text-muted` (DM Sans regular), or use an SVG eye icon before the name
- Right: Nav links — `Home`, `Products`, `About`, `Contact`
- Active link: underline with `--color-accent`
- Mobile: hamburger menu → slide-down mobile nav
- CTA button in nav: `[Contact Us]` (small primary button) — visible on `md:` and up

### 5.2 Footer (`components/layout/Footer.tsx`)

- Background: `--color-primary` (dark blue), white text
- 4-column grid:
  1. **Brand column**: Logo, tagline `"Nepal's trusted partner in ophthalmic equipment."`, social icons (Facebook, LinkedIn, Instagram as lucide icons)
  2. **Quick Links**: Home, About, Products, Contact
  3. **Product Categories**: Diagnostic Equipment, Surgical Instruments, Therapeutic & Vision Therapy — each links to `/products` with appropriate query filter
  4. **Contact**: Address, phone, email, hours
- Bottom bar: `© 2025 Spriha International. All rights reserved.` centered, `border-t border-white/20`

---

## 6. Reusable UI Components

### `SectionLabel.tsx`
```tsx
// Renders the eyebrow label above section headings
// Props: { children: string }
// Output: <p className="border-l-4 border-[--color-accent] pl-3 text-sm uppercase tracking-widest text-[--color-text-muted] mb-3">{children}</p>
```

### `Badge.tsx`
```tsx
// Category or status badge
// Props: { children: string, variant?: "category" | "new" | "bestseller" }
// category → bg-[--color-accent-light] text-[--color-primary]
// new → bg-green-100 text-green-800
// bestseller → bg-amber-100 text-amber-800
```

### `Button.tsx`
```tsx
// Props: { variant?: "primary" | "outline" | "ghost", children, href?, onClick?, className? }
```

---

## 7. Next.js Configuration Notes

- Use **App Router** (`app/` directory), not Pages Router
- All pages are Server Components by default; add `"use client"` only where interactivity is needed (CategoryFilter, ContactForm, Navbar mobile menu)
- Use `next/link` for all internal navigation
- Use `next/image` for images (set `width` and `height` props; for placeholders, use `unoptimized` or configure `remotePatterns` for `placehold.co`)
- Add `placehold.co` to `next.config.js` `images.remotePatterns`
- `generateStaticParams` in `app/products/[slug]/page.tsx` must export all slugs from `data/products.ts`

```js
// next.config.js
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co" },
    ],
  },
};
module.exports = nextConfig;
```

---

## 8. Tailwind Configuration

```js
// tailwind.config.js
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body:    ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        primary:       "#0B4F8A",
        "primary-hover": "#083A67",
        accent:        "#2FA8D5",
        "accent-light": "#E8F5FB",
        surface:       "#F4F8FB",
        border:        "#DCE8F0",
        "text-main":   "#1A2A3A",
        "text-muted":  "#5A7A90",
      },
    },
  },
  plugins: [],
};
```

---

## 9. Font Setup in Root Layout

```tsx
// app/layout.tsx
import { Playfair_Display, DM_Sans } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-body text-text-main bg-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

---

## 10. Aesthetic Reminders for Codex

- **Do not use generic AI aesthetics**: no purple gradients, no Inter/Roboto, no flat card grids without depth.
- All section headings use `font-display` (Playfair Display); body text uses `font-body` (DM Sans).
- Blue (`#0B4F8A`) is the dominant color; cyan (`#2FA8D5`) is the accent. White is the base.
- Cards use subtle `shadow-sm` with `hover:shadow-md transition-shadow duration-200` — never hard box shadows.
- Spacing is generous: `py-20` between sections, `gap-8` in grids.
- Buttons are always `rounded-full` (pill shape).
- The overall feel should be: **clean, clinical, trustworthy, modern** — like a premium medical supplier, not a generic e-commerce site.
- Every section should feel intentional. Avoid filler. Keep it sharp.

---

## 11. Pages & Routes Summary

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/products` | All Products (filterable) |
| `/products/[slug]` | Product Detail |
| `/contact` | Contact |

---

*End of Spriha International Website Specification*
