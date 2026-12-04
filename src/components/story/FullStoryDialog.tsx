"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import * as m from "motion/react-m";
import { storyUi } from "@/content/home";
import type { Story } from "@/content/types";
import { ease, instant } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { FullStory } from "./FullStory";

// "Read the full story": a second dialog on top of the story pop-up. Radix stacks
// it over the first (focus trap, Esc closes only this one), and closing it returns
// to the same step.
export function FullStoryDialog({
  story,
  onOpenChange,
}: {
  story: Story;
  onOpenChange: (open: boolean) => void;
}) {
  const reduced = useReducedMotion();
  return (
    <Dialog.Root onOpenChange={onOpenChange}>
      <Dialog.Trigger className="label-mono inline-flex min-h-11 items-center gap-2 text-accent hover:underline">
        {storyUi.fullStory}
        <ArrowRight aria-hidden className="size-3.5" strokeWidth={1.75} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] grid overflow-y-auto bg-bg/70 backdrop-blur-[6px] md:place-items-center md:p-6">
          <Dialog.Content asChild aria-describedby={undefined}>
            <m.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduced ? instant : { duration: 0.35, ease }}
              className="relative flex min-h-dvh w-full flex-col bg-surface outline-none md:max-h-[calc(100dvh-3rem)] md:min-h-0 md:max-w-[820px] md:overflow-hidden md:rounded-[18px] md:border md:border-line"
            >
              {/* Phones scroll the whole sheet (header sticks); desktop scrolls only the body. */}
              <header className="sticky top-0 z-10 flex shrink-0 items-start gap-4 border-b border-line bg-surface px-5 pt-5 pb-4 md:static md:px-8">
                <div className="min-w-0 flex-1">
                  <p className="label-mono text-muted">{storyUi.fullStoryTitle}</p>
                  <Dialog.Title className="mt-1 font-display text-[28px] leading-tight text-ink">
                    {story.title}
                  </Dialog.Title>
                </div>
                <Dialog.Close
                  aria-label={storyUi.backToStory}
                  className="-mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  <X aria-hidden className="size-5" strokeWidth={1.75} />
                </Dialog.Close>
              </header>
              <div className="px-5 py-8 md:overflow-y-auto md:px-8">
                <FullStory story={story} headingAs="h3" />
                <Dialog.Close className="label-mono mt-10 inline-flex min-h-11 items-center rounded-full border border-line px-4 text-ink transition-colors hover:border-ink">
                  {storyUi.backToStory}
                </Dialog.Close>
              </div>
            </m.div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
