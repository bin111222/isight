import Link from "next/link";
import { MapPin, Clock, Phone, Navigation, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import { SITE_URL, TREATMENT_LINKS } from "@/lib/sitemap";
import { getImageUrl } from "@/lib/imageUrl";
import {
  KHAR_CLINIC_JSON_LD,
  DADAR_CLINIC_JSON_LD,
  PHYSICIAN_JSON_LD,
} from "@/lib/physicianJsonLd";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import BookAppointmentCTA from "@/components/BookAppointmentCTA";

type ClinicKey = "eye-clinic-khar-west" | "eye-clinic-dadar";

type ClinicConfig = {
  slug: ClinicKey;
  heroImage: string;
  badge: string;
  headline: string;
  subheadline: string;
  clinicName: string;
  addressFull: string;
  landmark: string;
  hours: string;
  phoneDisplay: string;
  phoneHref: string;
  mapsUrl: string;
  mapsEmbedQuery: string;
  otherClinicHref: string;
  otherClinicLabel: string;
  neighborhoods: string[];
  accessNotes: string[];
  highlights: string[];
  faqs: Array<{ q: string; a: string }>;
  jsonLd: typeof KHAR_CLINIC_JSON_LD | typeof DADAR_CLINIC_JSON_LD;
};

const CLINICS: Record<ClinicKey, ClinicConfig> = {
  "eye-clinic-khar-west": {
    slug: "eye-clinic-khar-west",
    heroImage: getImageUrl("/blog/clinic-khar-west.webp"),
    badge: "NABH Accredited · Western Suburbs",
    headline: "Eye Hospital & Specialist in Khar West & Bandra, Mumbai",
    subheadline:
      "iSight Eye Care & Surgery, Khar West — led by Dr. Nikhil Nasta (20+ years experience). Advanced Contoura LASIK, stitchless cataract surgery, ICL, dry eye IPL, glaucoma & retina care on S.V. Road.",
    clinicName: "iSight Eye Care & Surgery – Khar West",
    addressFull: "Sapphire, 402, 4th Floor, Swami Vivekanand Rd, Khar West, Mumbai, Maharashtra 400052",
    landmark: "Above Kotak Mahindra Bank, S.V. Road, Khar West (5 mins from Bandra West & Khar Road Station)",
    hours: "Monday – Saturday: 9:00 AM – 7:00 PM (By Appointment)",
    phoneDisplay: "+91 86929 86033",
    phoneHref: "tel:+918692986033",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=iSight+Eye+Care+Surgery+Sapphire+Khar+West+Mumbai",
    mapsEmbedQuery: "iSight+Eye+Care+Surgery+Sapphire+Building+SV+Road+Khar+West+Mumbai",
    otherClinicHref: "/eye-clinic-dadar",
    otherClinicLabel: "Visit our Dadar East Centre",
    neighborhoods: [
      "Khar West",
      "Bandra West",
      "Bandra East (BKC)",
      "Santacruz West",
      "Pali Hill",
      "Carter Road",
      "Juhu",
      "Vile Parle West",
    ],
    accessNotes: [
      "Directly on S.V. Road in Sapphire Building (4th Floor, lift access for senior cataract patients)",
      "5 minutes from Khar Road Railway Station (Western Line) and 8 minutes from Bandra Station",
      "Easy cab/auto drop-off from Bandra West, Linking Road, Pali Hill, Santacruz West, and BKC",
    ],
    highlights: [
      "NABH-accredited eye care and microsurgery infrastructure",
      "Direct one-on-one consultations and surgeries by Dr. Nikhil Nasta (MBBS Gold Medalist, MS, DNB, ICO UK)",
      "Full diagnostic suite: Pentacam corneal mapping, Macular OCT, optical biometry, visual fields & dry eye workup",
      "Cashless Mediclaim / TPA desk for cataract, retina, glaucoma & corneal surgeries",
    ],
    faqs: [
      {
        q: "Where is iSight Eye Care located in Khar West?",
        a: "We are located at 402, 4th Floor, Sapphire Building, Swami Vivekanand (S.V.) Road, Above Kotak Mahindra Bank, Khar West, Mumbai 400052 — easily accessible from Bandra West, Linking Road, and Santacruz West.",
      },
      {
        q: "Does Dr. Nikhil Nasta consult at the Khar West clinic?",
        a: "Yes. Dr. Nikhil Nasta personally consults and performs evaluations and surgical planning at our Khar West centre. Call +91 86929 86033 or WhatsApp to book his next available slot.",
      },
      {
        q: "Which eye surgeries are offered at the Khar West / Bandra centre?",
        a: "We offer Contoura Vision & bladeless LASIK, SMILE, EVO ICL, micro-incision & robotic FLACS cataract surgery with Trifocal/EDOF IOLs, dry eye IPL therapy, glaucoma care, retinal care, pediatric ophthalmology, squint, and oculoplastic surgery.",
      },
      {
        q: "Is cashless Mediclaim accepted for cataract surgery in Khar West?",
        a: "Yes. Our NABH-accredited setup supports cashless TPA pre-authorization and itemized reimbursement across major Indian health insurers.",
      },
    ],
    jsonLd: KHAR_CLINIC_JSON_LD,
  },
  "eye-clinic-dadar": {
    slug: "eye-clinic-dadar",
    heroImage: getImageUrl("/blog/clinic-dadar-east.webp"),
    badge: "NABH Accredited · Central & South Mumbai",
    headline: "Eye Hospital & Specialist in Dadar East, Mumbai",
    subheadline:
      "iSight Eye Care & Surgery, Dadar East — led by Dr. Nikhil Nasta (20+ years experience). Comprehensive cataract surgery, Contoura LASIK, glaucoma, diabetic retina, dry eye & pediatric eye care on Dr. B.A. Road.",
    clinicName: "iSight Eye Care & Surgery – Dadar East",
    addressFull: "Earth Galaxy, 102, 1st Floor, Dr. Babasaheb Ambedkar Rd, Dadar East, Mumbai, Maharashtra 400014",
    landmark: "Opposite Dadar Parsi Gymkhana, Dr. B.A. Road, Dadar East (Near Dadar TT Circle)",
    hours: "Monday – Saturday: 9:00 AM – 7:00 PM (By Appointment)",
    phoneDisplay: "+91 86929 86033",
    phoneHref: "tel:+918692986033",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=iSight+Eye+Care+Surgery+Earth+Galaxy+Dadar+East+Mumbai",
    mapsEmbedQuery: "iSight+Eye+Care+Surgery+Earth+Galaxy+Dadar+East+Mumbai",
    otherClinicHref: "/eye-clinic-khar-west",
    otherClinicLabel: "Visit our Khar West & Bandra Centre",
    neighborhoods: [
      "Dadar East",
      "Dadar West",
      "Matunga",
      "Parel & Lower Parel",
      "Prabhadevi",
      "Worli",
      "Sion",
      "Wadala",
      "Byculla & South Mumbai",
    ],
    accessNotes: [
      "Located on Dr. Babasaheb Ambedkar Road right opposite Dadar Parsi Gymkhana (1st Floor, convenient elevator access for seniors)",
      "Minutes from Dadar Railway Station (Central & Western Lines) and Dadar TT Circle",
      "Quick access from Matunga, Parel, Prabhadevi, Worli, Sion, Wadala, and Eastern Express Highway",
    ],
    highlights: [
      "NABH-accredited eye care centre serving Central & South Mumbai families",
      "Led by Dr. Nikhil Nasta (MBBS Gold Medalist, MS, DNB, ICO UK, Aravind Glaucoma & Retina Fellowships)",
      "Complete cataract, premium IOL (Trifocal/EDOF), LASIK/ICL screening, glaucoma OCT & diabetic retina evaluations",
      "Dedicated TPA / Cashless Mediclaim assistance for surgical procedures",
    ],
    faqs: [
      {
        q: "Where is iSight Eye Care located in Dadar?",
        a: "Our Dadar centre is at 102, 1st Floor, Earth Galaxy, Dr. Babasaheb Ambedkar Road, Opposite Dadar Parsi Gymkhana, Dadar East, Mumbai 400014.",
      },
      {
        q: "Is the Dadar clinic convenient for senior citizens coming for cataract checkups?",
        a: "Yes. Located on the 1st floor with elevator access directly on Dr. B.A. Road opposite Dadar Parsi Gymkhana, it offers smooth drop-off and minimal walking for elderly patients.",
      },
      {
        q: "What treatments are available at the Dadar East eye clinic?",
        a: "Comprehensive eye exams, cataract surgery with Monofocal/EDOF/Trifocal lenses, LASIK/Contoura/ICL consultations, glaucoma diagnostics (OCT & visual fields), diabetic retinopathy care, dry eye treatment, pediatric eye checks, and oculoplasty.",
      },
      {
        q: "How do I book an appointment with Dr. Nikhil Nasta in Dadar?",
        a: "Call or WhatsApp +91 86929 86033, or book directly online through our Consult page to confirm Dr. Nasta's Dadar East consultation timings.",
      },
    ],
    jsonLd: DADAR_CLINIC_JSON_LD,
  },
};

const FEATURED_PROCEDURES = [
  "/lasik-surgery-mumbai",
  "/contoura-vision-mumbai",
  "/smile-eye-surgery-mumbai",
  "/icl-surgery-mumbai",
  "/cataract-surgery-mumbai",
  "/robotic-cataract-surgery-mumbai",
  "/trifocal-iol-surgery-mumbai",
  "/edof-iol-surgery-mumbai",
  "/dry-eye-treatment-mumbai",
  "/glaucoma-treatment-mumbai",
  "/retinal-surgery-mumbai",
  "/pediatric-eye-care-mumbai",
];

export default function ClinicLocationPage({ slug }: { slug: ClinicKey }) {
  const clinic = CLINICS[slug];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: clinic.clinicName, item: `${SITE_URL}/${clinic.slug}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: clinic.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const procedures = TREATMENT_LINKS.filter((l) => FEATURED_PROCEDURES.includes(l.href));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinic.jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PHYSICIAN_JSON_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <article className="min-h-screen bg-silver-100">
        {/* Hero */}
        <header className="relative overflow-hidden bg-navy-900 pt-10 pb-16 sm:pt-14 sm:pb-24 text-white">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={clinic.heroImage}
              alt={`${clinic.clinicName} – Dr. Nikhil Nasta, Mumbai`}
              className="w-full h-full object-cover opacity-30"
              fetchPriority="high"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/75" aria-hidden />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
            <nav className="flex items-center gap-2 text-sm text-white/80 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span aria-hidden className="opacity-60">/</span>
              <span className="text-white font-medium" aria-current="page">
                {clinic.clinicName}
              </span>
            </nav>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-clinical-500/20 border border-clinical-400/30 text-clinical-200 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden />
              {clinic.badge}
            </span>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]">
              {clinic.headline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
              {clinic.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/consult"
                className="inline-flex items-center gap-2 rounded-xl bg-clinical-500 px-6 py-3 text-sm font-semibold text-white hover:bg-clinical-400 transition-colors"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
              <a
                href={clinic.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden />
                Call {clinic.phoneDisplay}
              </a>
              <a
                href={clinic.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-medium text-white/90 hover:bg-white/10 transition-colors"
              >
                <Navigation className="w-4 h-4" aria-hidden />
                Get Directions
              </a>
            </div>
          </div>
        </header>

        {/* Address, Hours & Map Card */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl sm:rounded-3xl bg-white p-6 sm:p-8 shadow-soft-lg border border-silver-200/70">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Clinic Address &amp; Timings
              </h2>

              <div className="flex items-start gap-3 text-navy-700">
                <MapPin className="w-5 h-5 text-clinical-500 flex-shrink-0 mt-1" aria-hidden />
                <div>
                  <p className="font-semibold text-navy-900">{clinic.clinicName}</p>
                  <p className="text-sm sm:text-base mt-1 leading-relaxed">{clinic.addressFull}</p>
                  <p className="text-sm text-navy-500 mt-1">
                    <strong>Landmark:</strong> {clinic.landmark}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-navy-700">
                <Clock className="w-5 h-5 text-clinical-500 flex-shrink-0 mt-0.5" aria-hidden />
                <p className="text-sm sm:text-base">{clinic.hours}</p>
              </div>

              <div className="flex items-start gap-3 text-navy-700">
                <Phone className="w-5 h-5 text-clinical-500 flex-shrink-0 mt-0.5" aria-hidden />
                <a href={clinic.phoneHref} className="text-sm sm:text-base font-semibold text-clinical-600 hover:underline">
                  {clinic.phoneDisplay}
                </a>
              </div>

              <div className="pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-500 mb-2">
                  How to Reach Us
                </h3>
                <ul className="space-y-2 text-sm text-navy-700">
                  {clinic.accessNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-clinical-500 flex-shrink-0 mt-0.5" aria-hidden />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-silver-200 bg-silver-100">
                <iframe
                  title={`Google Map for ${clinic.clinicName}`}
                  src={`https://www.google.com/maps?q=${clinic.mapsEmbedQuery}&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-clinical-600 hover:underline"
                >
                  Open in Google Maps →
                </a>
                <Link href={clinic.otherClinicHref} className="font-medium text-navy-600 hover:text-clinical-600">
                  {clinic.otherClinicLabel} →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights & Neighborhoods Served */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-soft border border-silver-200/70">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                Why Patients Choose This Centre
              </h2>
              <ul className="mt-5 space-y-3">
                {clinic.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-navy-700">
                    <CheckCircle2 className="w-5 h-5 text-clinical-500 flex-shrink-0 mt-0.5" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-soft border border-silver-200/70">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                Nearby Mumbai Neighbourhoods Served
              </h2>
              <p className="mt-3 text-sm sm:text-base text-navy-600 leading-relaxed">
                Patients visit Dr. Nikhil Nasta at our {clinic.clinicName} from across the surrounding catchment:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {clinic.neighborhoods.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 rounded-full bg-silver-100 border border-silver-200 text-xs sm:text-sm font-medium text-navy-800"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Available Treatments */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
            Eye Treatments Available at This Centre
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {procedures.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center justify-between rounded-xl bg-white border border-silver-200/80 hover:border-clinical-400/50 px-4 py-3.5 text-sm sm:text-base font-medium text-navy-800 hover:text-clinical-600 shadow-sm transition-all"
              >
                <span>{label.replace(/\s+Mumbai$/, "")}</span>
                <span className="text-clinical-500 group-hover:translate-x-1 transition-transform" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 mb-6">
            Frequently Asked Questions
          </h2>
          <FAQAccordion faqs={clinic.faqs} defaultValue="0" />
        </section>

        <div className="mt-14">
          <BookAppointmentCTA variant="fullBleed" />
        </div>
      </article>
    </>
  );
}
