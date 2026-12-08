import { SITE_URL } from "@/lib/sitemap";

/**
 * Canonical NAP & Clinic entities for Khar West and Dadar East centres.
 * Single source of truth for homepage, consult page, treatment pages, and local clinic pages.
 */
export const KHAR_CLINIC_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": `${SITE_URL}/eye-clinic-khar-west#clinic`,
  name: "iSight Eye Care & Surgery – Khar West",
  alternateName: "iSight Eye Care Khar West",
  description:
    "NABH-accredited eye hospital and surgical centre in Khar West, Mumbai led by Dr. Nikhil Nasta. Specializing in LASIK, Contoura Vision, cataract surgery, ICL, retina, glaucoma, dry eye, pediatric eye care, and oculoplasty.",
  url: `${SITE_URL}/eye-clinic-khar-west`,
  telephone: "+918692986033",
  priceRange: "₹₹",
  image: `${SITE_URL}/og-image.webp`,
  logo: `${SITE_URL}/logo.webp`,
  medicalSpecialty: "Ophthalmology",
  hasMap: "https://www.google.com/maps/search/?api=1&query=iSight+Eye+Care+Surgery+Sapphire+Khar+West+Mumbai",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sapphire, 402, 4th Floor, Swami Vivekanand Rd, Above Kotak Mahindra Bank, Khar West",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400052",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.0695,
    longitude: 72.8364,
  },
  areaServed: [
    "Khar West",
    "Bandra West",
    "Bandra East",
    "Santacruz West",
    "Pali Hill",
    "Juhu",
    "Mumbai",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/nikhilnasta/",
    "https://www.instagram.com/isighteyecare",
    "https://www.facebook.com/isighteyecare",
    "https://www.youtube.com/@isighteyecaresurgery3296",
    "https://www.linkedin.com/in/nikhil-nasta-72724644/",
  ],
} as const;

export const DADAR_CLINIC_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": `${SITE_URL}/eye-clinic-dadar#clinic`,
  name: "iSight Eye Care & Surgery – Dadar East",
  alternateName: "iSight Eye Care Dadar",
  description:
    "NABH-accredited eye care and microsurgery centre in Dadar East, Mumbai led by Dr. Nikhil Nasta. Comprehensive cataract, LASIK, Contoura Vision, glaucoma, retina, dry eye, and pediatric ophthalmology.",
  url: `${SITE_URL}/eye-clinic-dadar`,
  telephone: "+918692986033",
  priceRange: "₹₹",
  image: `${SITE_URL}/og-image.webp`,
  logo: `${SITE_URL}/logo.webp`,
  medicalSpecialty: "Ophthalmology",
  hasMap: "https://www.google.com/maps/search/?api=1&query=iSight+Eye+Care+Surgery+Earth+Galaxy+Dadar+East+Mumbai",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Earth Galaxy, 102, 1st Floor, Dr. Babasaheb Ambedkar Rd, Opposite Dadar Parsi Gymkhana, Dadar East",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400014",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.0178,
    longitude: 72.8478,
  },
  areaServed: [
    "Dadar East",
    "Dadar West",
    "Matunga",
    "Parel",
    "Lower Parel",
    "Prabhadevi",
    "Worli",
    "Sion",
    "Wadala",
    "Mumbai",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/nikhilnasta/",
    "https://www.instagram.com/isighteyecare",
    "https://www.facebook.com/isighteyecare",
    "https://www.youtube.com/@isighteyecaresurgery3296",
    "https://www.linkedin.com/in/nikhil-nasta-72724644/",
  ],
} as const;

export const ORGANIZATION_CLINICS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "@id": `${SITE_URL}/#organization`,
  name: "iSight Eye Care & Surgery",
  alternateName: "iSight Eye Care",
  description:
    "NABH-accredited eye care and surgery centres in Khar West and Dadar East, Mumbai, founded by Dr. Nikhil Nasta. Advanced cataract surgery, Contoura LASIK, ICL, robotic cataract, retinal surgery, glaucoma, dry eye, keratoconus, pediatric eye care, and oculoplastic surgery.",
  url: SITE_URL,
  telephone: "+918692986033",
  logo: `${SITE_URL}/logo.webp`,
  image: `${SITE_URL}/og-image.webp`,
  medicalSpecialty: "Ophthalmology",
  department: [
    { "@id": `${SITE_URL}/eye-clinic-khar-west#clinic` },
    { "@id": `${SITE_URL}/eye-clinic-dadar#clinic` },
  ],
  sameAs: [
    "https://www.instagram.com/nikhilnasta/",
    "https://www.instagram.com/isighteyecare",
    "https://www.facebook.com/isighteyecare",
    "https://www.youtube.com/@isighteyecaresurgery3296",
    "https://www.linkedin.com/in/nikhil-nasta-72724644/",
  ],
} as const;

/**
 * Shared Physician + Person structured data for homepage, /isight-eye-care-doctors,
 * treatment pages, and blog posts.
 */
export const PHYSICIAN_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["Physician", "Person"],
  "@id": `${SITE_URL}/isight-eye-care-doctors#physician`,
  honorificPrefix: "Dr",
  name: "Dr Nikhil Nasta",
  alternateName: ["Dr. Nikhil Nasta", "Dr. Nikhil V. Nasta", "Nikhil Nasta"],
  givenName: "Nikhil",
  familyName: "Nasta",
  jobTitle: "Founder, Consultant Ophthalmologist & Eye Surgeon",
  description:
    "Award-winning ophthalmologist in Mumbai with over 20 years of clinical and surgical experience. MBBS Gold Medalist, MS Ophthalmology, DNB, ICO (Cambridge, UK), Aravind Eye Hospital fellowships in Glaucoma and Diabetic Retinopathy, and former Secretary of the Bombay Ophthalmologists' Association (BOA).",
  url: `${SITE_URL}/isight-eye-care-doctors`,
  image: `${SITE_URL}/hero.webp`,
  telephone: "+918692986033",
  medicalSpecialty: "Ophthalmology",
  sameAs: [
    "https://www.linkedin.com/in/nikhil-nasta-72724644/",
    "https://www.youtube.com/@isighteyecaresurgery3296",
    "https://www.instagram.com/nikhilnasta/",
    "https://www.instagram.com/isighteyecare",
    "https://www.facebook.com/isighteyecare",
  ],
  worksFor: [
    { "@id": `${SITE_URL}/eye-clinic-khar-west#clinic` },
    { "@id": `${SITE_URL}/eye-clinic-dadar#clinic` },
  ],
  memberOf: [
    {
      "@type": "MedicalOrganization",
      name: "Bombay Ophthalmologists' Association (BOA)",
      description: "Former Secretary (2016–2017)",
    },
    {
      "@type": "MedicalOrganization",
      name: "All India Ophthalmological Society (AIOS)",
    },
    {
      "@type": "MedicalOrganization",
      name: "Indian Medical Association (IMA)",
    },
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "MBBS (Gold Medalist)",
      educationalLevel: "undergraduate",
      recognizedBy: { "@type": "Organization", name: "Padmashree Dr. D.Y. Patil Medical College, Navi Mumbai" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "MS Ophthalmology",
      recognizedBy: { "@type": "Organization", name: "J.N. Medical College, Belgaum" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "DNB Ophthalmology",
      recognizedBy: { "@type": "Organization", name: "National Board of Examinations, India" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: "International Council of Ophthalmology (ICO)",
      recognizedBy: { "@type": "Organization", name: "International Council of Ophthalmology, Cambridge, UK" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "fellowship",
      name: "Glaucoma Fellowship",
      recognizedBy: { "@type": "Organization", name: "Aravind Eye Hospital, Madurai" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "fellowship",
      name: "Lasers in Diabetic Retinopathy Fellowship",
      recognizedBy: { "@type": "Organization", name: "Aravind Eye Hospital, Madurai" },
    },
  ],
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Padmashree Dr. D.Y. Patil Medical College" },
    { "@type": "EducationalOrganization", name: "J.N. Medical College, Belgaum" },
    { "@type": "EducationalOrganization", name: "Aravind Eye Hospital, Madurai" },
  ],
  knowsAbout: [
    "Cataract surgery",
    "Robotic FLACS cataract surgery",
    "Trifocal, Multifocal, and EDOF IOL implants",
    "LASIK eye surgery",
    "Contoura Vision",
    "SMILE and SILK laser vision correction",
    "ICL (Implantable Collamer Lens) surgery",
    "Keratoconus and C3R cross-linking",
    "Retinal surgery and intravitreal injections",
    "Glaucoma treatment and laser surgery",
    "Dry eye and IPL therapy",
    "Pediatric ophthalmology and squint surgery",
    "Oculoplastic surgery and blepharoplasty",
  ],
  award: [
    "Ophthall Hall of Vision Recognition Award",
    "Pfizer Gold Medallion and Plaque",
    "Special Certificate for Standing 4th in Mumbai University",
    "Dr. Govind Vishnu Juvekar Prize",
    "Smt. Chandanmohan Gold Medal",
  ],
} as const;
