import { ShieldCheck, Truck, MessageCircle } from "lucide-react";

const reasons = [
  {
    title: "Hand-curated originals",
    body: "Every artist is vetted and every piece ships with a signed Certificate of Authenticity — never mass-produced prints.",
    icon: ShieldCheck,
  },
  {
    title: "Free insured shipping & 7-day returns",
    body: "Shipping and transit insurance are built into the listed price. Protected by our 7-day damage or mismatch return policy.",
    icon: Truck,
  },
  {
    title: "Free wall-styling advice",
    body: "Not sure what fits your wall or client project? Message our curation team on WhatsApp for tailored recommendations.",
    icon: MessageCircle,
  },
];

const WhySection = () => {
  return (
    <section className="bg-transparent px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-7 text-center text-[22px] font-medium tracking-[-0.015em] text-linen">
          Why homeowners & designers choose Fameuxarte
        </h2>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {reasons.map(({ title, body, icon: Icon }) => (
            <article key={title} className="rounded-[10px] border border-border-subtle bg-surface-2 p-5">
              <Icon className="mb-[14px] h-5 w-5 text-gold" />
              <h3 className="mb-[6px] text-[13px] font-medium text-[#d0ccc4]">{title}</h3>
              <p className="text-[12px] leading-[1.7] text-[#555]">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
