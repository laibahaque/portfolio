import { site } from "@/data/site";
import { HeroLetters } from "@/components/home/HeroLetters";
import { HeroActions } from "@/components/home/HeroActions";
import { Container } from "@/components/ui/Container";
import styles from "./HeroLetters.module.css";
import { HeroEditorBackdrop } from "@/components/home/HeroEditorBackdrop";

export function Hero() {
  return (
    <section id="hero" className={`${styles.surface} scroll-target flex min-h-svh flex-col pt-20 md:pt-24`}>
      <HeroEditorBackdrop />
      <HeroLetters>
        <p className="mx-auto mt-5 max-w-2xl px-5 text-center text-base leading-relaxed text-ink-soft md:text-xl">
          I build web applications from the interface to the database, with a focus on clear experiences and reliable
          systems.
        </p>
        <HeroActions />
      </HeroLetters>
      <Container>
        <p className="hero-in py-6 text-sm text-muted">{site.location}</p>
      </Container>
    </section>
  );
}
