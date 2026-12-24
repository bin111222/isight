import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  slug: "mumbai-winter-smog-aqi-burning-dry-eyes",
  title: "Why Mumbai’s December Smog Makes Your Eyes Burn (and Which Drops Actually Help)",
  description:
    "Mumbai’s winter haze, construction dust, and AC offices trigger burning, gritty, watering eyes every December. Learn how to tell pollution dry eye from allergy, which drops are safe, and what to avoid.",
  date: "2026-12-15",
  reviewedBy: "Dr. Nikhil Nasta",
  image: "mumbai-winter-smog-aqi-burning-dry-eyes",
  sections: [
    {
      body: "Every December in Mumbai, as coastal winds slow down and construction dust hangs low over the Western Express Highway, Bandra-Kurla Complex, and Dadar, eye clinics see a sharp wave of the exact same complaint: eyes that burn on the commute, water uncontrollably in air-conditioned offices, and feel like sand by 7 p.m. Fine particulate matter (PM2.5 and PM10) and dry winter air break down the thin oily layer of your tear film while coating the ocular surface with irritants. Most people walk into a chemist and buy whichever cooling or redness-whitening drop sits on the counter—which often makes the irritation bounce back harder.",
    },
    {
      heading: "Smog Dry Eye vs Eye Allergy vs Infection: Quick December Triage",
      table: {
        headers: ["Main Clue", "Pollution-Triggered Dry Eye", "Allergic Conjunctivitis", "Eye Infection (See a Doctor)"],
        rows: [
          [
            "What it feels like",
            "Burning, gritty, tired, fluctuating blur after screens or commute",
            "Intense itching—strong urge to rub the inner corners",
            "Pain, sticky yellow/green discharge, lashes glued shut on waking",
          ],
          [
            "Watering?",
            "Yes—reflex watery tears that do not soothe the burn",
            "Clear, stringy watery tears in both eyes",
            "Thick mucoid or pus-like discharge, often starting in one eye",
          ],
          [
            "What helps first",
            "Preservative-free lubricating tears + lipid drops if MGD is present",
            "Cold compresses + doctor-prescribed anti-allergy drops (never rub)",
            "Slit-lamp exam and targeted prescription drops",
          ],
          [
            "Biggest mistake",
            "Using redness-whitening drops or frequent BAK-preserved bottles",
            "Buying over-the-counter steroid drops for quick itch relief",
            "Waiting it out while wearing contact lenses",
          ],
        ],
      },
    },
    {
      heading: "Which Eye Drops Are Actually Safe on High-AQI Days",
      body: "Think of lubricating drops as a gentle rinse and protective shield for a smog-exposed cornea. If you use drops more than four times a day, choose preservative-free formulations—typically Sodium Hyaluronate (0.1%–0.18%) or Carboxymethylcellulose (CMC) in single-use vials or multi-dose preservative-free bottles. Standard preserved bottles contain benzalkonium chloride (BAK), which itself irritates an already stressed ocular surface when used frequently.\n\nIf your eyes water outdoors and burn under office AC, you likely have evaporative dry eye from sluggish meibomian oil glands. In that case, lipid-enhanced lubricating drops paired with a 5-minute warm compress at night protect the tear film far better than watery drops alone. If itching dominates over burning, a lubricating drop will only rinse particles briefly—you need a proper dual-action antihistamine drop prescribed after an exam, not a random chemist steroid combo.",
    },
    {
      heading: "Four Dangerous Chemist Habits to Stop This Winter",
      list: [
        "Redness-relieving 'whitening' drops (naphazoline / tetrahydrozoline): They shrink surface blood vessels for an hour, then cause rebound redness that looks worse than before.",
        "Over-the-counter steroid-antibiotic combos: They feel soothing immediately, which is why people keep using them for weeks—silently raising eye pressure (steroid glaucoma), accelerating cataracts, and worsening hidden corneal ulcers.",
        "Splashing municipal tap water into open eyes: Tap water washes away your protective tear oils and carries microbes—especially risky for contact lens wearers. Use sterile lubricating drops to flush dust instead.",
        "Pushing through smog in monthly contact lenses: Fine dust sticks to lens surfaces and turns them into sandpaper. Switch to daily disposables or glasses on severe-AQI commute days.",
      ],
    },
    {
      heading: "Practical Mumbai Commute & Desk Routine for December",
      body: "Wear wraparound sunglasses or clear protective glasses during two-wheeler rides, rickshaw commutes, and evening walks along dusty stretches. Inside the car or office, angle AC vents away from your face rather than straight at your eyes. Keep a preservative-free lubricant at your desk and use a drop before stepping out into evening traffic rather than waiting until your eyes are bright red.\n\nIf burning and fluctuating blur persist even after two weeks of good lubrication, or if you have had LASIK or cataract surgery in the past, an in-clinic tear-film and meibography check can reveal blocked oil glands that respond well to targeted thermal or IPL therapy.",
    },
    {
      body: "Compare Indian dry-eye drop categories in detail: [Best Eye Drops for Dry Eyes in India](https://www.eyesurgeonmumbai.com/post/best-eye-drops-for-dry-eyes)\n\nWhen drops stop being enough: [Dry Eye Treatment in Mumbai](https://www.eyesurgeonmumbai.com/dry-eye-treatment-mumbai)\n\nMore on Mumbai dust and itching: [Why Do My Eyes Itch and Water in Mumbai?](https://www.eyesurgeonmumbai.com/post/why-do-my-eyes-itch-in-mumbai)\n\nBook a tear-film and ocular-surface check: [Book a Consultation](https://www.eyesurgeonmumbai.com/consult)",
    },
  ],
  faqs: [
    {
      q: "Why do my eyes water so much in Mumbai pollution if they are actually dry?",
      a: "Smog irritates the corneal nerves, triggering a reflex flood of watery tears that lack the oily layer needed to coat the eye. Those tears spill down your cheek while the eye surface stays dry and scratchy.",
    },
    {
      q: "Should I wash my eyes with tap water after commuting in dust and smog?",
      a: "Wash your face and closed eyelids with clean water, yes—but avoid splashing tap water directly into open eyes. Sterile preservative-free lubricating eye drops flush out dust safely without stripping your natural tear film.",
    },
    {
      q: "Are rose water (gulab jal) or cooling ayurvedic drops safe for pollution irritation?",
      a: "No. Unregulated herbal or rose-water drops are frequently non-sterile, have the wrong pH for the cornea, and can introduce stubborn fungal or bacterial infections. Stick to ophthalmic-grade sterile lubricating drops.",
    },
    {
      q: "Can high AQI affect someone who recently had LASIK or cataract surgery?",
      a: "Yes. Healing corneas are temporarily more sensitive to dryness and dust. Keep wearing protective sunglasses outdoors, avoid dusty construction zones, and stay strictly on your surgeon’s preservative-free lubricant schedule.",
    },
    {
      q: "When should burning eyes from smog be checked by an ophthalmologist?",
      a: "Come in promptly if redness does not settle in 48 hours, if you have pain or light sensitivity, if vision blurs and does not clear after blinking, or if you wear contact lenses and develop a painful red eye.",
    },
  ],
};

export default post;
