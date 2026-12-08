import { getTreatmentImagePaths } from "@/lib/treatmentImages";
import { getImageUrl } from "@/lib/imageUrl";
import { TREATMENT_SLUGS } from "@/lib/sitemap";
import {
  PHYSICIAN_JSON_LD,
  ORGANIZATION_CLINICS_JSON_LD,
  KHAR_CLINIC_JSON_LD,
  DADAR_CLINIC_JSON_LD,
} from "@/lib/physicianJsonLd";
import { HOMEPAGE_FAQS, getHomepageFaqPageJsonLd } from "@/lib/homepageFaqs";
import HomePageClient, { type HomePageImages } from "@/components/HomePageClient";

function getFirstImage(slug: string): string {
  const paths = getTreatmentImagePaths(slug);
  return getImageUrl(paths[0] ?? "/hero.webp");
}

/** Non-treatment pages that need an image. Use same-origin path so it always loads (avoids CDN 404). */
const EXTRA_SERVICE_IMAGES: Record<string, string> = {
  "international-patients": "/hero.webp",
};

export default function HomePage() {
  const serviceImages: Record<string, string> = {};
  for (const slug of TREATMENT_SLUGS) {
    serviceImages[slug] = getFirstImage(slug);
  }
  for (const [slug, url] of Object.entries(EXTRA_SERVICE_IMAGES)) {
    serviceImages[slug] = url;
  }

  const images: HomePageImages = {
    serviceImages,
    spotlightCataractImage: getFirstImage("cataract-surgery-mumbai"),
    spotlightLasikImage: getFirstImage("lasik-surgery-mumbai"),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_CLINICS_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(KHAR_CLINIC_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(DADAR_CLINIC_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PHYSICIAN_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getHomepageFaqPageJsonLd()) }}
      />
      <HomePageClient images={images} faqs={[...HOMEPAGE_FAQS]} />
    </>
  );
}
