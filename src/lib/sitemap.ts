// Exact URLs from old-sitemap.md - do not change existing slugs for SEO
export const SITE_URL = "https://www.eyesurgeonmumbai.com";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/treatments", label: "Treatments" },
  { href: "/international-patients", label: "International Patients" },
  { href: "/eye-quiz", label: "Eye Test" },
  { href: "/isight-eye-care-doctors", label: "Our Doctor" },
  { href: "/blog", label: "Blog" },
  { href: "/consult", label: "Consult" },
  { href: "/awards-eye-surgeon-mumbai", label: "Awards" },
] as const;

export const CLINIC_LOCATION_LINKS = [
  { href: "/eye-clinic-khar-west", label: "Khar West & Bandra Clinic" },
  { href: "/eye-clinic-dadar", label: "Dadar East Clinic" },
] as const;

export const CLINIC_LOCATION_SLUGS = CLINIC_LOCATION_LINKS.map((l) => l.href.slice(1));

// Treatment/procedure pages – exact legacy URLs preserved + new high-money procedure hubs
export const TREATMENT_LINKS = [
  { href: "/lasik-surgery-mumbai", label: "LASIK Surgery Mumbai" },
  { href: "/contoura-vision-mumbai", label: "Contoura Vision Mumbai" },
  { href: "/smile-eye-surgery-mumbai", label: "SMILE Eye Surgery Mumbai" },
  { href: "/icl-surgery-mumbai", label: "ICL Surgery Mumbai" },
  { href: "/cataract-surgery-mumbai", label: "Cataract Surgery Mumbai" },
  { href: "/robotic-cataract-surgery-mumbai", label: "Robotic Cataract Surgery Mumbai" },
  { href: "/trifocal-iol-surgery-mumbai", label: "Trifocal IOL Surgery Mumbai" },
  { href: "/multifocal-iol-surgery-mumbai", label: "Multifocal IOL Surgery Mumbai" },
  { href: "/edof-iol-surgery-mumbai", label: "EDOF IOL Surgery Mumbai" },
  { href: "/dry-eye-treatment-mumbai", label: "Dry Eye Treatment Mumbai" },
  { href: "/glaucoma-treatment-mumbai", label: "Glaucoma Treatment Mumbai" },
  { href: "/retinal-surgery-mumbai", label: "Retinal Surgery Mumbai" },
  { href: "/retinal-injections-mumbai", label: "Retinal Injections Mumbai" },
  { href: "/keratoconus-treatment-mumbai", label: "Keratoconus Treatment Mumbai" },
  { href: "/corneal-transplant-surgery-mumbai", label: "Corneal Transplant Surgery Mumbai" },
  { href: "/pediatric-eye-care-mumbai", label: "Pediatric Eye Care Mumbai" },
  { href: "/squint-correction-surgery-mumbai", label: "Squint Correction Surgery Mumbai" },
  { href: "/oculoplastic-surgery-botox-mumbai", label: "Oculoplastic Surgery & Botox Mumbai" },
  { href: "/blepharoplasty-mumbai", label: "Blepharoplasty Eyelid Surgery Mumbai" },
  { href: "/skin-type-ocular-aesthetics-mumbai", label: "Skin Type Ocular Aesthetics Mumbai" },
] as const;

/** Slugs that use the treatment page layout (breadcrumb, author, related links) */
export const TREATMENT_SLUGS = TREATMENT_LINKS.map((l) => l.href.slice(1));

export const ALL_PAGE_SLUGS = [
  "",
  "treatments",
  "isight-eye-care-doctors",
  "blog",
  "consult",
  "awards-eye-surgeon-mumbai",
  "eye-clinic-khar-west",
  "eye-clinic-dadar",
  "lasik-surgery-mumbai",
  "contoura-vision-mumbai",
  "smile-eye-surgery-mumbai",
  "icl-surgery-mumbai",
  "cataract-surgery-mumbai",
  "robotic-cataract-surgery-mumbai",
  "trifocal-iol-surgery-mumbai",
  "multifocal-iol-surgery-mumbai",
  "edof-iol-surgery-mumbai",
  "dry-eye-treatment-mumbai",
  "glaucoma-treatment-mumbai",
  "retinal-surgery-mumbai",
  "retinal-injections-mumbai",
  "keratoconus-treatment-mumbai",
  "corneal-transplant-surgery-mumbai",
  "pediatric-eye-care-mumbai",
  "squint-correction-surgery-mumbai",
  "oculoplastic-surgery-botox-mumbai",
  "blepharoplasty-mumbai",
  "skin-type-ocular-aesthetics-mumbai",
] as const;
