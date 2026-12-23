"use client";

import { ArrowUpRight } from "lucide-react";
import type { MouseEvent } from "react";
import { getLenis } from "@/lib/motion/lenisStore";

function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const hash = event.currentTarget.hash;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  event.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(target, { immediate: reduced, duration: 1.1 });
  else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);
}

export function HeroActions() {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-3 px-5">
      <a href="#projects" onClick={scrollToSection} className="btn bg-ink text-sm normal-case tracking-normal text-bone hover:bg-oxide">
        Explore My Work <ArrowUpRight aria-hidden="true" size={17} />
      </a>
      <a href="#contact" onClick={scrollToSection} className="btn border border-ink/25 bg-transparent text-sm normal-case tracking-normal text-ink hover:border-ink/50">
        Let&apos;s Connect <ArrowUpRight aria-hidden="true" size={17} />
      </a>
    </div>
  );
}
