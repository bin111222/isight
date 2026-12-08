import type { PageContent } from "@/types/content";
import { WHY_CHOOSE } from "./constants";

export const glaucomaTreatmentMumbai: PageContent = {
  title: "Glaucoma Treatment in Mumbai – Specialist Care, Laser & Surgery",
  description:
    "Fellowship-trained glaucoma specialist in Mumbai: Dr. Nikhil Nasta (Aravind Eye Hospital Glaucoma Fellowship) at iSight Eye Care (Khar West & Dadar). OCT, visual fields, SLT/YAG laser & glaucoma surgery.",
  subtitle:
    "Protect your optic nerve from the 'silent thief of sight' with early OCT detection, targeted drops, painless lasers, and microsurgical care.",
  sections: [
    {
      heading: "Fellowship-Trained Glaucoma Care in Mumbai",
      body: "Glaucoma is a group of eye diseases that progressively damage the optic nerve — most commonly linked to elevated intraocular pressure (IOP), though normal-tension glaucoma also occurs. Because vision loss begins silently in the outer periphery without pain or redness, up to half of patients do not realize they have glaucoma until significant irreversible damage has already occurred.\n\nAt iSight Eye Care & Surgery in [Khar West](/eye-clinic-khar-west) and [Dadar East](/eye-clinic-dadar), Mumbai, Dr. Nikhil Nasta brings dedicated **Glaucoma Fellowship training from Aravind Eye Hospital, Madurai** and over 20 years of clinical experience to detect glaucoma early, lower eye pressure to your individualized target, and preserve lifelong functional vision.",
    },
    {
      heading: "Who Is at Higher Risk for Glaucoma?",
      body: "Annual comprehensive glaucoma screening is strongly recommended after age 40 — and earlier if you have any of these risk factors:",
      list: [
        "Family history of glaucoma (parents or siblings increase risk 4–9x)",
        "Age 40+ (risk rises steadily every decade, especially above 60)",
        "High myopia (nearsightedness) or high hyperopia (small, crowded angles prone to angle-closure)",
        "Diabetes, hypertension, thyroid disorders, or sleep apnea",
        "Long-term use of steroid eye drops, skin creams, inhalers, or oral tablets",
        "Previous eye injury, intraocular inflammation (uveitis), or thin central corneas",
      ],
    },
    {
      heading: "Complete Glaucoma Diagnostic Suite at iSight Eye Care",
      body: "A single eye pressure check is never enough to rule out glaucoma. Our structured glaucoma workup establishes a precise baseline so we can track even microscopic change over time:",
      list: [
        "Goldmann Applanation Tonometry (GAT) — the gold-standard eye pressure measurement",
        "Optical Coherence Tomography (RNFL & Ganglion Cell OCT) — detects microscopic optic nerve fibre thinning years before vision loss appears on routine tests",
        "Automated Visual Field Testing (Humphrey Perimetry) — maps exact peripheral and central sensitivity",
        "Gonioscopy — examines the eye's drainage angle to distinguish Open-Angle vs. Narrow/Angle-Closure Glaucoma",
        "Central Corneal Thickness (Pachymetry) — adjusts IOP readings accurately for thin or thick corneas",
      ],
    },
    {
      heading: "Glaucoma Treatment Options & Indicative Costs in Mumbai",
      body: "While optic nerve damage already lost cannot be reversed, modern glaucoma therapy halts or dramatically slows progression in the vast majority of patients:",
      table: {
        headers: ["Treatment Option", "How It Lowers Eye Pressure", "Ideal Indication", "Typical Mumbai Cost Range"],
        rows: [
          ["Prescription Eye Drops", "Reduces fluid production or increases drainage outflow", "First-line control for most open-angle glaucoma", "₹300 – ₹1,500 / month"],
          ["YAG Laser Peripheral Iridotomy (LPI)", "Creates microscopic bypass opening in iris in 5 mins (OPD)", "Narrow-angle / angle-closure glaucoma prevention & treatment", "₹4,000 – ₹9,000 / eye"],
          ["Selective Laser Trabeculoplasty (SLT)", "Gently stimulates natural drainage meshwork; repeatable & drop-sparing", "Open-angle glaucoma or patients struggling with daily drops", "₹8,000 – ₹16,000 / eye"],
          ["Trabeculectomy / Filtration Surgery", "Creates a guarded micro-drainage channel to bypass blocked meshwork", "Moderate-to-advanced glaucoma uncontrolled on drops/laser", "₹35,000 – ₹75,000 / eye"],
          ["Combined Phaco + Glaucoma / MIGS", "Removes cataract and lowers IOP in a single microsurgical sitting", "Patients with co-existing cataract and glaucoma", "₹55,000 – ₹1,20,000 / eye"],
        ],
      },
    },
    {
      heading: "Living Safely with Glaucoma: Drop Discipline & Follow-Up",
      body: "Glaucoma is a lifelong condition much like blood pressure or diabetes — consistent care keeps your vision safe for life. Never stop or skip your prescribed pressure-lowering drops just because your eyes feel comfortable, and always inform your ophthalmologist before using steroid medications. Read more in [Can Glaucoma Exist Without Symptoms?](/post/can-glaucoma-exist-without-symptoms) or [book your comprehensive glaucoma screening](/consult).",
    },
    {
      heading: "Why Choose Dr. Nikhil Nasta for Glaucoma Treatment in Mumbai?",
      body: "Combining Aravind Eye Hospital Glaucoma Fellowship expertise, hospital-grade OCT and perimetry diagnostics, and personalized long-term follow-up across our [Khar West](/eye-clinic-khar-west) and [Dadar East](/eye-clinic-dadar) centres, Dr. Nikhil Nasta helps Mumbai patients protect their sight without unnecessary over-treatment.",
      list: WHY_CHOOSE,
    },
  ],
  faqs: [
    {
      q: "Can glaucoma exist without any symptoms or eye pain?",
      a: "Yes. Primary open-angle glaucoma — the most common form — causes zero pain, redness, or early blurred vision. Only a dilated optic nerve exam, OCT, and pressure check can detect it early.",
    },
    {
      q: "Can glaucoma be cured permanently?",
      a: "Glaucoma cannot be 'cured' in the sense of regenerating lost nerve fibres, but with early detection, consistent eye drops, laser therapy, or surgery, progression can be halted so you keep clear, useful vision for life.",
    },
    {
      q: "Is glaucoma laser (YAG LPI / SLT) painful?",
      a: "No. Both YAG Peripheral Iridotomy and SLT are painless 5–10 minute outpatient procedures performed under numbing eye drops with zero downtime.",
    },
    {
      q: "Is glaucoma surgery covered by Mediclaim in Mumbai?",
      a: "Yes. Surgical glaucoma procedures (trabeculectomy, shunt/valve implants, and combined cataract-glaucoma surgery) are covered by standard Indian health insurance policies.",
    },
    {
      q: "Can I have cataract surgery if I have glaucoma?",
      a: "Yes. In fact, removing a thick cataract often helps lower eye pressure slightly, and in selected cases Dr. Nasta can combine cataract surgery with a glaucoma procedure in one sitting.",
    },
    {
      q: "How often do glaucoma patients need checkups?",
      a: "Once your eye pressure is stable at target, most patients visit every 3–4 months for IOP checks and every 6–12 months for OCT and Visual Field monitoring.",
    },
  ],
};
