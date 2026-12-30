import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { ProjectFan } from "@/components/home/ProjectFan";
import styles from "./FeaturedProjects.module.css";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section id="projects" className={`${styles.section} scroll-target`} aria-labelledby="featured-projects-heading">
      <div className={styles.canvas}>
        <div className={styles.canvasMeta}>
          <span>02 / Selected work</span>
          <span>Laiba Haque</span>
        </div>
        <svg className={styles.folderTrail} viewBox="0 0 520 420" preserveAspectRatio="none" aria-hidden="true">
          <path d="M112 4C217 16 287 72 304 166l49 240h-187c10-70-7-131-62-180C58 184 37 132 52 84 64 46 83 20 112 4Z" fill="var(--folder-trail-one)" />
          <path d="M159 28c93 12 155 61 172 143l42 227H225c7-67-11-121-61-168-42-39-61-85-48-128 9-33 24-57 43-74Z" fill="var(--folder-trail-two)" />
          <path d="M207 55c79 10 126 51 144 121l35 202H276c1-59-17-105-58-144-35-34-51-71-40-108 6-28 17-49 29-63Z" fill="var(--folder-trail-three)" />
        </svg>
        <ProjectFan projects={featured} />
        <div className={styles.headline}>
          <h2 id="featured-projects-heading">Featured<br />Projects</h2>
        </div>
        <Link href="/projects" className={styles.canvasHint}>View all projects <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
