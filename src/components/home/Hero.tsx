import { site } from "@/data/site";
import { HeroLetters } from "@/components/home/HeroLetters";
import { HeroActions } from "@/components/home/HeroActions";
import { Container } from "@/components/ui/Container";
import styles from "./HeroLetters.module.css";

export function Hero() {
  return (
    <section id="hero" className={`${styles.surface} scroll-target flex min-h-svh flex-col pt-[52px]`}>
      <HeroLetters>
        <p className="max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          I build thoughtful web applications and playful browser experiences, with a focus on clear interfaces and reliable systems.
        </p>
        <HeroActions />
      </HeroLetters>
      <Container><p className="hero-in relative z-10 flex items-center justify-between border-t border-ink/10 py-4 text-xs text-muted"><span>{site.location} · {site.timezone}</span><span className="font-mono">scroll to inspect ↓</span></p></Container>
    </section>
  );
}
