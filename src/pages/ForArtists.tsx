import React from "react";
import { Link } from "react-router-dom";
import HomeNav from "@/components/home/HomeNav";
import { SEO } from "@/components/SEO";
import { Check, ShieldCheck, Truck, Users } from "lucide-react";

const ForArtists = () => {
  return (
    <div className="min-h-screen bg-obsidian flex flex-col">
      <SEO
        title="Sell Original Art on Fameuxarte | For Artists"
        description="Showcase and sell your original paintings to homeowners, offices, and interior designers across India. 30% flat commission, free insured logistics, and verified artist profiles."
      />
      <HomeNav />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="bg-obsidian px-4 sm:px-6 pb-12 sm:pb-16 pt-12 sm:pt-16 text-center">
          <div className="mx-auto max-w-[680px]">
            <div className="mb-5 flex items-center justify-center gap-2">
              <span className="h-[6px] w-[6px] rounded-full bg-gold" />
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#555]">
                For Independent Artists
              </span>
            </div>

            <h1 className="mb-[18px] text-[32px] font-medium leading-[1.08] tracking-[-0.025em] text-linen sm:text-[44px]">
              Sell Your Original Art
              <br />
              to Homes &amp; Designers.
            </h1>

            <p className="mx-auto mb-7 max-w-[520px] text-[14px] leading-[1.75] text-[#888]">
              We connect vetted contemporary artists with homeowners, office buyers, and interior designers across India — with transparent 70/30 splits and insured doorstep delivery.
            </p>

            <div className="mb-6 flex flex-col justify-center gap-[10px] sm:flex-row">
              <Link
                to="/apply"
                className="inline-block rounded-[6px] bg-linen px-6 py-[11px] text-center text-[13px] font-medium text-obsidian transition-opacity hover:opacity-90"
              >
                Apply as an Artist
              </Link>
              <Link
                to="/legal/artist-terms"
                className="inline-block rounded-[6px] border border-[#2a2a2a] px-6 py-[11px] text-center text-[13px] text-[#888] transition-colors hover:text-linen"
              >
                Read Artist Terms
              </Link>
            </div>
          </div>
        </section>

        {/* TRANSPARENT TERMS */}
        <section className="border-t border-[#1a1a1a] px-4 sm:px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-[960px] grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[10px] border border-[#1a1a1a] bg-[#0d0d0d] p-6">
              <Users className="h-5 w-5 text-gold mb-4" />
              <h2 className="text-[18px] font-medium text-linen mb-2">Keep 70% of Every Sale</h2>
              <p className="text-[13px] leading-[1.7] text-[#777]">
                No listing fees and no monthly subscriptions. Fameuxarte retains a flat 30% marketplace commission only when your artwork sells.
              </p>
            </div>

            <div className="rounded-[10px] border border-[#1a1a1a] bg-[#0d0d0d] p-6">
              <Truck className="h-5 w-5 text-gold mb-4" />
              <h2 className="text-[18px] font-medium text-linen mb-2">Insured Logistics Support</h2>
              <p className="text-[13px] leading-[1.7] text-[#777]">
                We coordinate insured courier pickup across India and issue a signed Certificate of Authenticity for every sold original.
              </p>
            </div>

            <div className="rounded-[10px] border border-[#1a1a1a] bg-[#0d0d0d] p-6">
              <ShieldCheck className="h-5 w-5 text-gold mb-4" />
              <h2 className="text-[18px] font-medium text-linen mb-2">Vetted Artist Profiles</h2>
              <p className="text-[13px] leading-[1.7] text-[#777]">
                Every applicant is personally reviewed by our curation team so collectors and interior designers know they are buying authentic original work.
              </p>
            </div>
          </div>
        </section>

        {/* WHAT IS LIVE TODAY */}
        <section className="border-t border-[#1a1a1a] bg-[#080808] px-4 sm:px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-[720px] rounded-[10px] border border-[#1a1a1a] bg-[#0d0d0d] p-8 sm:p-10">
            <h2 className="text-[22px] font-medium text-linen mb-2 text-center">How Selling Works</h2>
            <p className="text-[13px] text-[#666] text-center mb-8">
              Simple, transparent onboarding for working artists.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Apply with your portfolio and identity verification in under 5 minutes.",
                "Upload your original artworks with clear dimensions, medium, and INR pricing (inclusive of shipping).",
                "Our team pitches your work directly to homeowners, offices, and interior designers.",
                "When an artwork sells, you package it securely, we handle insured delivery, and you receive 70% payout after the 7-day buyer inspection window.",
              ].map((stepText, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[13px] leading-[1.6] text-[#aaa]">
                  <Check className="h-4 w-4 text-verified shrink-0 mt-0.5" />
                  <span>{stepText}</span>
                </li>
              ))}
            </ul>

            <div className="text-center">
              <Link
                to="/apply"
                className="inline-block rounded-[6px] bg-linen px-6 py-[11px] text-[13px] font-medium text-obsidian transition-opacity hover:opacity-90"
              >
                Start Your Application
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ForArtists;
