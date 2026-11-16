import { BlurAccordion } from "motion-brew/blur-accordion";

const faqs = [
  {
    q: "Do you need access to my code?",
    a: "No. Screenshots are enough for a redline and a Figma redesign. For the SwiftUI pull request we need read access to the repo, or we send the views as files you drop in.",
  },
  {
    q: "Will you change what my app does?",
    a: "No. The agreed scope stays intact. We can reorganise information to make a task clearer, and explain those changes before implementation. Bigger product ideas go into the redline as suggestions, never into the build.",
  },
  {
    q: "My app has a brand already. Will you replace it?",
    a: "We build on your existing identity. Colour, illustration and playful details can all belong; we’ll discuss changes in terms of your audience and what the product needs.",
  },
  {
    q: "Is this just another AI doing the redesign?",
    a: "We use AI where it's good, like generating variants and writing boilerplate SwiftUI. Every decision about spacing, type, colour and copy is made and checked by a designer.",
  },
  {
    q: "What if I don't like the result?",
    a: "Screen packs include two rounds of revisions. If the first direction is wrong, we stop and redo it before going further, so you never end up paying for eight screens you won't use.",
  },
  {
    q: "Who owns the work?",
    a: "You do, in full, once the invoice is paid. Figma files, code and screenshots are yours to change and ship.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-line bg-card">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-10 sm:px-8 lg:grid-cols-[360px_1fr] lg:gap-16 lg:py-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-4 font-mono text-[11px] text-pencil">A FEW THINGS, BEFORE WE START</p>
          <h2 className="font-serif text-[40px] leading-[1.05] tracking-[-0.01em] text-balance sm:text-[48px]">Fair questions.</h2>
          <p className="mt-5 max-w-[280px] text-[15px] leading-6 text-ink-2">The details that make handing over your app a little easier.</p>
        </div>
        <BlurAccordion
          items={faqs.map((f, i) => ({ id: `question-${i + 1}`, title: f.q, content: f.a }))}
          defaultOpen={["question-1"]}
          blur={0}
          stiffness={420}
          className="studio-faq"
        />
      </div>
    </section>
  );
}
