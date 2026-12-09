-- Migration: 20261209000000_publish_legal_policies.sql
-- Ensure schema & constraint support all 7 policy types, then publish finalized Fameuxarte legal policies

ALTER TABLE public.legal_documents
ADD COLUMN IF NOT EXISTS title TEXT,
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
ADD COLUMN IF NOT EXISTS effective_at TIMESTAMP WITH TIME ZONE;

ALTER TABLE public.legal_documents DROP CONSTRAINT IF EXISTS legal_documents_document_type_check;
ALTER TABLE public.legal_documents ADD CONSTRAINT legal_documents_document_type_check
  CHECK (document_type IN ('artist_agreement', 'terms_conditions', 'privacy_policy', 'shipping_policy', 'return_policy', 'buyer_terms', 'cookie_policy'));

-- Archive any existing drafts/old versions for these document types, then insert published v1.0
UPDATE public.legal_documents
SET status = 'archived'
WHERE document_type IN (
  'privacy_policy',
  'terms_conditions',
  'artist_agreement',
  'buyer_terms',
  'return_policy',
  'shipping_policy',
  'cookie_policy'
)
AND status != 'published';

-- Upsert/replace draft v1.0 rows or insert fresh published rows
DELETE FROM public.legal_documents
WHERE version = '1.0'
  AND document_type IN (
    'privacy_policy',
    'terms_conditions',
    'artist_agreement',
    'buyer_terms',
    'return_policy',
    'shipping_policy',
    'cookie_policy'
  );

INSERT INTO public.legal_documents (document_type, title, version, status, content, effective_at)
VALUES
  (
    'artist_agreement',
    'Artist Agreement',
    '1.0',
    'published',
    '# Fameuxarte Artist Agreement

**Effective Date:** December 2026

Welcome to Fameuxarte. By listing your original artwork on Fameuxarte, you agree to the following terms:

1. **Originality & Copyright:** You must be the sole creator of every listed artwork and hold full copyright and right to sell. Mass-produced prints or unauthorized reproductions are not permitted.
2. **Commission & Payouts:** Fameuxarte retains a flat **30% marketplace commission** on every completed sale. You receive **70% of the listed sale price**. Payouts are initiated after the **7-day buyer inspection window** following confirmed delivery.
3. **Pricing & Shipping:** Listed prices are in **INR** and must be inclusive of domestic packaging and **Free Insured Pan-India Shipping** coordinated via Fameuxarte logistics partners.
4. **Packaging & Dispatch:** You agree to package sold artworks securely with corner protectors and waterproof wrapping, and hand them over for courier pickup within the scheduled dispatch window.
5. **Accuracy:** Dimensions, medium, framing status, and photographs must accurately represent the physical artwork.
6. **Damage & Returns:** If an artwork arrives damaged due to inadequate packaging or materially differs from its listing, Fameuxarte may issue a buyer refund under our 7-day return policy.

For support, contact fameuxarte@gmail.com or WhatsApp +91-8921487385.',
    NOW()
  ),
  (
    'buyer_terms',
    'Buyer Terms',
    '1.0',
    'published',
    '# Fameuxarte Buyer Terms

**Effective Date:** December 2026

1. **Authentic Original Art:** Every artwork listed on Fameuxarte is an original work created by a vetted artist and ships with a signed Certificate of Authenticity.
2. **Pricing & Currency:** Foreign currency conversions displayed on the site are for convenience only. All orders are processed and settled in **Indian Rupees (INR)** via Razorpay.
3. **Free Insured Shipping:** Standard insured pan-India shipping is included in the listed price at no extra charge.
4. **Delivery & Inspection:** Please inspect your package upon delivery. Any transit damage or material mismatch must be reported within **7 days of delivery** with photo/video proof.
5. **Custom & Commissioned Works:** Custom-sized or commissioned artworks are final sale unless damaged in transit.',
    NOW()
  ),
  (
    'shipping_policy',
    'Shipping & Delivery Policy',
    '1.0',
    'published',
    '# Shipping & Delivery Policy

**Effective Date:** December 2026

1. **Free Insured Pan-India Shipping:** Shipping and transit insurance are built into the listed artwork price. There are no hidden shipping charges at checkout across India.
2. **Dispatch & Delivery Timelines:** Artworks are typically dispatched from the artist''s studio within **3–5 business days** and delivered within **5–10 business days** across India via insured courier partners.
3. **Protective Packaging:** All canvases and framed works are packed with edge protectors, cushioning, and moisture-resistant wrapping.
4. **Order Tracking:** Once dispatched, tracking details (AWB) are shared via email and available in your account.',
    NOW()
  ),
  (
    'return_policy',
    'Refund & Cancellation Policy',
    '1.0',
    'published',
    '# Refund & Cancellation Policy

**Effective Date:** December 2026

1. **Order Cancellations:** Orders may be cancelled within **12 hours** of placement if the artwork has not yet been dispatched.
2. **7-Day Return Guarantee (Damage or Mismatch):** We offer a **7-day return or replacement** window from the date of delivery if the artwork arrives **damaged in transit** or **does not match the listing** (wrong work, incorrect dimensions, or material defect).
3. **How to Claim:** Contact us within 7 days of delivery at fameuxarte@gmail.com or WhatsApp **+91-8921487385** with clear photos/video of the packaging and artwork.
4. **Refund Processing:** Approved refunds are processed via Razorpay back to your original payment method within **7–10 business days**.',
    NOW()
  ),
  (
    'terms_conditions',
    'Terms & Conditions',
    '1.0',
    'published',
    '# Terms & Conditions

**Effective Date:** December 2026

By accessing or purchasing from Fameuxarte (https://fameuxarte.com), you agree to comply with these Terms & Conditions, our Buyer Terms, Shipping Policy, and Refund Policy. Fameuxarte operates as a curated online marketplace connecting independent artists with homeowners, offices, and interior designers across India. All intellectual property in listed artworks remains with the respective artists unless explicitly transferred in writing.',
    NOW()
  ),
  (
    'privacy_policy',
    'Privacy Policy',
    '1.0',
    'published',
    '# Privacy Policy

**Effective Date:** December 2026

Fameuxarte respects your privacy. We collect only the information necessary to process orders, coordinate insured art delivery, verify artists, and respond to enquiries:
- **Account & Order Data:** Name, email, phone/WhatsApp number, and delivery address stored securely via Supabase.
- **Payments:** Processed securely by Razorpay; Fameuxarte does not store card or UPI credentials.
- **Analytics:** We use Google Analytics (GA4) and PostHog to understand site usage and improve buyer discovery.

To request data deletion or updates, contact fameuxarte@gmail.com.',
    NOW()
  ),
  (
    'cookie_policy',
    'Cookie Policy',
    '1.0',
    'published',
    '# Cookie Policy

**Effective Date:** December 2026

Fameuxarte uses essential cookies/local storage for authentication, shopping cart persistence, and currency display preferences, as well as analytics cookies (Google Analytics and PostHog) to measure site performance and improve your browsing experience.',
    NOW()
  );
