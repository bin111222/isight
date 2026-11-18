import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  slug: "contact-lens-side-effects",
  title: "Side Effects of Contact Lenses, and When to Stop Wearing Them",
  description:
    "Contact lens side effects range from evening dryness to a corneal ulcer. Sleeping in lenses, tap water, and overwear cause most of the serious harm. A painful red eye needs a same-day exam.",
  date: "2026-11-27",
  reviewedBy: "Dr. Nikhil Nasta",
  image: "contact-lens-side-effects",
  sections: [
    {
      body: "Contact lenses are safe when the fit is right, the replacement schedule is real, and water never touches them. The common side effects are dryness, fluctuating vision, and lid irritation. The serious one is a corneal infection, and it clusters in people who sleep in lenses, swim or shower in them, top up solution, or buy a coloured pair with no fitting. A lens that hurts is a lens that comes out. Pain that stays after you remove it is a same-day visit.",
    },
    {
      heading: "Side Effects, From Annoying to Dangerous",
      table: {
        headers: ["What you feel", "What is often happening", "What to change"],
        rows: [
          [
            "Dry, sandy eyes by 6 pm, fine again in glasses",
            "The lens is using up the tear film, worse in Mumbai offices and AC",
            "Shorter wearing days, a better material, or treat the oil glands. Do not just buy a wetter drop and push the hours",
          ],
          [
            "Blur that clears after you blink",
            "Deposits, a dry surface, or a lens that has rotated if it is toric",
            "Replace on schedule. A two-week lens worn for two months is a different device",
          ],
          [
            "Itchy lids and mucus when the lenses go in",
            "Often giant papillary conjunctivitis, from deposits or an allergy to the solution",
            "Stop the lenses until the lids are examined. Switching solution without a look often fails",
          ],
          [
            "Red ring around the cornea in an overwearer",
            "The cornea is hungry for oxygen",
            "This is a reason to reduce wear or leave lenses, not a reason for whitening drops",
          ],
          [
            "Pain, light sensitivity, redness, blurred vision in one eye",
            "Possible corneal ulcer or a scratch",
            "Lens out, no patch, no steroid drop, same-day exam",
          ],
        ],
      },
    },
    {
      heading: "Habits That Cause the Infections",
      list: [
        "Sleeping in a lens that is not approved for overnight wear, including a nap.",
        "Rinsing the lens or the case with tap water. Acanthamoeba lives in water. It causes a painful infection that is hard to treat.",
        "Swimming, rain-soaked runs, and the shower with lenses in.",
        "Topping up yesterday’s solution instead of emptying the case.",
        "A coloured or plano lens from a market stall, worn for a wedding, with no idea of the base curve. The paint and the fit both matter.",
        "Wearing a lens “a bit longer” because the box is expensive. Protein and bacteria do not respect the budget.",
      ],
    },
    {
      heading: "If You Are Done With Lenses",
      body: "Dryness and intolerance are fair reasons to ask about glasses that you will actually wear, or about laser or an implantable lens if the cornea and the prescription allow it. Laser is not a reward for surviving a bad lens habit, and it is a poor idea while the surface is still angry. An infection has to be healed, and the shape of the cornea has to be stable, before anyone measures you for surgery. Ortho-k and rigid lenses need the longest break before those scans.\n\nPeople who see well in lenses and have no redness do not need an operation to be responsible. People who are one painful Saturday away from an ulcer do need a different plan.\n\nLASIK compared with lenses: https://www.eyesurgeonmumbai.com/post/lasik-vs-contact-lenses-mumbai\n\nHow long lenses stay out before a LASIK scan: https://www.eyesurgeonmumbai.com/post/how-long-to-stop-contact-lenses-before-lasik\n\nA painful red eye: https://www.eyesurgeonmumbai.com/post/when-is-red-eye-an-emergency\n\nBook: https://www.eyesurgeonmumbai.com/consult",
    },
  ],
  faqs: [
    {
      q: "What are the common side effects of wearing contact lenses?",
      a: "Dryness, end-of-day blur, lens awareness, and allergic bumps under the lids are the common ones. A corneal infection is less common and much more serious. It shows up as pain, redness, light sensitivity, and blurred vision, usually in one eye.",
    },
    {
      q: "Is it dangerous to sleep in contact lenses?",
      a: "Sleeping in lenses that are not made for overnight wear raises the risk of a corneal ulcer several-fold. Even lenses approved for overnight wear are not risk-free. If you wake up in pain, take the lens out and get the eye examined the same day.",
    },
    {
      q: "Can I rinse my lenses with tap water in a hurry?",
      a: "No. Tap water can carry Acanthamoeba onto the lens and into the eye. Use the solution you were prescribed, and let the case air-dry. Showering and swimming in lenses carry the same water risk.",
    },
    {
      q: "Do coloured contact lenses have more side effects?",
      a: "Poorly fitted and non-prescription coloured lenses do. They can be tight, low in oxygen, and contaminated. A coloured lens from a shop, worn for a function without an eye exam, is a frequent cause of a Monday-morning red eye.",
    },
    {
      q: "Should I get LASIK because my lenses feel dry?",
      a: "Dryness is a reason to examine the tear film, not an automatic ticket to laser. Laser can be a good option once the surface is comfortable and the scans say the cornea is suitable. Operating through active dryness makes the dryness worse.",
    },
  ],
};

export default post;
