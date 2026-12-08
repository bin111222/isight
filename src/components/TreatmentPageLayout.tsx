import Link from "next/link";
import Image from "next/image";
import type { PageContent } from "@/lib/content";
import { getImageUrl } from "@/lib/imageUrl";
import { TREATMENT_LINKS, SITE_URL } from "@/lib/sitemap";
import { getPublishedPosts, getPostTopic } from "@/lib/posts";
import { LinkifiedText } from "@/lib/linkify";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import BookAppointmentCTA from "@/components/BookAppointmentCTA";
import TreatmentCardImage from "@/components/TreatmentCardImage";
import VisionComparisonTool from "@/components/VisionComparisonTool";

const TREATMENT_LINK_CLASS =
  "text-clinical-500 font-medium underline underline-offset-2 hover:text-clinical-600";

const HERO_FALLBACK = getImageUrl("/hero.webp");

const SLUG_TO_TOPICS: Record<string, string[]> = {
  "lasik-surgery-mumbai": ["lasik", "contoura"],
  "contoura-vision-mumbai": ["contoura", "lasik"],
  "smile-eye-surgery-mumbai": ["smile", "silk", "lasik"],
  "icl-surgery-mumbai": ["icl", "lasik"],
  "cataract-surgery-mumbai": ["cataract", "edof", "trifocal"],
  "robotic-cataract-surgery-mumbai": ["cataract", "trifocal", "edof"],
  "trifocal-iol-surgery-mumbai": ["trifocal", "cataract", "edof"],
  "multifocal-iol-surgery-mumbai": ["trifocal", "cataract"],
  "edof-iol-surgery-mumbai": ["edof", "cataract", "trifocal"],
  "dry-eye-treatment-mumbai": ["dry-eye"],
  "glaucoma-treatment-mumbai": ["glaucoma"],
  "retinal-surgery-mumbai": ["retina"],
  "retinal-injections-mumbai": ["retina"],
  "keratoconus-treatment-mumbai": ["corneal", "lasik"],
  "corneal-transplant-surgery-mumbai": ["corneal"],
  "pediatric-eye-care-mumbai": ["pediatric", "squint"],
  "squint-correction-surgery-mumbai": ["squint", "pediatric"],
  "oculoplastic-surgery-botox-mumbai": ["oculoplastic"],
  "blepharoplasty-mumbai": ["oculoplastic"],
  "skin-type-ocular-aesthetics-mumbai": ["oculoplastic"],
};

function getComparisonConfig(slug: string): { mode: "iol" | "refractive"; initialId?: string } | null {
  if (slug === "cataract-surgery-mumbai" || slug === "robotic-cataract-surgery-mumbai") {
    return { mode: "iol", initialId: "edof" };
  }
  if (slug === "trifocal-iol-surgery-mumbai") return { mode: "iol", initialId: "trifocal" };
  if (slug === "multifocal-iol-surgery-mumbai") return { mode: "iol", initialId: "multifocal" };
  if (slug === "edof-iol-surgery-mumbai") return { mode: "iol", initialId: "edof" };
  if (slug === "lasik-surgery-mumbai") return { mode: "refractive", initialId: "lasik" };
  if (slug === "contoura-vision-mumbai") return { mode: "refractive", initialId: "contoura" };
  if (slug === "smile-eye-surgery-mumbai") return { mode: "refractive", initialId: "smile" };
  if (slug === "icl-surgery-mumbai") return { mode: "refractive", initialId: "icl" };
  return null;
}

type Props = {
  slug: string;
  content: PageContent;
  imagePaths?: string[];
};

function getBreadcrumbLabel(slug: string): string {
  const found = TREATMENT_LINKS.find((l) => l.href === `/${slug}`);
  return found ? found.label : slug.replace(/-/g, " ");
}

/** Distribute image paths across section gaps (between sections). */
function distributeImages(imagePaths: string[], numSections: number): string[][] {
  if (imagePaths.length === 0 || numSections === 0) return [];
  const slots = numSections;
  const perSlot = Math.floor(imagePaths.length / slots);
  const extra = imagePaths.length % slots;
  const result: string[][] = [];
  let idx = 0;
  for (let i = 0; i < slots; i++) {
    const count = perSlot + (i < extra ? 1 : 0);
    result.push(imagePaths.slice(idx, idx + count));
    idx += count;
  }
  return result;
}

function SectionContent({
  section,
  index,
  isLead,
}: {
  section: PageContent["sections"][number];
  index: number;
  isLead: boolean;
}) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div className={isLead ? "space-y-5" : "space-y-4"}>
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
        <span
          className="text-xs font-semibold uppercase tracking-[0.2em] text-clinical-500 mb-1 sm:mb-0"
          aria-hidden
        >
          {num}
        </span>
        {section.heading && (
          <h2
            className={
              isLead
                ? "font-display text-2xl sm:text-3xl font-bold text-navy-900 leading-tight"
                : "treatment-section-heading font-display text-xl sm:text-2xl font-bold text-navy-900"
            }
          >
            {section.heading}
          </h2>
        )}
      </div>
      {section.body && (
        <div
          className={
            isLead
              ? "text-navy-700 leading-relaxed whitespace-pre-line text-base sm:text-lg"
              : "text-navy-700 leading-relaxed whitespace-pre-line text-[15px] sm:text-base"
          }
        >
          <LinkifiedText text={section.body} linkClassName={TREATMENT_LINK_CLASS} />
        </div>
      )}
      {section.list && (
        <ul className="mt-4 space-y-2.5">
          {section.list.map((item, j) => (
            <li
              key={j}
              className="flex gap-3 text-navy-700 text-[15px] sm:text-base leading-relaxed"
            >
              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-clinical-400 mt-2" />
              <span>
                <LinkifiedText text={item} linkClassName={TREATMENT_LINK_CLASS} />
              </span>
            </li>
          ))}
        </ul>
      )}
      {section.table && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-silver-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-navy-900 text-white">
                {section.table.headers.map((header, hIdx) => (
                  <th key={hIdx} className="px-4 py-3 font-semibold whitespace-nowrap">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-silver-200/80">
              {section.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-silver-50/70" : "bg-white"}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 text-navy-700 align-top ${cIdx === 0 ? "font-semibold text-navy-900" : ""}`}
                    >
                      <LinkifiedText text={cell} linkClassName={TREATMENT_LINK_CLASS} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/** Rich image block: native img + fallback so same-origin treatment images load without Next/Image. */
function ImageBlock({ srcs, variant, alt }: { srcs: string[]; variant: "first" | "even" | "odd"; alt?: string }) {
  if (srcs.length === 0) return null;
  const Img = (p: { src: string }) => (
    <div className="absolute inset-0">
      <TreatmentCardImage src={p.src} fallbackSrc={HERO_FALLBACK} alt={alt ?? ""} />
    </div>
  );
  if (variant === "first" && srcs.length === 1) {
    return (
      <div className="relative w-full aspect-[16/10] sm:aspect-[2/1] rounded-2xl overflow-hidden shadow-soft-lg ring-1 ring-black/5">
        <Img src={srcs[0]} />
      </div>
    );
  }
  if (variant === "first" && srcs.length >= 2) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        <div className="relative sm:col-span-3 aspect-[4/3] rounded-2xl overflow-hidden shadow-soft-lg ring-1 ring-black/5">
          <Img src={srcs[0]} />
        </div>
        <div className="relative sm:col-span-2 grid grid-cols-2 sm:grid-cols-1 gap-3">
          {srcs.slice(1, 3).map((src) => (
            <div key={src} className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft ring-1 ring-black/5">
              <Img src={src} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (srcs.length === 1) {
    return (
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-soft-lg ring-1 ring-black/5">
        <Img src={srcs[0]} />
      </div>
    );
  }
  if (srcs.length === 2) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {srcs.map((src) => (
          <div key={src} className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft ring-1 ring-black/5">
            <Img src={src} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="relative col-span-2 sm:col-span-1 aspect-[4/3] rounded-2xl overflow-hidden shadow-soft ring-1 ring-black/5">
        <Img src={srcs[0]} />
      </div>
      {srcs.slice(1, 4).map((src) => (
        <div key={src} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-soft ring-1 ring-black/5">
          <Img src={src} />
        </div>
      ))}
    </div>
  );
}

export default function TreatmentPageLayout({ slug, content, imagePaths = [] }: Props) {
  const breadcrumbLabel = getBreadcrumbLabel(slug);
  const relatedTreatments = TREATMENT_LINKS.filter((l) => l.href !== `/${slug}`).slice(0, 8);
  const imagesBySlot = distributeImages(imagePaths, content.sections.length);
  const comparisonConfig = getComparisonConfig(slug);

  const siloTopics = SLUG_TO_TOPICS[slug] ?? [];
  const relatedBlogs =
    siloTopics.length > 0
      ? getPublishedPosts()
          .filter((post) => {
            const topic = getPostTopic(post.slug);
            return topic !== null && siloTopics.includes(topic);
          })
          .slice(0, 6)
      : [];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Treatments", item: `${SITE_URL}/treatments` },
      { "@type": "ListItem", position: 3, name: breadcrumbLabel, item: `${SITE_URL}/${slug}` },
    ],
  };

  const procedureJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${SITE_URL}/${slug}#procedure`,
    name: breadcrumbLabel,
    description: content.description ?? content.subtitle ?? content.title,
    url: `${SITE_URL}/${slug}`,
    medicalSpecialty: "Ophthalmology",
    procedureType: "SurgicalProcedure",
    howPerformed: content.sections[0]?.body?.slice(0, 300),
    performer: {
      "@id": `${SITE_URL}/isight-eye-care-doctors#physician`,
    },
    availableService: {
      "@type": "MedicalTherapy",
      name: breadcrumbLabel,
      provider: [
        { "@id": `${SITE_URL}/eye-clinic-khar-west#clinic` },
        { "@id": `${SITE_URL}/eye-clinic-dadar#clinic` },
      ],
    },
  };

  const faqJsonLd =
    content.faqs && content.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }
      : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
    <article className="min-h-screen bg-white">
      {/* Hero */}
      <header className="relative overflow-hidden bg-navy-900 pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24">
        <div className="absolute inset-0 bg-treatment-hero bg-treatment-hero-glow" aria-hidden />
        <div className="absolute inset-0 bg-navy-900/85" aria-hidden />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
          <nav
            className="flex items-center gap-2 text-sm text-white/85 mb-8"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden className="opacity-60">/</span>
            <Link href="/treatments" className="hover:text-white transition-colors">
              Treatments
            </Link>
            <span aria-hidden className="opacity-60">/</span>
            <span className="text-white font-medium" aria-current="page">
              {breadcrumbLabel}
            </span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[2.75rem] font-bold text-white tracking-tight leading-[1.15] max-w-4xl drop-shadow-[0_2px_20px_rgba(0,0,0,0.4)]">
            {content.title}
          </h1>
          {content.subtitle && (
            <p className="mt-5 text-lg sm:text-xl text-white/90 leading-relaxed max-w-2xl drop-shadow-[0_1px_8px_rgba(0,0,0,0.3)]">
              {content.subtitle}
            </p>
          )}
        </div>
      </header>

      {/* Editorial content: alternating rows with varied backgrounds */}
      <div className="relative z-10 -mt-6 sm:-mt-10 lg:-mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {content.sections.map((section, i) => {
            const images = imagesBySlot[i] ?? [];
            const isTextLeft = i % 2 === 0;
            const isLead = i === 0;
            const bg =
              i % 3 === 0
                ? "bg-white"
                : i % 3 === 1
                  ? "bg-silver-100/70"
                  : "bg-white";
            const padding = isLead ? "py-10 sm:py-14 lg:py-16" : "py-8 sm:py-12 lg:py-14";

            return (
              <div
                key={i}
                className={`${bg} rounded-2xl sm:rounded-3xl ${padding} px-6 sm:px-8 lg:px-12 mb-6 sm:mb-8 shadow-soft border border-silver-200/40 overflow-hidden`}
              >
                <div
                  className={
                    images.length > 0
                      ? "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                      : "block"
                  }
                >
                  {/* Text column */}
                  <div
                    className={
                      images.length > 0
                        ? isTextLeft
                          ? "lg:col-span-6 lg:order-1"
                          : "lg:col-span-6 lg:order-2"
                        : ""
                    }
                  >
                    <SectionContent section={section} index={i} isLead={isLead} />
                  </div>
                  {/* Images column */}
                  {images.length > 0 && (
                    <div
                      className={
                        isTextLeft
                          ? "lg:col-span-6 lg:order-2"
                          : "lg:col-span-6 lg:order-1"
                      }
                    >
                      <ImageBlock
                        srcs={images}
                        variant={isLead ? "first" : i % 2 === 0 ? "even" : "odd"}
                        alt={
                          section.heading
                            ? `${section.heading} – ${breadcrumbLabel} at iSight Eye Care Mumbai`
                            : `${breadcrumbLabel} – Dr. Nikhil Nasta, Mumbai`
                        }
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Comparison Tool (Cataract IOL / Refractive) */}
        {comparisonConfig && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 sm:mt-14">
            <VisionComparisonTool
              mode={comparisonConfig.mode}
              initialId={comparisonConfig.initialId}
            />
          </div>
        )}

        {/* Doctor / Medical review – premium strip */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 sm:mt-14">
          <section className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-navy-900 to-navy-800 p-8 sm:p-10 lg:p-12 text-white shadow-soft-lg ring-1 ring-white/10">
            <div className="absolute inset-0 bg-treatment-hero-glow opacity-30" aria-hidden />
            <div className="relative flex flex-col sm:flex-row gap-8 items-start">
              <div className="relative flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-white/20 shadow-lg">
                <Image src={getImageUrl("/hero.webp")} alt="Dr. Nikhil Nasta – Ophthalmologist Mumbai" fill className="object-cover" sizes="112px" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clinical-300">
                  Medical review
                </p>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  Dr. Nikhil Nasta (MBBS Gold Medalist, MS, DNB, ICO UK)
                </h3>
                <p className="mt-3 text-white/85 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Award-winning ophthalmologist with over 20 years of experience in cataract surgery,
                  Contoura LASIK, ICL, retinal care, glaucoma, dry eye, and ocular aesthetics.
                  NABH-accredited centres in{" "}
                  <Link href="/eye-clinic-khar-west" className="underline underline-offset-2 text-clinical-200 hover:text-white">
                    Khar West
                  </Link>{" "}
                  &amp;{" "}
                  <Link href="/eye-clinic-dadar" className="underline underline-offset-2 text-clinical-200 hover:text-white">
                    Dadar East
                  </Link>
                  , Mumbai.
                </p>
                <Link
                  href="/isight-eye-care-doctors"
                  className="inline-flex items-center gap-2 mt-5 text-clinical-200 font-semibold hover:text-white transition-colors"
                >
                  About Dr. Nikhil Nasta
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* Related Silo Guides & Cost Breakdowns */}
        {relatedBlogs.length > 0 && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
            <div className="border-t border-silver-200 pt-10 sm:pt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clinical-500 mb-2">
                In-depth patient guides
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 mb-6">
                Related Guides &amp; Cost Breakdowns
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedBlogs.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/post/${post.slug}`}
                    className="group flex flex-col justify-between rounded-2xl bg-silver-100/70 hover:bg-white border border-silver-200/70 hover:border-clinical-400/40 p-5 transition-all duration-200 hover:shadow-soft"
                  >
                    <div>
                      <h3 className="font-display text-base font-bold text-navy-900 group-hover:text-clinical-600 transition-colors leading-snug">
                        {post.title}
                      </h3>
                      {post.description && (
                        <p className="mt-2 text-sm text-navy-600 line-clamp-2 leading-relaxed">
                          {post.description}
                        </p>
                      )}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-clinical-500">
                      Read guide <span aria-hidden>→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FAQs – accordion UI */}
        {content.faqs && content.faqs.length > 0 && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clinical-500 mb-2">
              FAQ
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 mb-8">
              Frequently Asked Questions
            </h2>
            <FAQAccordion faqs={content.faqs} defaultValue="0" />
          </div>
        )}

        {/* Related treatments */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20 pb-6">
          <div className="border-t border-silver-200 pt-10 sm:pt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clinical-500 mb-2">
              Also explore
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 mb-8">
              Related Treatments
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {relatedTreatments.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center justify-between rounded-xl bg-silver-100/80 hover:bg-white border border-transparent hover:border-clinical-400/30 px-4 py-3.5 text-navy-700 hover:text-clinical-600 transition-all duration-200 hover:shadow-soft"
                  >
                    <span className="font-medium text-sm sm:text-base">{label.replace(/\s+Mumbai$/, "")}</span>
                    <span className="text-clinical-400 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 mt-6 text-clinical-500 font-semibold hover:text-clinical-400 transition-colors"
            >
              View all treatments
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        {/* CTA – full-bleed */}
        <div className="mt-4">
          <BookAppointmentCTA variant="fullBleed" priority />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <p className="text-sm text-navy-500 leading-relaxed">
            Disclaimer: This information is for educational purposes only. Individual cases vary;
            consult a specialist for personalized advice.
          </p>
        </div>
      </div>
    </article>
    </>
  );
}
