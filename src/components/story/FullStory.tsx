import { ArrowUpRight } from "lucide-react";
import { storyUi, ui } from "@/content/home";
import { visibleSteps } from "@/content/stories";
import type { Story } from "@/content/types";
import { Chip } from "@/components/ui/Badge";

// The long-form version of a story: every step's full narrative, plus the reference
// lists the short pop-up leaves out, the stack and the links. Used inside the
// "Read the full story" dialog and below the player on the full page.
export function FullStory({ story, headingAs: Heading }: { story: Story; headingAs: "h2" | "h3" }) {
  return (
    <div className="space-y-10">
      {visibleSteps(story).map((step) => {
        const lists = step.highlights?.filter((h) => h.type === "list") ?? [];
        return (
          <section key={step.id}>
            <p className="label-mono text-muted">{storyUi.stepLabels[step.id]}</p>
            {step.lead && (
              <Heading className="mt-2 font-display text-[24px] leading-tight text-ink">
                {step.lead}
              </Heading>
            )}
            {/* Short steps use their whole sentence as the lead; don't print it twice. */}
            {step.body !== step.lead && (
              <p className="mt-3 max-w-[68ch] text-[17px] leading-relaxed text-muted">
                {step.body}
              </p>
            )}
            {lists.map(
              (h) =>
                h.type === "list" && (
                  <div key={h.title} className="mt-5">
                    <p className="label-mono text-muted">{h.title}</p>
                    <ul className="mt-2 max-w-[68ch] space-y-1.5 text-[15px] leading-relaxed text-muted">
                      {h.items.map((item) => (
                        <li
                          key={item}
                          className="relative pl-4 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2 before:bg-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
            )}
          </section>
        );
      })}

      <section className="flex flex-wrap items-start gap-x-10 gap-y-6 border-t border-line pt-8">
        <div>
          <p className="label-mono text-muted">{storyUi.stackLabel}</p>
          <ul className="mt-2 flex max-w-[60ch] flex-wrap gap-1.5">
            {story.stack.map((s) => (
              <li key={s}>
                <Chip>{s}</Chip>
              </li>
            ))}
          </ul>
        </div>
        {story.links && (
          <div>
            <p className="label-mono text-muted">{storyUi.linksLabel}</p>
            <ul className="mt-1">
              {story.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="label-mono inline-flex min-h-11 items-center gap-1 text-accent hover:underline"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
                    <span className="sr-only"> {ui.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
