import { impact } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { StoryLink } from "@/components/ui/StoryLink";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "./CountUp";

// Five headline numbers; each opens its story and counts up once when scrolled into view.
export function ImpactStrip() {
  return (
    <Container>
      <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-5">
        {impact.map((item, i) => (
          <Reveal
            as="li"
            key={item.story}
            delay={i * 0.08}
            // Two columns leave the fifth item alone on its row; let it take the full width.
            className="border-b border-line sm:last:col-span-2 lg:border-b-0 lg:last:col-span-1"
          >
            <StoryLink
              slug={item.story}
              className="flex h-full flex-col gap-3 px-1 py-7 transition-colors hover:bg-accent-soft sm:px-4 lg:py-9"
            >
              <CountUp
                value={item.value}
                className="font-display text-[clamp(48px,5.2vw,76px)] leading-none tracking-[-0.03em] text-accent tabular-nums"
              />
              <span className="max-w-[28ch] text-[15px] leading-snug text-muted">
                {item.caption}
              </span>
            </StoryLink>
          </Reveal>
        ))}
      </ul>
    </Container>
  );
}
