import type { Category, Product } from "../types";

export const categories: Category[] = [
  {
    id: "diagnostic",
    name: "Diagnostic Equipment",
    description:
      "Precision instruments for comprehensive eye examinations and vision assessment.",
    icon: "Eye",
  },
  {
    id: "surgical",
    name: "Surgical Instruments",
    description:
      "High-grade tools designed for ophthalmic surgical procedures.",
    icon: "Stethoscope",
  },
  {
    id: "therapeutic",
    name: "Therapeutic & Vision Therapy",
    description:
      "Equipment for vision rehabilitation, therapy, and patient care.",
    icon: "Activity",
  },
];

export const products: Product[] = [
  {
    id: "d1",
    slug: "autorefractor-ark-1",
    name: "AutoRefractor ARK-1",
    categoryId: "diagnostic",
    tagline: "Fast, accurate refractive error measurement",
    description:
      "The ARK-1 autorefractor delivers reliable objective refraction results in seconds. Ideal for busy outpatient clinics requiring high patient throughput without compromising accuracy.",
    features: [
      "Measurement time < 0.3 seconds",
      "Fogging method for relaxed accommodation",
      "Large-capacity memory",
      "Built-in printer",
    ],
    imageUrl: "https://placehold.co/600x400?text=AutoRefractor+ARK-1",
    badge: "Best Seller",
  },
  {
    id: "d2",
    slug: "digital-slit-lamp-sl900",
    name: "Digital Slit Lamp SL-900",
    categoryId: "diagnostic",
    tagline: "Superior anterior segment visualization",
    description:
      "The SL-900 slit lamp combines LED illumination with a high-resolution digital camera for detailed imaging of the cornea, lens, and anterior chamber.",
    features: [
      "LED coaxial illumination",
      "5-step magnification (6x-40x)",
      "Integrated 12MP digital camera",
      "USB image export",
    ],
    imageUrl: "https://placehold.co/600x400?text=Slit+Lamp+SL-900",
  },
  {
    id: "s1",
    slug: "phacoemulsification-system-phaco800",
    name: "Phacoemulsification System PHACO-800",
    categoryId: "surgical",
    tagline: "Advanced cataract surgery platform",
    description:
      "The PHACO-800 delivers precise ultrasound energy for safe, efficient lens emulsification during cataract surgery, with real-time IOP compensation.",
    features: [
      "OZil torsional ultrasound",
      "Active fluidics control",
      "Customizable surgical profiles",
      "Built-in peristaltic pump",
    ],
    imageUrl: "https://placehold.co/600x400?text=Phaco+System+800",
    badge: "Best Seller",
  },
  {
    id: "s2",
    slug: "ophthalmic-surgical-microscope-sm1200",
    name: "Surgical Microscope SM-1200",
    categoryId: "surgical",
    tagline: "Exceptional clarity for ophthalmic surgery",
    description:
      "The SM-1200 surgical microscope offers superior optics and coaxial illumination for anterior and posterior segment procedures.",
    features: [
      "Magnification: 3.4x-22.3x",
      "Motorized zoom & focus",
      "Posterior segment module-ready",
      "Integrated video output",
    ],
    imageUrl: "https://placehold.co/600x400?text=Surgical+Microscope+SM-1200",
  },
  {
    id: "t1",
    slug: "vision-therapy-system-vts1",
    name: "Vision Therapy System VTS-1",
    categoryId: "therapeutic",
    tagline: "Comprehensive binocular vision rehabilitation",
    description:
      "The VTS-1 is a computerized vision therapy platform designed for optometrists treating amblyopia, convergence insufficiency, and binocular vision disorders.",
    features: [
      "20+ therapy programs",
      "Dichoptic treatment mode",
      "Progress tracking dashboard",
      "Pediatric-friendly interface",
    ],
    imageUrl: "https://placehold.co/600x400?text=Vision+Therapy+VTS-1",
    badge: "Best Seller",
  },
  {
    id: "t2",
    slug: "low-vision-aid-lva500",
    name: "Low Vision Aid System LVA-500",
    categoryId: "therapeutic",
    tagline: "Enhancing independence for visually impaired",
    description:
      "The LVA-500 electronic magnifier system helps patients with low vision read, write, and recognize faces, enhancing daily independence.",
    features: [
      "Magnification: 2x-70x",
      "High-contrast modes",
      "Foldable portable design",
      "Battery life: 8 hours",
    ],
    imageUrl: "https://placehold.co/600x400?text=Low+Vision+LVA-500",
  },
];

export const featuredProducts = products;

export const categoryLookup = Object.fromEntries(
  categories.map((category) => [category.id, category]),
);
