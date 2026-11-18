import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  slug: "blood-in-white-of-eye",
  title: "Blood in the White of the Eye: When It Is Harmless, and When It Is Not",
  description:
    "A sudden bright red patch on the white of the eye is usually a subconjunctival haemorrhage. It looks severe and often clears in one to two weeks. Pain, injury, or blurred vision needs a same-day exam.",
  date: "2026-11-15",
  reviewedBy: "Dr. Nikhil Nasta",
  image: "blood-in-white-of-eye",
  sections: [
    {
      body: "A painless, bright red patch on the white of the eye, with vision unchanged, is usually a subconjunctival haemorrhage: a tiny surface vessel has leaked under the clear skin of the eye. It looks as if the eye is bleeding out. The blood is trapped, not running into the sight. Most of these clear in one to two weeks, the way a bruise fades, often turning yellow at the edge before they go. Pain, a blow to the eye, blurred vision, or blood that sits over the coloured part of the eye is not this harmless version.",
    },
    {
      heading: "What Set It Off",
      table: {
        headers: ["Situation", "How seriously to take the red patch"],
        rows: [
          [
            "Cough, sneeze, vomiting, straining, a hard rub",
            "Classic trigger. If the eye sees normally and is comfortable, it can be watched",
          ],
          [
            "Blood thinner, aspirin, or a bleeding tendency",
            "Still often benign on the eye, but tell the prescribing doctor if they keep happening. Do not stop the medicine on your own",
          ],
          [
            "High blood pressure you have not checked in a year",
            "The eye patch is a reason to measure the pressure, not proof the pressure is high",
          ],
          [
            "Contact lens, pain, light hurts, vision down",
            "Same-day exam. This may be an ulcer or a deeper injury, not a surface bruise",
          ],
          [
            "Hit by a ball, a cracker, a fist, or a fall",
            "Same-day exam even if the red area looks like “only a patch.” The front of the eye can be damaged behind it",
          ],
        ],
      },
    },
    {
      heading: "What to Do This Week",
      list: [
        "Leave it alone. Do not press, massage, or try to rinse the blood away.",
        "Artificial tears are reasonable if the surface feels scratchy. They do not speed the blood up by much. They do stop you rubbing.",
        "Skip kajal and contact lenses until the red has faded and the eye feels normal.",
        "Photograph it on day one. If it is clearly larger the next day, or a second patch appears, get it seen.",
        "Expect the colour to go from red to brown to yellow. A patch that is still spreading after 48 hours, or that has not begun to clear by two weeks, should be examined.",
      ],
    },
    {
      heading: "Blood That Is Not a Surface Bruise",
      body: "Blood floating in the front chamber of the eye, a hyphema, usually follows a blow. The eye aches, vision drops, and the blood may level out over the coloured iris. That is an emergency, because pressure inside the eye can rise. Blood inside the cavity of the eye, a vitreous haemorrhage, is seen as a sudden cloud of floaters or a drop in vision, not as a red patch on the white. Diabetes and a retinal tear are reasons that happens.\n\nRecurrent surface bleeds, bleeds on both eyes without a strain, or easy bruising on the skin are a reason to look at blood pressure and, with your physician, at clotting. The eye doctor should not be the person who tells you to stop a heart medicine.\n\nA red eye that hurts: https://www.eyesurgeonmumbai.com/post/when-is-red-eye-an-emergency\n\nBrown spots, which are not blood: https://www.eyesurgeonmumbai.com/post/black-spot-on-white-of-eye\n\nBook: https://www.eyesurgeonmumbai.com/consult",
    },
  ],
  faqs: [
    {
      q: "How long does a subconjunctival haemorrhage take to heal?",
      a: "Most fade over one to two weeks. Larger patches can take a little longer. They often yellow before they disappear. Vision should stay normal throughout.",
    },
    {
      q: "What is the treatment for blood in the white of the eye?",
      a: "If it is a painless surface bleed with normal vision, there is usually no drop that clears it. Lubricants help if it feels scratchy. Avoid rubbing. See a doctor the same day if there was an injury, pain, discharge, or blurred sight.",
    },
    {
      q: "Can high blood pressure cause it?",
      a: "A sudden pressure spike from coughing or straining is a more typical trigger than a single blood-pressure reading. If the bleeds repeat, check your blood pressure and review blood thinners with the doctor who prescribed them.",
    },
    {
      q: "Should I use antibiotic or steroid drops?",
      a: "Not unless an eye doctor has seen the eye and prescribed them. A plain surface bleed is not an infection. Steroid drops are not a treatment for it.",
    },
    {
      q: "I can see a layer of blood over the coloured part of my eye. Is that the same?",
      a: "No. Blood layered in front of the iris after a blow is a hyphema. It needs urgent care, because the pressure inside the eye can rise and the vision can be damaged.",
    },
  ],
};

export default post;
