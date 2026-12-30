import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const layers = [
  {
    id: "frontend",
    label: "01 / Interface",
    title: "Frontend",
    summary: "Browser interfaces and interactive experiences.",
    items: ["JavaScript", "HTML5", "CSS3", "React", "Three.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "backend",
    label: "02 / Application",
    title: "Backend",
    summary: "Application logic, APIs, and data stores.",
    items: ["Node.js", "Express", "Java", "Python", "AI agents", "PostgreSQL", "MySQL", "MongoDB", "Firebase", "SQL"],
  },
  {
    id: "infra-tooling",
    label: "03 / Workflow",
    title: "Infra / Tooling",
    summary: "Source control, editors, and engineering foundations.",
    items: ["Git", "GitHub", "VS Code", "Cursor", "Eclipse", "NetBeans", "C++", "OOP", "Database systems", "Computer networking"],
  },
];

export function SkillsPreview() {
  return (
    <section id="skills" className="scroll-target py-20 md:py-28" aria-labelledby="skills-heading">
      <Container>
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading index="05" eyebrow="Skills & stack" title="A practical stack, grouped by layer." />
          <Link href="/about#expertise" className="link-underline text-sm">
            Full skill list
          </Link>
        </div>
        <div data-reveal-group className="mt-12 grid gap-8 md:grid-cols-3">
          {layers.map((layer) => (
            <article key={layer.id} data-reveal-item className="border-t border-ink/20 pt-5">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-oxide">{layer.label}</p>
              <h3 id={layer.id === "frontend" ? "skills-heading" : undefined} className="mt-4 text-2xl tracking-[-0.03em]">
                {layer.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{layer.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${layer.title} technologies`}>
                {layer.items.map((item) => <li key={item} className="border border-ink/15 px-2.5 py-1 text-sm text-ink-soft">{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
