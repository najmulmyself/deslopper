import { AnnotationText } from "motion-brew/annotation-text";
import { Compare } from "./Compare";
import { StudioButton } from "./StudioButton";
import { TallyClean, TallySlop } from "./screens/Tally";
import { site } from "@/lib/site";

const notes = [
  { top: 92, text: "Start with the date" },
  { top: 206, text: "A real streak" },
  { top: 372, text: "One icon set" },
  { top: 548, text: "A quieter tab bar" },
];

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1200px] px-4 pt-10 pb-16 sm:px-8 md:pt-14 lg:pb-20">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-line-strong pb-4 font-mono text-[11px] leading-4 text-ink-3 sm:mb-14">
        <p>Independent design studio / For the apps you actually shipped</p>
        <p className="text-pencil">Good product. Better first impression.</p>
      </div>
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-12">
        <div className="max-w-[580px]">
          <p className="rise flex items-center gap-2 font-mono text-[12px] leading-5 text-ink-3">
            <span className="h-px w-5 shrink-0 bg-pencil" aria-hidden="true" />
            Built with Cursor, Claude Code and friends?
          </p>
          <h1
            className="rise mt-5 font-serif text-[clamp(44px,8vw,72px)] leading-[1.04] tracking-[-0.025em] text-ink lg:text-[64px] xl:text-[72px]"
            style={{ ["--d" as string]: "60ms" }}
          >
            Your app was<br />
            <span className="text-ink-3">vibecoded.</span><br />
            <AnnotationText color="var(--color-pencil)" strokeWidth={2} delay={0.45} duration={0.6}>
              Nobody
            </AnnotationText>{" "}has to know.
          </h1>
          <p
            className="rise mt-6 max-w-[34rem] text-[18px] leading-[28px] text-ink-2 sm:text-[19px] sm:leading-[30px]"
            style={{ ["--d" as string]: "120ms" }}
          >
            Send us the screens. We redline every AI tell, redesign the app around what it actually does and hand
            back Figma files and SwiftUI code you can merge.
          </p>
          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "180ms" }}>
            <StudioButton href={site.bookingUrl}>Send your screens</StudioButton>
            <a
              href="#pricing"
              className="flex h-12 items-center rounded-[10px] border border-line-strong bg-card px-5 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-raised"
            >
              See pricing
            </a>
          </div>
          <p className="mt-5 font-mono text-[11px] leading-5 text-ink-3">A redline in 48 hours. Figma + code in a week.</p>
        </div>

        <div className="relative mx-auto w-full max-w-[460px] lg:mx-0">
          <div className="mb-6 flex items-center gap-3 font-mono text-[11px] text-ink-3">
            <span className="text-pencil">01 / THE REDESIGN</span>
            <span className="h-px flex-1 bg-line-strong" aria-hidden="true" />
            <span>Habit tracker</span>
          </div>
          <Compare label="Habit tracker" before={<TallySlop />} after={<TallyClean />} className="sm:items-start" />
          {/* margin notes, the way an editor marks a proof */}
          <ul className="pointer-events-none absolute top-[66px] left-[320px] hidden w-[140px] sm:block" aria-hidden="true">
            {notes.map((n) => (
              <li key={n.text} className="absolute left-0 flex items-center gap-2" style={{ top: n.top }}>
                <span className="h-px w-3 shrink-0 bg-pencil" />
                <span className="font-mono text-[10px] leading-4 text-pencil">{n.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-center gap-2 font-mono text-[11px] leading-5 text-ink-3">
            <span className="text-pencil" aria-hidden="true">↔</span> Drag the red line. Same app, considered again.
          </p>
        </div>
      </div>
    </section>
  );
}
