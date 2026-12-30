"use client";

import Link from "next/link";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectCover } from "@/components/work/ProjectCover";
import styles from "./FeaturedProjects.module.css";

type ProjectCard = { id: string; project: Project };

const shadowArc = [
  { x: 380, y: 72, rotate: 42 },
  { x: 405, y: 130, rotate: 55 },
  { x: 415, y: 188, rotate: 68 },
  { x: 405, y: 246, rotate: 80 },
];
const spring = { type: "spring" as const, stiffness: 260, damping: 24, mass: 0.8 };

export function ProjectFan({ projects }: { projects: Project[] }) {
  const fanRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [viewport, setViewport] = useState({ width: 735, height: 575 });
  const isOpen = hovering || pinned;
  const cards: ProjectCard[] = projects.map((project) => ({ id: project.slug, project }));
  const cardArc = cards.map((_, index) => {
    const progress = cards.length < 2 ? 0.5 : index / (cards.length - 1);
    return { x: 55 + progress * 265, y: -58 + progress * progress * 38, rotate: -10 + progress * 35 };
  });

  useEffect(() => {
    const node = fanRef.current;
    if (!node) return;
    const resize = () => {
      const rect = node.getBoundingClientRect();
      setViewport({ width: rect.width, height: rect.height });
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function syncProject(event: Event) {
      if (event instanceof CustomEvent && (typeof event.detail === "string" || event.detail === null)) setActive(event.detail);
    }
    window.addEventListener("portfolio:project-select", syncProject);
    return () => window.removeEventListener("portfolio:project-select", syncProject);
  }, []);

  function activate(slug: string | null) {
    setActive(slug);
    window.dispatchEvent(new CustomEvent("portfolio:project-select", { detail: slug }));
  }

  return (
    <div
      ref={fanRef}
      className={styles.fan}
      data-open={isOpen}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovering(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") { setHovering(false); setActive(null); } }}
      role="group"
      aria-label="Interactive featured project folder"
    >
      {shadowArc.map((position, index) => (
        <motion.div
          key={`shadow-${index}`}
          className={styles.shadowCard}
          aria-hidden="true"
          style={{ zIndex: 4 - index }}
          initial={false}
          animate={isOpen ? {
            x: position.x * viewport.width / 735,
            y: position.y * viewport.height / 575,
            rotate: position.rotate,
            opacity: 0.34 - index * 0.065,
          } : { x: 8 + index * 2, y: -45 - index * 2, rotate: -2 + index, opacity: 0.1 + index * 0.025 }}
          transition={reduceMotion ? { duration: 0 } : { ...spring, delay: isOpen ? (cards.length + index) * 0.04 : (shadowArc.length - 1 - index) * 0.04 }}
        />
      ))}

      {cards.map((card, index) => {
        const position = cardArc[index];
        const xScale = viewport.width / 735;
        const yScale = viewport.height / 575;
        const id = card.project.slug;
        const isActive = active === id;
        const cardMotion = {
          x: isOpen ? position.x * xScale : 4 + index * 2,
          y: isOpen ? position.y * yScale : -48 - index * 2,
          rotate: isOpen ? position.rotate : -4 + index * 1.2,
          scale: isOpen ? 1 : 0.88,
          opacity: 1,
        };
        const target = `/projects/${card.project.slug}`;

        return (
          <motion.div
            key={id}
            className={styles.deckCard}
            data-active={isActive}
            data-open={isOpen}
            style={{ zIndex: isActive ? 30 : 20 - index }}
            initial={false}
            animate={cardMotion}
            whileHover={reduceMotion ? undefined : { scale: 1.05, rotate: position.rotate * 0.35 }}
            transition={reduceMotion ? { duration: 0 } : { ...spring, delay: isOpen ? index * 0.04 : (cards.length - 1 - index) * 0.04 }}
            onMouseEnter={() => { setActive(id); activate(card.project.slug); }}
            onMouseLeave={() => {
              setActive(null);
              activate(null);
            }}
            onFocus={() => {
              setActive(id);
              activate(card.project.slug);
            }}
            onBlur={() => {
              setActive(null);
              activate(null);
            }}
          >
            <motion.div className={styles.cardLift} whileHover={reduceMotion ? undefined : { y: -12 }} transition={reduceMotion ? { duration: 0 } : spring}>
              <Link href={target} tabIndex={isOpen ? 0 : -1} className={styles.cardLink} aria-label={`${card.project.title} project. Open case study.`}>
                <div className={styles.cardArt}>
                  <ProjectCover variant={card.project.cover} />
                </div>
                <div className={styles.cardInfo}>
                  <span>{`${String(projects.indexOf(card.project) + 1).padStart(2, "0")} / ${card.project.category}`}</span>
                  <h3>{card.project.title}</h3>
                  <ArrowUpRight className={styles.cardArrow} size={15} aria-hidden="true" />
                </div>
              </Link>
            </motion.div>
          </motion.div>
        );
      })}

      <div className={styles.folderBack} aria-hidden="true" />
      <button
        type="button"
        className={styles.folderFlap}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close featured project folder" : "Open featured project folder"}
        onClick={() => setPinned((value) => !value)}
        onFocus={() => setPinned(true)}
      >
        <span className={styles.folderTab} />
        <span className={styles.folderLabel}><FolderOpen size={15} aria-hidden="true" /> Selected work <b>{projects.length}</b></span>
      </button>
      <span className={styles.folderCaption}>{projects.length} selected projects</span>
    </div>
  );
}
