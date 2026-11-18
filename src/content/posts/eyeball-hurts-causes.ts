import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  slug: "eyeball-hurts-causes",
  title: "Eyeball Hurts? How to Tell a Scratch, Strain, and an Emergency Apart",
  description:
    "An eyeball that hurts is often dry eye, a scratch, or uncorrected power. Pain with blurred vision, halos, a contact lens, or pain when you move the eye needs a same-day exam.",
  date: "2026-11-21",
  reviewedBy: "Dr. Nikhil Nasta",
  image: "eyeball-hurts-causes",
  sections: [
    {
      body: "An eyeball that hurts is a location, not a diagnosis. Surface pain that burns and waters is often a dry eye, a lash, or a scratch. A deep ache with a smaller pupil and light sensitivity can be inflammation inside the eye. A severe ache with halos, a steamy cornea, and nausea can be a sudden rise in eye pressure, which is an emergency. Pain only when you look sideways, plus blurred vision, can be an optic-nerve problem. The right next step depends on which of those you actually have.",
    },
    {
      heading: "Sort the Pain Before You Sort the Drops",
      table: {
        headers: ["How it feels", "Often", "What to do"],
        rows: [
          [
            "Both eyes burn by evening, clear after a blink, screens make it worse",
            "Dry eye and incomplete blinking",
            "Lubricating drops, screen breaks, an exam if it is most days",
          ],
          [
            "One eye sudden, gritty, watering, after dust or a finger",
            "A corneal scratch or a bit of grit",
            "Do not rub. Same-day look if it is not easing within a few hours",
          ],
          [
            "Contact lens plus pain, redness, or blur",
            "Possible corneal infection",
            "Take the lens out. Do not patch. Same-day exam. Do not start leftover steroid drops",
          ],
          [
            "Deep ache, light hurts, vision a bit down, eye red",
            "Uveitis or a corneal problem",
            "Same-day exam. This is not a pharmacy conjunctivitis",
          ],
          [
            "Severe pain, halos, headache, nausea, the eye feels rock hard",
            "Possible acute high pressure",
            "Emergency care now",
          ],
          [
            "Ache behind one eye, worse when the eye moves, vision dimmer",
            "Possible optic neuritis, or migraine, or sinus disease",
            "Same-day eye exam if the vision has changed. Do not wait out a new blur",
          ],
        ],
      },
    },
    {
      heading: "Pain Behind the Eye That Is Not the Eyeball",
      body: "A dull ache behind the eyes after a day on a laptop is often uncorrected power, a stale pair of glasses, or the forehead working overtime. Sinus congestion can sit in the same place, especially when you bend forward. Migraine can throb behind one eye and still be migraine, but the first time it happens with a change in vision it should be seen, because the eye and the nerve have to be cleared before the headache is blamed.\n\nA new pair of glasses that is simply too strong, or a cylinder at the wrong axis, can ache for a few days. Pain that is getting worse on day four, or pain with vomiting, is not “adaptation.”",
    },
    {
      heading: "What Makes It Worse at Home",
      list: [
        "Rubbing a painful eye. You deepen a scratch and you can ulcerate a contact-lens eye.",
        "A steroid-antibiotic combination bought because it helped a cousin. Steroid on a herpes infection or an ulcer can be damaging.",
        "Numbing drops from a previous procedure, used to get through work. They stop pain by injuring the surface.",
        "Sleeping in a contact lens “just this once” after the eye has already complained.",
        "Warm compresses are reasonable for a stye on the lid. They are the wrong first move for a contact-lens eye that hurts.",
      ],
    },
    {
      body: "Come in the same day if vision is down, the eye is worse in the light, you wear contact lenses, there was an injury, or only one eye is in severe pain. A gritty, mild, both-eyes irritation that you recognise from office air-conditioning can start with lubricants and a booked visit if it has not settled.\n\nWhen a red eye is an emergency: https://www.eyesurgeonmumbai.com/post/when-is-red-eye-an-emergency\n\nDry eye that burns every evening: https://www.eyesurgeonmumbai.com/post/advanced-dry-eye-treatment-mumbai\n\nHigh eye pressure and glaucoma: https://www.eyesurgeonmumbai.com/post/signs-of-glaucoma-specialist-mumbai\n\nBook: https://www.eyesurgeonmumbai.com/consult",
    },
  ],
  faqs: [
    {
      q: "Why does my eyeball hurt when I move it?",
      a: "Pain behind the eye that appears when you look to the side can come from optic neuritis, sinus disease, or a migraine. If the vision in that eye is dimmer or colours look washed out, you need a same-day exam, not a painkiller and a week of waiting.",
    },
    {
      q: "Can eye strain make the eyeball hurt?",
      a: "Yes. A wrong glasses power and long screen hours cause a dull ache and a headache more often than a sharp one-sided pain. If closing your eyes for twenty minutes helps and vision is unchanged, strain is likely. A new blur still needs a check.",
    },
    {
      q: "My contact lens eye hurts. Can I wait until morning?",
      a: "No, if the pain, redness, or blur continues after you remove the lens. Contact-lens infections can worsen overnight. Do not patch the eye and do not use a steroid drop unless an eye doctor has examined you.",
    },
    {
      q: "What does acute glaucoma pain feel like?",
      a: "It is usually severe, in one eye, with halos around lights, a headache, and often nausea. The eye is red and the vision is poor. That combination is an emergency. Ordinary eye strain does not make you vomit.",
    },
    {
      q: "Which drop should I buy for eye pain?",
      a: "A plain lubricating drop is reasonable for burning, both-sided dryness. There is no single safe drop for “eye pain.” Antibiotic and steroid drops need a diagnosis. Pain with vision loss needs a person looking at the eye, not a bottle.",
    },
  ],
};

export default post;
