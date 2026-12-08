# Thumbnail & Hero Image Prompts — New SEO Pages (iSight Eye Care)

> **Current Fallback Status:** All 5 new treatment pages currently reuse your existing CDN/local treatment folders in `src/lib/treatmentImages.ts` so there are **zero broken images** right now:
> - `/contoura-vision-mumbai` → reuses `Lasik` folder
> - `/smile-eye-surgery-mumbai` → reuses `Lasik` folder
> - `/robotic-cataract-surgery-mumbai` → reuses `Cataract` folder
> - `/keratoconus-treatment-mumbai` → reuses `Advanced Corneal Transplant Surgery` folder
> - `/blepharoplasty-mumbai` → reuses `Advanced Oculoplastic Surgery and Botox Treatment` folder
>
> Whenever you generate custom thumbnails using the prompts below, save them as `1.webp` (1200×960 / 5:4 ratio for treatment cards, or 1600×1000 / 16:10 for hero banners) in a matching folder under `public/Treatment Images/` and upload to ImageKit, then point `SLUG_TO_FOLDER` in `src/lib/treatmentImages.ts` to the new folder.

---

## Global Visual Style Guide (Apply to All Prompts)
- **Palette:** Deep clinical navy (`#0a0f1a`), soft medical blue (`#38bdf8`), cool silver-white highlights, clean editorial lighting.
- **Mood:** Calm, ultra-modern, trustworthy, high-precision ophthalmology — **no** graphic blood/surgery, **no** neon sci-fi clichés, **no** text or watermarks in the image.
- **Aspect Ratio:** `5:4` (card thumbnails) or `16:10` (hero section).

---

## 1. Contoura Vision Mumbai (`/contoura-vision-mumbai`)
**Suggested Folder:** `public/Treatment Images/Contoura Vision/1.webp`
> **Prompt:** Ultra-clean editorial medical macro photography of a modern corneal topography mapping display beside a sleek ophthalmology laser suite, subtle glowing blue-and-silver elevation contour lines projected softly in glass reflections, deep navy and cool clinical white palette, shallow depth of field, calm luxury Mumbai eye hospital aesthetic, photorealistic, 8k, no text, no watermark.

---

## 2. SMILE Eye Surgery Mumbai (`/smile-eye-surgery-mumbai`)
**Suggested Folder:** `public/Treatment Images/SMILE Eye Surgery/1.webp`
> **Prompt:** Cinematic, calm editorial photograph of a modern femtosecond laser vision correction suite with soft clinical blue ambient lighting and glass architectural accents, subtle macro close-up reflection of a clear healthy human iris with crisp light catchlight, deep navy and silver colour grading, minimalist high-trust luxury ophthalmology clinic aesthetic, photorealistic, no text, no blood, no watermark.

---

## 3. Robotic Cataract Surgery (FLACS) Mumbai (`/robotic-cataract-surgery-mumbai`)
**Suggested Folder:** `public/Treatment Images/Robotic Cataract Surgery/1.webp`
> **Prompt:** High-precision editorial photograph of a state-of-the-art femtosecond laser-assisted cataract surgical microscope and optical coherence tomography console in a spotless NABH-accredited modular operating theatre, cool clinical blue and deep navy tones, soft architectural lighting, ultra-clean glass and brushed silver surfaces, reassuring modern medical luxury aesthetic, photorealistic, no text, no watermark.

---

## 4. Keratoconus Treatment (C3R) Mumbai (`/keratoconus-treatment-mumbai`)
**Suggested Folder:** `public/Treatment Images/Keratoconus Treatment/1.webp`
> **Prompt:** Artistic medical macro visualization of a crystal-clear human cornea illuminated by a soft, delicate clinical blue-violet slit-lamp beam against a deep navy studio backdrop, illustrating corneal curvature precision and optical clarity, calm and reassuring ophthalmology editorial style, ultra-sharp glass-like refraction, photorealistic, no text, no watermark.

---

## 5. Blepharoplasty (Eyelid Surgery) Mumbai (`/blepharoplasty-mumbai`)
**Suggested Folder:** `public/Treatment Images/Blepharoplasty/1.webp`
> **Prompt:** Refined editorial close-up beauty-medical portrait of a poised Indian woman in her late 40s with bright, rested, naturally refreshed eyes and smooth natural eyelid contours, soft diffused daylight in a minimalist luxury clinic setting with subtle cool silver and navy background tones, natural skin texture, high-trust oculoplastic aesthetic, photorealistic, no text, no watermark.

---

## 6. Khar West & Bandra Clinic (`/eye-clinic-khar-west`) — Optional OG / Banner
**Suggested File:** `public/clinic-khar-west.webp` (16:9)
> **Prompt:** Architectural interior photograph of a boutique luxury ophthalmology clinic reception in Bandra/Khar, Mumbai, featuring warm minimalist oak accents paired with deep navy glass panels, soft clinical lighting, modern diagnostic consultation suite visible through frosted glass, calm high-trust medical hospitality aesthetic, photorealistic, no text, no watermark.

---

## 7. Dadar East Clinic (`/eye-clinic-dadar`) — Optional OG / Banner
**Suggested File:** `public/clinic-dadar-east.webp` (16:9)
> **Prompt:** Architectural interior photograph of a spotless, serene NABH-accredited eye care consultation and diagnostic room in Mumbai, sleek optical coherence tomography (OCT) and slit-lamp equipment, soft natural daylight through modern blinds, deep navy and cool silver-white colour palette, calm welcoming senior-friendly clinical environment, photorealistic, no text, no watermark.
