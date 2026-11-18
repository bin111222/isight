import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  slug: "double-vision-causes-when-urgent",
  title: "Double Vision: Causes, and When It Is Urgent",
  description:
    "Double vision that goes away when you cover one eye is an alignment problem and can be urgent. Double vision in one eye is often astigmatism, dry eye, or cataract. Do not drive until you know which.",
  date: "2026-11-18",
  reviewedBy: "Dr. Nikhil Nasta",
  image: "double-vision-causes-when-urgent",
  sections: [
    {
      body: "Double vision means one object looks like two. The first test you can do safely at home is to cover one eye, then the other. If the second image disappears when either eye is covered, both eyes are not pointing at the same place. If the ghost stays when only one eye is open, the problem is inside that eye: the glasses, the tear film, the cornea, or the lens. New binocular double vision, especially with a headache, a droopy lid, or trouble speaking, should be treated as urgent the day it starts.",
    },
    {
      heading: "Two Patterns, Two Kinds of Urgency",
      table: {
        headers: ["The cover test", "What it suggests", "How soon"],
        rows: [
          [
            "Doubling vanishes when you cover either eye",
            "The eyes are misaligned: a nerve, a muscle, thyroid eye disease, myasthenia, or a squint that has decompensated",
            "Same day if it started suddenly. Sooner if there is headache, a dilated pupil, weakness, or slurred speech",
          ],
          [
            "A ghost image remains with one eye covered",
            "Uncorrected astigmatism, dry eye, corneal scar, early cataract, or a lens sitting off centre",
            "Book promptly. Same day if vision has dropped or the eye is painful",
          ],
          [
            "Only at the end of a long screen day, and it clears after rest",
            "Tired focusing, a small squint breaking down, or dry eye",
            "An exam this week, not an emergency, unless it becomes constant",
          ],
          [
            "Vertical doubling, worse when you look to one side, after no injury",
            "Often a cranial-nerve pattern",
            "Same-day eye and, when needed, emergency assessment",
          ],
        ],
      },
    },
    {
      heading: "Causes That Come Up in Clinic",
      list: [
        "A glasses prescription that is out of date, especially cylinder. This is the monocular kind, and it is the one people hope for. It still deserves a measurement rather than a guess online.",
        "A childhood squint that the brain used to control, now slipping when you are tired, ill, or over 40.",
        "Thyroid eye disease. The eyes feel tight, the lids retract, and doubling is often worse in the morning or on looking up.",
        "A nerve palsy from diabetes or high blood pressure. The eye may not move fully to one side. Blood sugar and blood pressure still need checking even after the eye doctor explains the pattern.",
        "Myasthenia. Doubling and a droopy lid that are better after rest and worse by evening.",
        "A sudden nerve problem from a stroke or an aneurysm. This is the reason sudden binocular double vision is not given a week to “settle.”",
      ],
    },
    {
      heading: "What Treatment Looks Like",
      body: "Monocular ghosting from cylinder is treated with the right glasses or, in a suitable adult, laser. Cataract ghosting is treated by dealing with the cataract, not with a prism. Binocular double vision may need a temporary prism on the glasses, treatment of the underlying disease, or, once the measurement has been stable, squint surgery. Patching one eye is a short-term way to stop the second image while you are assessed. It is not a plan for the month, because you lose depth, and it is a poor idea in a child.\n\nDo not drive while the images are separated. Do not start a steroid drop because a previous red eye responded to one.\n\nSquint surgery, when alignment is the issue: https://www.eyesurgeonmumbai.com/post/squint-eye-surgery-mumbai-cost\n\nAstigmatism and ghosting on screens: https://www.eyesurgeonmumbai.com/post/dark-mode-astigmatism\n\nBook: https://www.eyesurgeonmumbai.com/consult",
    },
  ],
  faqs: [
    {
      q: "Is double vision an emergency?",
      a: "Sudden double vision that goes away when you cover one eye is urgent, particularly with headache, a droopy lid, a large pupil, weakness, or difficulty speaking. Long-standing ghosting in one eye that matches a glasses problem is less urgent, but it still needs a proper exam.",
    },
    {
      q: "Can astigmatism cause double vision?",
      a: "Yes. Uncorrected cylinder often causes a ghost or streak from one eye, and it is more obvious at night. Covering the other eye does not remove it. A new pair of glasses may fix that pattern. It will not fix two eyes that are pointing apart.",
    },
    {
      q: "Why do I see double only when I am tired?",
      a: "A small misalignment can be held straight by effort and slip when you are exhausted, ill, or staring at a screen. If it is new, or it is lasting longer each week, have the eye movements checked rather than blaming sleep alone.",
    },
    {
      q: "Will a prism or squint surgery stop it?",
      a: "A prism can join the images for many stable, smaller deviations. Surgery is considered when the measurement is stable and a prism is not enough or not comfortable. The cause, including thyroid disease or a nerve palsy, is treated as well.",
    },
    {
      q: "Can I wear an eye patch until my appointment?",
      a: "A loose cover for a few hours can make walking safer if the second image is severe. Do not drive. Do not patch a child. And do not use the patch as a reason to delay a sudden binocular double vision.",
    },
  ],
};

export default post;
