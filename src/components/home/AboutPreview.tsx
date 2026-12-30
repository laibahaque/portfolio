import Link from "next/link";
import { aboutMe } from "@/data/profile";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutPreview() {
  return (
    <section id="about" className="scroll-target py-20 md:py-28" aria-labelledby="about-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4" data-reveal>
            <SectionHeading index="03" eyebrow="About me" title="Who I am, and what I am building toward." titleClassName="" />
            <h2 id="about-heading" className="sr-only">
              About me
            </h2>
            <dl className="mt-10 grid gap-4 border-t border-ink/15 pt-5 text-sm">
              <div className="flex items-baseline justify-between gap-4"><dt className="text-muted">Role</dt><dd className="text-right text-ink-soft">{site.role}</dd></div>
              <div className="flex items-baseline justify-between gap-4"><dt className="text-muted">Based in</dt><dd className="text-right text-ink-soft">{site.location}</dd></div>
              <div className="flex items-baseline justify-between gap-4"><dt className="text-muted">Current focus</dt><dd className="text-right text-ink-soft">Web games & full-stack systems</dd></div>
            </dl>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-ink-soft lg:col-span-8" data-reveal>
            <p className="text-ink">{aboutMe.who}</p>
            <p>{aboutMe.csBackground}</p>
            <p>{aboutMe.professionalExperience}</p>
            <p>{aboutMe.lovesBuilding}</p>
            <p>{aboutMe.careerGoals}</p>
            <p>{aboutMe.personalTouch}</p>
            <Link href="/about" className="link-underline inline-block text-sm font-semibold uppercase tracking-[0.16em]">
              Full about page
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
