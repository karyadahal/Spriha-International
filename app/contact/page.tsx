import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "../../components/contact/ContactForm";
import { SectionLabel } from "../../components/ui/SectionLabel";

const contactItems = [
  {
    title: "Address",
    value: "Balkot, Bhaktapur, Bagmati Province, Nepal",
    Icon: MapPin,
  },
  {
    title: "Phone",
    value: "+977-XXXXXXXXXX",
    Icon: Phone,
  },
  {
    title: "Email",
    value: "info@sprihainternational.com",
    Icon: Mail,
  },
];

export default function ContactPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-8">
          <div className="space-y-4">
            <SectionLabel>Contact</SectionLabel>
            <h1 className="text-5xl">Get In Touch</h1>
            <p className="max-w-xl text-[1.02rem] text-(--color-text-muted)">
              Whether you need a product demo, pricing information, or technical
              support, we&apos;ll help you find the most suitable path forward
              for your clinic or hospital.
            </p>
          </div>

          <div className="grid gap-4">
            {contactItems.map(({ title, value, Icon }) => (
              <article
                key={title}
                className="rounded-[28px] border border-(--color-border) bg-white p-5 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-(--color-accent-light) text-(--color-primary)">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-(--color-primary)">
                      {title}
                    </p>
                    <p className="text-[0.98rem] text-(--color-text-muted)">
                      {value}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-[28px] border border-(--color-border) bg-(--color-surface) p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-(--color-primary)">
              Business Hours
            </p>
            <p className="mt-3 text-[0.98rem] text-(--color-text-muted)">
              Sunday-Friday, 9:00 AM - 6:00 PM
            </p>
          </div>
        </div>

        <div className="rounded-[34px] border border-(--color-border) bg-white p-6 shadow-sm sm:p-8">
          <div className="space-y-4">
            <SectionLabel>Send A Message</SectionLabel>
            <h2 className="text-4xl">Tell us what you&apos;re looking for</h2>
            <p className="text-(--color-text-muted)">
              Share your requirements and we&apos;ll get back to you with the
              most relevant guidance as soon as possible.
            </p>
          </div>

          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
