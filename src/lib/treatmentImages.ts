import { readdirSync } from "fs";
import { join } from "path";

const TREATMENT_IMAGES_BASE = join(process.cwd(), "public", "Treatment Images");

/** Map treatment page slug to folder name under public/Treatment Images */
const SLUG_TO_FOLDER: Record<string, string> = {
  "lasik-surgery-mumbai": "Lasik",
  "contoura-vision-mumbai": "Lasik",
  "smile-eye-surgery-mumbai": "Lasik",
  "cataract-surgery-mumbai": "Cataract",
  "robotic-cataract-surgery-mumbai": "Cataract",
  "trifocal-iol-surgery-mumbai": "Trifocal IOL (Intraocular Lens) Implants",
  "multifocal-iol-surgery-mumbai": "Multifocal IOL (Intraocular Lens)",
  "edof-iol-surgery-mumbai": "EDOF (Extended Depth of Focus) IOL Implants",
  "icl-surgery-mumbai": "Implantable Contact Lens",
  "keratoconus-treatment-mumbai": "Advanced Corneal Transplant Surgery",
  "corneal-transplant-surgery-mumbai": "Advanced Corneal Transplant Surgery",
  "retinal-surgery-mumbai": "Retinal Surgery",
  "retinal-injections-mumbai": "Retinal Injections for ARMD",
  "glaucoma-treatment-mumbai": "Glaucoma Treatment",
  "dry-eye-treatment-mumbai": "Dry eye",
  "pediatric-eye-care-mumbai": "Pediatric",
  "squint-correction-surgery-mumbai": "Advanced Squint Correction Surgery",
  "oculoplastic-surgery-botox-mumbai": "Advanced Oculoplastic Surgery and Botox Treatment",
  "blepharoplasty-mumbai": "Advanced Oculoplastic Surgery and Botox Treatment",
  "skin-type-ocular-aesthetics-mumbai": "Advanced Oculoplastic Surgery and Botox Treatment",
};

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);

/**
 * Default first image filename when folder can't be read (e.g. public not deployed).
 * Production uses ImageKit; this path is requested from CDN so no filesystem needed.
 */
const DEFAULT_FIRST_IMAGE = "1.webp";

/** Direct CDN hero/thumbnail images uploaded under /blog/ on ImageKit for newly launched pages */
const PRIMARY_BLOG_CDN_IMAGE: Record<string, string> = {
  "contoura-vision-mumbai": "/blog/contoura-vision-mumbai.webp",
  "smile-eye-surgery-mumbai": "/blog/smile-eye-surgery-mumbai.webp",
  "robotic-cataract-surgery-mumbai": "/blog/robotic-cataract-surgery-mumbai.webp",
  "keratoconus-treatment-mumbai": "/blog/keratoconus-treatment-mumbai.webp",
  "blepharoplasty-mumbai": "/blog/blepharoplasty-mumbai.webp",
};

/** Slugs that are not treatments but need a single image (e.g. international-patients page card) */
const NON_TREATMENT_IMAGE_PATHS: Record<string, string[]> = {
  "international-patients": ["/hero.webp"],
  "eye-clinic-khar-west": ["/blog/clinic-khar-west.webp"],
  "eye-clinic-dadar": ["/blog/clinic-dadar-east.webp"],
};

/**
 * Returns paths for images in this treatment's folder.
 * Reads filesystem when public/ exists (local/build with assets). When public/ is
 * missing (e.g. production deploy with public gitignored), returns a default path
 * so ImageKit URLs are still built correctly instead of falling back to hero.
 */
export function getTreatmentImagePaths(slug: string): string[] {
  const nonTreatment = NON_TREATMENT_IMAGE_PATHS[slug];
  if (nonTreatment) return nonTreatment;

  const primaryCustom = PRIMARY_BLOG_CDN_IMAGE[slug];
  const folderName = SLUG_TO_FOLDER[slug];
  if (!folderName) return primaryCustom ? [primaryCustom] : [];

  const dir = join(TREATMENT_IMAGES_BASE, folderName);
  try {
    const files = readdirSync(dir);
    const images = files
      .filter((f) => IMAGE_EXT.has(f.slice(f.lastIndexOf(".")).toLowerCase()))
      .sort()
      .map((f) => `/Treatment Images/${folderName}/${f}`);
    if (images.length > 0) {
      return primaryCustom ? [primaryCustom, ...images] : images;
    }
  } catch {
    /* public/ not present (e.g. production); use default path for ImageKit */
  }

  const fallback = `/Treatment Images/${folderName}/${DEFAULT_FIRST_IMAGE}`;
  return primaryCustom ? [primaryCustom, fallback] : [fallback];
}
