"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowRight } from "lucide-react";

type ComparisonOption = {
  id: string;
  name: string;
  badge: string;
  href: string;
  idealFor: string;
  costRange: string;
  highlights: string[];
  metrics: Array<{ label: string; value: string }>;
};

const IOL_OPTIONS: ComparisonOption[] = [
  {
    id: "monofocal",
    name: "Monofocal IOL",
    badge: "Essential Clarity",
    href: "/cataract-surgery-mumbai",
    idealFor: "Patients comfortable wearing reading glasses for phones, books, and computer work.",
    costRange: "₹25,000 – ₹55,000 / eye",
    highlights: [
      "Sharp, high-contrast distance vision (driving, TV)",
      "Lowest risk of night glare or halos",
      "Widely covered under standard Mediclaim / TPA sub-limits",
    ],
    metrics: [
      { label: "Distance Vision", value: "Excellent" },
      { label: "Intermediate (Laptop)", value: "Glasses usually needed" },
      { label: "Near (Reading)", value: "Reading glasses needed" },
      { label: "Night Driving Halos", value: "Minimal / None" },
    ],
  },
  {
    id: "edof",
    name: "EDOF IOL",
    badge: "Best for Night Driving",
    href: "/edof-iol-surgery-mumbai",
    idealFor: "Active professionals and frequent night drivers wanting seamless distance + computer vision with fewer halos.",
    costRange: "₹75,000 – ₹1,30,000 / eye",
    highlights: [
      "Continuous elongated focus from far to arm's length",
      "Significantly fewer halos & glare than traditional multifocals",
      "Great for screens, driving, golf, and daily independence",
    ],
    metrics: [
      { label: "Distance Vision", value: "Excellent" },
      { label: "Intermediate (Laptop)", value: "Excellent (glasses-free)" },
      { label: "Near (Fine Print)", value: "Functional; light readers for tiny text" },
      { label: "Night Driving Halos", value: "Very Low" },
    ],
  },
  {
    id: "multifocal",
    name: "Multifocal IOL",
    badge: "Dual-Range Freedom",
    href: "/multifocal-iol-surgery-mumbai",
    idealFor: "Patients seeking strong spectacle reduction for both distance and reading.",
    costRange: "₹65,000 – ₹1,15,000 / eye",
    highlights: [
      "Distinct optical zones for distance and near focus",
      "High spectacle independence for everyday tasks",
      "Toric versions available to correct corneal astigmatism",
    ],
    metrics: [
      { label: "Distance Vision", value: "Very Good" },
      { label: "Intermediate (Laptop)", value: "Good" },
      { label: "Near (Reading)", value: "Very Good (glasses-free)" },
      { label: "Night Driving Halos", value: "Mild (adapts over 1–3 months)" },
    ],
  },
  {
    id: "trifocal",
    name: "Trifocal IOL",
    badge: "Maximum Spectacle Freedom",
    href: "/trifocal-iol-surgery-mumbai",
    idealFor: "Patients who want maximum freedom from glasses across far, laptop, and fine-print reading.",
    costRange: "₹95,000 – ₹1,55,000 / eye",
    highlights: [
      "Three dedicated focal points: distance, intermediate, and near",
      "Highest rate of complete spectacle independence",
      "Ideal with precision biometry & robotic FLACS cataract surgery",
    ],
    metrics: [
      { label: "Distance Vision", value: "Excellent" },
      { label: "Intermediate (Laptop)", value: "Excellent" },
      { label: "Near (Reading)", value: "Excellent (glasses-free)" },
      { label: "Night Driving Halos", value: "Mild–Moderate initially (neuro-adapts)" },
    ],
  },
];

const REFRACTIVE_OPTIONS: ComparisonOption[] = [
  {
    id: "lasik",
    name: "Bladeless Femto-LASIK",
    badge: "Proven Standard",
    href: "/lasik-surgery-mumbai",
    idealFor: "Adults (18+) with stable myopia/astigmatism and healthy corneal thickness.",
    costRange: "₹70,000 – ₹1,00,000 (both eyes)",
    highlights: [
      "100% bladeless femtosecond flap creation",
      "Fast visual recovery within 24–48 hours",
      "Proven global safety track record over decades",
    ],
    metrics: [
      { label: "Flap Created?", value: "Yes (bladeless femto flap)" },
      { label: "Power Range", value: "Up to -8D myopia, -4D cylinder" },
      { label: "Thin Cornea Fit", value: "Requires adequate thickness" },
      { label: "Return to Work", value: "1–2 days" },
    ],
  },
  {
    id: "contoura",
    name: "Contoura Vision",
    badge: "HD Topography-Guided",
    href: "/contoura-vision-mumbai",
    idealFor: "Patients seeking HD visual clarity, astigmatism precision, and reduced night glare.",
    costRange: "₹95,000 – ₹1,50,000 (both eyes)",
    highlights: [
      "Maps 22,000 unique elevation points on each cornea",
      "Corrects corneal irregularities & higher-order aberrations",
      "Sharper night vision and contrast sensitivity",
    ],
    metrics: [
      { label: "Flap Created?", value: "Yes (bladeless femto flap)" },
      { label: "Power Range", value: "Up to -8D myopia, high-precision cylinder" },
      { label: "Thin Cornea Fit", value: "Requires adequate thickness" },
      { label: "Return to Work", value: "1–2 days" },
    ],
  },
  {
    id: "smile",
    name: "SMILE / Flapless Laser",
    badge: "Keyhole & Dry-Eye Friendly",
    href: "/smile-eye-surgery-mumbai",
    idealFor: "Active individuals, contact-sport players, and patients prone to screen-related dry eyes.",
    costRange: "₹90,000 – ₹1,40,000 (both eyes)",
    highlights: [
      "Completely flapless keyhole 2–3 mm micro-incision",
      "Preserves corneal nerve plexus & biomechanical strength",
      "Lower post-operative dry eye incidence",
    ],
    metrics: [
      { label: "Flap Created?", value: "No (flapless lenticule extraction)" },
      { label: "Power Range", value: "Up to -10D myopia, -5D cylinder" },
      { label: "Thin Cornea Fit", value: "Moderate (stronger residual cornea)" },
      { label: "Return to Work", value: "1–3 days" },
    ],
  },
  {
    id: "icl",
    name: "EVO ICL Lens Implant",
    badge: "High Power & Thin Corneas",
    href: "/icl-surgery-mumbai",
    idealFor: "Patients with high prescription (-8D to -20D) or thin corneas who are not candidates for laser.",
    costRange: "₹1,60,000 – ₹2,80,000 (both eyes)",
    highlights: [
      "Zero corneal tissue removed — additive & reversible",
      "Built-in UV protection with crisp HD optics",
      "Does not induce corneal dry eye",
    ],
    metrics: [
      { label: "Flap Created?", value: "No (internal biocompatible lens)" },
      { label: "Power Range", value: "-3D to -20D myopia + Toric astigmatism" },
      { label: "Thin Cornea Fit", value: "Ideal (gold standard)" },
      { label: "Return to Work", value: "2–3 days" },
    ],
  },
];

type Props = {
  mode: "iol" | "refractive";
  initialId?: string;
};

export default function VisionComparisonTool({ mode, initialId }: Props) {
  const options = mode === "iol" ? IOL_OPTIONS : REFRACTIVE_OPTIONS;
  const defaultSelected = options.some((o) => o.id === initialId)
    ? (initialId as string)
    : options[1].id;
  const [selectedId, setSelectedId] = useState<string>(defaultSelected);

  const selected = options.find((o) => o.id === selectedId) ?? options[0];

  return (
    <section
      aria-label={mode === "iol" ? "Interactive Cataract IOL Comparison Tool" : "Interactive Vision Correction Comparison Tool"}
      className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-navy-900 via-navy-900 to-navy-800 text-white p-6 sm:p-8 lg:p-10 shadow-soft-lg ring-1 ring-white/10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-clinical-300">
            <Sparkles className="w-3.5 h-3.5" aria-hidden />
            Interactive Comparison
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
            {mode === "iol"
              ? "Compare Cataract IOL Lenses in Mumbai"
              : "Compare LASIK, Contoura, SMILE & ICL"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-white/75 max-w-2xl">
            {mode === "iol"
              ? "Tap each intraocular lens below to compare visual range, night-driving comfort, and typical Mumbai package costs."
              : "Tap each vision correction option to compare corneal safety, power range, recovery time, and typical Mumbai pricing."}
          </p>
        </div>
      </div>

      {/* Selector pills */}
      <div className="mt-6 flex flex-wrap gap-2.5" role="tablist">
        {options.map((opt) => {
          const active = opt.id === selected.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(opt.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                active
                  ? "bg-clinical-500 text-white border-clinical-400 shadow-lg shadow-clinical-500/25"
                  : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {opt.name}
            </button>
          );
        })}
      </div>

      {/* Selected detail card */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl bg-white/[0.06] border border-white/10 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              {selected.name}
            </h3>
            <span className="px-3 py-1 rounded-full bg-clinical-500/20 border border-clinical-400/30 text-clinical-200 text-xs font-semibold">
              {selected.badge}
            </span>
          </div>

          <p className="mt-3 text-white/85 text-sm sm:text-base leading-relaxed">
            <strong className="text-white">Best suited for:</strong> {selected.idealFor}
          </p>

          <ul className="mt-5 space-y-2.5">
            {selected.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-white/85">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-clinical-500/25 text-clinical-300 flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5" aria-hidden />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-white/60">Typical Mumbai Range</p>
              <p className="font-display text-lg font-bold text-clinical-200 mt-0.5">
                {selected.costRange}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={selected.href}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                Read full guide
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
              <Link
                href="/consult"
                className="inline-flex items-center gap-1.5 rounded-xl bg-clinical-500 px-4 py-2 text-sm font-semibold text-white hover:bg-clinical-400 transition-colors"
              >
                Book eligibility check
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
          {selected.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3.5 flex items-center justify-between gap-4"
            >
              <span className="text-xs sm:text-sm text-white/65">{metric.label}</span>
              <span className="text-xs sm:text-sm font-semibold text-white text-right">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-5 text-xs text-white/55">
        *Indicative Mumbai ranges. Final suitability and exact package quote depend on corneal topography, biometry, and retinal evaluation by Dr. Nikhil Nasta.
      </p>
    </section>
  );
}
