"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { SplashSequence } from "@/components/motion/SplashSequence";

const INTRO_DURATION = 6200;
const EXIT_DURATION = 950;

export function Splash() {
  const [phase, setPhase] = useState<"in" | "leave" | "done">("in");
  const timers = useRef<number[]>([]);
  const closing = useRef(false);
  const closeRef = useRef<() => void>(() => {});

  useEffect(() => {
    function clearTimers() {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    }

    function finish() {
      document.body.style.overflow = "";
      document.documentElement.dataset.splash = "done";
      window.dispatchEvent(new Event("splash:done"));
      setPhase("done");
    }

    function close() {
      if (closing.current) return;
      closing.current = true;
      clearTimers();
      document.documentElement.dataset.splash = "leaving";
      setPhase("leave");
      window.dispatchEvent(new Event("splash:handoff"));
      timers.current.push(window.setTimeout(finish, EXIT_DURATION));
    }

    closeRef.current = close;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.current.push(window.setTimeout(finish, 0));
    } else {
      document.body.style.overflow = "hidden";
      timers.current.push(window.setTimeout(close, INTRO_DURATION));
    }

    return () => {
      clearTimers();
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={phase === "leave" ? "splash splash-leave" : "splash"} style={phase === "leave" ? { animationDuration: `${EXIT_DURATION}ms` } : undefined} role="dialog" aria-modal="true" aria-label={`Portfolio introduction for ${site.fullName}`}>
      <div className="splash-rise" aria-hidden="true" />
      <SplashSequence />
      <button type="button" className="splash-skip" onClick={() => closeRef.current()}>Skip</button>
    </div>
  );
}
