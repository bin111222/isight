import type { BlogPost } from "@/types/content";

const post: BlogPost = {
  slug: "colour-blindness-test-treatment",
  title: "Colour Blindness: Types, Tests, and What Treatment Can and Cannot Do",
  description:
    "Colour blindness is usually inherited and not curable with drops or glasses that “fix” the chart. Learn the types, the Ishihara test, and when a new colour problem needs an eye exam.",
  date: "2026-11-03",
  reviewedBy: "Dr. Nikhil Nasta",
  image: "colour-blindness-test-treatment",
  sections: [
    {
      body: "Most colour blindness is inherited, present from childhood, and not reversed by eye drops, vitamins, or a filter sold as a cure. The common red-green types are carried on the X chromosome, so they show up far more often in boys. A colour problem that starts in adult life is a different story: that can come from the optic nerve, the macula, or a medicine, and it needs an eye exam rather than a pair of novelty glasses.",
    },
    {
      heading: "The Types People Actually Have",
      table: {
        headers: ["Type", "What is hard to tell apart", "How common"],
        rows: [
          [
            "Deutan (green-weak)",
            "Greens, reds, browns, and some oranges",
            "The most common inherited form",
          ],
          [
            "Protan (red-weak)",
            "Reds look darker; red signals can be missed",
            "Less common than deutan, still mostly in males",
          ],
          [
            "Tritan (blue-yellow)",
            "Blues and yellows",
            "Rare when inherited; more often acquired",
          ],
          [
            "Complete colour blindness",
            "The world is grey, and light often hurts",
            "Uncommon. Vision is usually reduced as well",
          ],
        ],
      },
    },
    {
      heading: "How the Test Works",
      body: "The plate test most clinics use is the Ishihara book: coloured dots that form a number if your red-green vision is typical. It is a screening test, not a full map of your colour vision. A child who has memorised the plates from a phone screenshot can “pass” and still struggle with a railway signal or a school map. When the result matters for a job, a pilot medical, or the armed forces, the examiner needs the original plates, proper lighting, and sometimes a further test such as the Farnsworth arrangement.\n\nIn India, several careers still screen for colour vision: aviation, railways, the armed forces, the merchant navy, and some electrical and laboratory roles. A failed plate test is not an emergency. It is a reason to have the result confirmed by an ophthalmologist before a family makes a career plan around it.",
    },
    {
      heading: "What Does Not Cure It",
      list: [
        "Filter glasses and “colour blind glasses” can change contrast for some red-green tasks in bright light. They do not create the missing cone signal, and they do not turn a failed Ishihara test into a pass for a safety-critical job.",
        "Contact lenses with a tint on one eye use the same idea. They are an aid, not a cure, and they can reduce detail in that eye.",
        "Eye exercises, amla, and screen filters do not rebuild cone cells.",
        "Gene therapy is being studied for a few rare retinal diseases. It is not a clinic treatment for ordinary red-green colour blindness.",
      ],
    },
    {
      heading: "When Colour Vision Changes in an Adult",
      body: "A person who sorted colours easily and now cannot may have an optic-nerve problem, a macular problem, cataract, or a drug effect. Ethambutol, used for tuberculosis, and hydroxychloroquine, used for some joint and skin disease, are two medicines worth naming to the doctor. Pain on eye movement, a sudden drop in clarity, or one eye worse than the other should be seen promptly, not watched for a month.\n\nChildren should be asked about colour at a school-age eye check, especially boys, and especially if a parent or uncle is colour blind. The visit also picks up the short sight and lazy eye that colour testing alone will miss.\n\nWhat 6/6 vision means: https://www.eyesurgeonmumbai.com/post/what-does-6-6-vision-mean\n\nChildren’s eye checks: https://www.eyesurgeonmumbai.com/post/pediatric-eye-doctor-mumbai-guide\n\nBook: https://www.eyesurgeonmumbai.com/consult",
    },
  ],
  faqs: [
    {
      q: "Can colour blindness be cured?",
      a: "Inherited red-green colour blindness cannot be cured with drops, diet, or exercises. Filter glasses may help some everyday tasks. They do not restore normal colour vision or guarantee a pass on an official colour-vision test.",
    },
    {
      q: "Do colour blindness glasses work?",
      a: "They are tinted filters. Some people with red-green deficiency find certain colours easier to separate outdoors. The missing cone cells are still missing, and the glasses are not accepted as a cure for aviation, railway, or military standards.",
    },
    {
      q: "Is colour blindness more common in boys?",
      a: "Yes for the common red-green types, because the genes sit on the X chromosome. A mother can carry the gene without having the problem herself. Blue-yellow deficiency does not follow that same pattern.",
    },
    {
      q: "Can cataract or a medicine change colour vision?",
      a: "Yes. New colour confusion in an adult needs an exam. Cataract can fade and yellow the view. Some medicines, including ethambutol, can affect the optic nerve. Do not stop a prescribed medicine without the doctor who started it.",
    },
    {
      q: "At what age should a child be tested?",
      a: "Colour plates are useful once a child can name or trace numbers reliably, often around school entry. Earlier checks still matter for clarity, alignment, and a turned eye. Mention a family history when you book.",
    },
  ],
};

export default post;
