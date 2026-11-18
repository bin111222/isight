import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  slug: "dark-mode-astigmatism",
  title: "Why Dark Mode Looks Blurry If You Have Astigmatism",
  description:
    "Dark mode makes uncorrected astigmatism obvious: white letters glow and double on a black screen. It is usually the cylinder in your glasses, dry eye, or a large pupil, not a damaged screen.",
  date: "2026-11-09",
  reviewedBy: "Dr. Nikhil Nasta",
  image: "dark-mode-astigmatism",
  sections: [
    {
      body: "If WhatsApp and your code editor look furry only in dark mode, and fine in a bright document, you are probably seeing uncorrected astigmatism. A black background with white letters is a high-contrast edge. Any cylinder your glasses are not fully correcting turns that edge into a streak or a ghost. The phone is not broken. Dark mode did not cause the astigmatism. It removed the white page that had been hiding it.",
    },
    {
      heading: "Why Night Screens Are Cruel to Cylinder",
      table: {
        headers: ["What you notice", "What is usually going on"],
        rows: [
          [
            "Letters bloom or shadow only on dark apps",
            "Uncorrected or under-corrected cylinder. White-on-black shows the blur that black-on-white hides",
          ],
          [
            "Worse in bed with the room lights off",
            "The pupil opens in the dark, so more of an uneven cornea is in the optical path",
          ],
          [
            "Clears when you blink, then smears again",
            "Dry eye on top of the prescription. The tear film is part of the lens",
          ],
          [
            "One eye much worse, or a new change this month",
            "Not a settings issue. Needs a refraction and a look at the cornea",
          ],
          [
            "Halos around every street light, not just text",
            "Cylinder, a large pupil, early cataract, or residual power after laser. The pattern matters",
          ],
        ],
      },
    },
    {
      heading: "Fixes That Are Worth Trying Tonight",
      list: [
        "Switch the worst apps to a light theme for a week. If the smear vanishes, the prescription is the prime suspect, not the retina.",
        "Raise the room light a little instead of reading in a black room. A smaller pupil often sharpens the letters.",
        "Blink fully and use a plain lubricating drop if your eyes burn by evening. Give it a minute before you judge the text.",
        "Clean the screen. A filmed phone in a Mumbai office looks like cylinder.",
        "Do not keep buying a higher minus power online because dark mode is soft. Extra minus can make night blur worse.",
      ],
    },
    {
      heading: "When Glasses, and When a Laser, Actually Help",
      body: "Astigmatism is the cylinder number on your prescription, written as a power and an axis. A small cylinder that was left out of a “simple” pair of glasses is a common reason dark mode looks worse than the clinic chart. Toric contact lenses have to sit on axis. A lens that rotates will ghost the text even when the box says the right number.\n\nIf you want to stop depending on that correction, laser can treat many regular cylinders. Topography-guided treatment is often discussed when the corneal map is uneven, not merely because dark mode is annoying. Dry eye, a thin cornea, or an unstable number can make laser the wrong next step. None of that can be chosen from a screenshot of your home screen.\n\nA sudden shower of floaters, a curtain, flashes, or pain with the blur is not astigmatism. That needs a same-day retinal check.\n\nCylinder, explained: https://www.eyesurgeonmumbai.com/post/eye-power-vs-cylinder-explained\n\nLASIK for astigmatism: https://www.eyesurgeonmumbai.com/post/lasik-for-astigmatism-can-cylindrical-power-be-corrected\n\nBook: https://www.eyesurgeonmumbai.com/consult",
    },
  ],
  faqs: [
    {
      q: "Does dark mode cause astigmatism?",
      a: "No. Dark mode only makes existing cylinder easier to see, because bright letters on black show streaks that a white page hides. Long screen hours can tire and dry the eyes. They do not create the corneal shape.",
    },
    {
      q: "Why is my phone blurry at night but fine in daylight?",
      a: "Your pupil is larger in the dark, so small amounts of uncorrected astigmatism and dry-eye smear become obvious. A slightly wrong axis in your glasses does the same thing. Have the refraction checked before you change phone settings forever.",
    },
    {
      q: "Will a new pair of glasses fix dark-mode blur?",
      a: "If the blur is uncorrected cylinder, an accurate pair with the right cylinder and axis usually helps a lot. If the cornea is irregular, or the tear film is the problem, glasses alone may not make night text perfectly sharp.",
    },
    {
      q: "Can LASIK stop the ghosting I see in dark mode?",
      a: "Laser can reduce regular astigmatism in suitable eyes, and many people notice cleaner night edges afterwards. It is not promised for every map. Dry eye after laser can temporarily make night vision worse, which is why the tear film is checked first.",
    },
    {
      q: "Is ghosting in one eye an emergency?",
      a: "Long-standing ghosting that matches your glasses is not an emergency. New one-sided blur with flashes, a curtain, pain, or a sudden drop in vision should be seen the same day.",
    },
  ],
};

export default post;
