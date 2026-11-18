import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  slug: "black-spot-on-white-of-eye",
  title: "Black or Brown Spot on the White of the Eye: What It Usually Is",
  description:
    "A black or brown spot on the white of the eye is often a nevus or harmless pigment. A new, raised, or growing spot needs an eye exam. A sudden bright red patch is a different problem.",
  date: "2026-11-12",
  reviewedBy: "Dr. Nikhil Nasta",
  image: "black-spot-on-white-of-eye",
  sections: [
    {
      body: "A flat brown or black spot on the white of the eye that has been there for years is usually pigment in the conjunctiva: a nevus, or the deeper brown wash called complexion-associated melanosis, which is common in Indian eyes. It is not dirt, and it will not scrub off. A spot that is new, getting larger, raised, or growing onto the cornea should be examined. A sudden bright red patch is blood under the conjunctiva, not a pigment spot, and it is covered separately.",
    },
    {
      heading: "Which Spot You Are Looking At",
      table: {
        headers: ["What you see", "Usual name", "What to do"],
        rows: [
          [
            "Small flat brown freckle, unchanged for years",
            "Conjunctival nevus",
            "Photograph it. Show a doctor if it grows, thickens, or sends visible vessels",
          ],
          [
            "Brown patches on both eyes, more in the sun-exposed white",
            "Complexion-associated melanosis",
            "Common and usually benign. Still worth one slit-lamp look so it is recorded",
          ],
          [
            "Yellow-white bump on the white, near the nose or the ear side, not on the cornea",
            "Pinguecula",
            "Sun, dust, and dryness. Lubricants help irritation. The bump does not need removal unless it keeps inflaming",
          ],
          [
            "Fleshy wing growing from the white onto the coloured window of the eye",
            "Pterygium",
            "Needs measuring. Surgery is for growth, blur, or repeated inflammation, not for cosmetics alone by default",
          ],
          [
            "Sudden paint-red area, vision unchanged, no pain",
            "Subconjunctival haemorrhage",
            "Usually settles in one to two weeks. Read the blood-in-the-eye guide if this is you",
          ],
        ],
      },
    },
    {
      heading: "What Does Not Belong in the Eye",
      list: [
        "Kajal, surma, or a fingernail to “lift” the spot. You will scratch the conjunctiva and can scar it.",
        "Steroid drops left over from an allergy. They do not remove pigment, and they can raise eye pressure.",
        "Whitening drops. They will not bleach a nevus.",
        "Waiting a year on a spot you are sure was not there last Diwali, especially if it is raised.",
      ],
    },
    {
      heading: "When a Brown Spot Should Be Seen Soon",
      body: "Book a slit-lamp visit, and do not wait on the next spectacle appointment, if the spot has appeared in adulthood and is changing, if it is thick or stuck to the lid, if feeder vessels are obvious, if it is growing across the cornea, or if only one eye has a dark mass you cannot explain. Conjunctival melanoma is uncommon. The reason to look is that the uncommon one is much easier to treat when it is still small. A photograph against a window, taken today, is useful to bring.\n\nChildren with a spot that the parents are sure is enlarging should not be told it is “just colour.” Cysts and nevi in children are often benign and still deserve a record of size.\n\nPterygium surgery and cost: https://www.eyesurgeonmumbai.com/post/pterygium-surgery-cost-mumbai\n\nSudden blood on the white of the eye: https://www.eyesurgeonmumbai.com/post/blood-in-white-of-eye\n\nBook: https://www.eyesurgeonmumbai.com/consult",
    },
  ],
  faqs: [
    {
      q: "Is a black spot on the white of the eye cancer?",
      a: "Most long-standing flat brown spots are benign pigment or a nevus. Cancer of the conjunctiva is uncommon, but a new, raised, or growing spot should be examined rather than watched from the mirror.",
    },
    {
      q: "Why do I have brown patches on the white of both eyes?",
      a: "In many Indian patients this is complexion-associated melanosis, a flat pigment that sun exposure can make more obvious. It is usually harmless. A one-time slit-lamp exam confirms it is not a growth.",
    },
    {
      q: "Can a pinguecula turn into a pterygium?",
      a: "They are related sun-and-surface changes, but a yellow pinguecula on the white does not automatically become a pterygium. A pterygium is the fleshy growth that crosses onto the cornea. That one is measured and sometimes removed.",
    },
    {
      q: "Will eye drops remove a brown spot?",
      a: "No drop dissolves a nevus or racial melanosis. Lubricants can calm a scratchy pinguecula. Steroid drops are not a spot remover.",
    },
    {
      q: "A red patch appeared overnight. Is that the same as a brown spot?",
      a: "No. A sudden bright red patch is usually a broken tiny vessel, a subconjunctival haemorrhage. It looks alarming and often needs no treatment if vision is normal and the eye is comfortable. Pain or blurred vision changes that advice.",
    },
  ],
};

export default post;
