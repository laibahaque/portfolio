"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, FileCode2, Files, Search, X } from "lucide-react";
import { getLenis } from "@/lib/motion/lenisStore";
import { ideFiles, type IdeFileId } from "@/data/ideFiles";
import { getFeaturedProjects, type Project } from "@/data/projects";
import styles from "./FeaturedEditorBackdrop.module.css";

type Tool = "explorer" | "search";

function tokenClass(token: string) {
  if (token.startsWith("//")) return styles.comment;
  if (token.startsWith('"') || token.startsWith("'")) return styles.string;
  if (token.startsWith("<")) return styles.tag;
  if (/^\d+$/.test(token)) return styles.number;
  return styles.keyword;
}

function isCodeToken(token: string) {
  return token.startsWith("//") || token.startsWith('"') || token.startsWith("'") || token.startsWith("<") || /^\d+$/.test(token) || /^(import|export|default|const|function|return|from|as|new|async|await|type)$/.test(token);
}

const featuredProjects = getFeaturedProjects();

function HighlightedCode({ lines }: { lines: string[] }) {
  const pattern = /(\/\/.*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|<\/?[\w.-]+[^>]*>|\b(?:import|export|default|const|function|return|from|as|new|async|await|type)\b|\b\d+\b)/g;

  return (
    <pre className={styles.code} aria-label="Syntax highlighted code preview">
      {lines.map((line, index) => {
        const parts = line.split(pattern).filter((part) => part !== "");
        return (
          <span className={styles.codeLine} key={`${index}-${line}`}>
            <i aria-hidden="true">{String(index + 1).padStart(2, "0")}</i>
            <code>{parts.map((part, partIndex) => isCodeToken(part)
              ? <b className={tokenClass(part)} key={`${partIndex}-${part}`}>{part}</b>
              : <span key={`${partIndex}-${part}`}>{part}</span>)}</code>
          </span>
        );
      })}
    </pre>
  );
}

function projectLines(project: Project) {
  return [
    `export const ${project.slug.replaceAll("-", "_")} = {`,
    `  title: "${project.title}",`,
    `  category: "${project.category}",`,
    `  role: "${project.role}",`,
    `  stack: [${project.stack.map((item) => `"${item}"`).join(", ")}],`,
    `  outcome: "${project.outcome}",`,
    "};",
  ];
}

export function FeaturedEditorBackdrop() {
  const projects = featuredProjects;
  const [activeFile, setActiveFile] = useState<IdeFileId>("home");
  const [activeProject, setActiveProject] = useState(projects[0]?.slug ?? "");
  const [tool, setTool] = useState<Tool>("explorer");
  const [query, setQuery] = useState("");
  const [mobileExplorerOpen, setMobileExplorerOpen] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState({ app: true, data: true, work: true });
  const file = ideFiles.find((item) => item.id === activeFile) ?? ideFiles[0];
  const selectedProject = projects.find((item) => item.slug === activeProject) ?? projects[0];
  const codeLines = activeFile === "projects" && selectedProject ? projectLines(selectedProject) : file.source(selectedProject);

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return { files: ideFiles, projects };
    return {
      files: ideFiles.filter((item) => `${item.fileName} ${item.label} ${item.summary}`.toLowerCase().includes(needle)),
      projects: projects.filter((item) => `${item.title} ${item.slug} ${item.stack.join(" ")}`.toLowerCase().includes(needle)),
    };
  }, [projects, query]);

  useEffect(() => {
    let frame = 0;
    let previous = "home";
    const sections = ideFiles.flatMap((item) => {
      const element = document.getElementById(item.sectionId);
      return element ? [{ id: item.id, element }] : [];
    });

    function update() {
      frame = 0;
      const marker = Math.min(window.innerHeight * 0.48, 390);
      const passed = sections.filter(({ element }) => element.getBoundingClientRect().top <= marker);
      const next = passed.at(-1)?.id ?? "home";
      if (next === previous) return;
      previous = next;
      setActiveFile(next as IdeFileId);
      window.dispatchEvent(new CustomEvent("portfolio:section-active", { detail: next }));
    }
    function schedule() { if (!frame) frame = window.requestAnimationFrame(update); }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    function syncProject(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      const slug = typeof event.detail === "string" ? event.detail : projects[0]?.slug;
      if (slug && projects.some((project) => project.slug === slug)) setActiveProject(slug);
      if (typeof event.detail === "string") setActiveFile("projects");
    }
    window.addEventListener("portfolio:project-select", syncProject);
    return () => window.removeEventListener("portfolio:project-select", syncProject);
  }, [projects]);

  useEffect(() => {
    function openExplorer() {
      setTool("explorer");
      setMobileExplorerOpen(true);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileExplorerOpen(false);
    }
    window.addEventListener("portfolio:explorer-open", openExplorer);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("portfolio:explorer-open", openExplorer);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function selectFile(id: IdeFileId) {
    const selected = ideFiles.find((item) => item.id === id);
    if (!selected) return;
    setActiveFile(id);
    setMobileExplorerOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:section-active", { detail: id }));
    const section = document.getElementById(selected.sectionId);
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(section, { immediate: reduced, duration: 0.9, offset: -80 });
    else section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  function selectProject(project: Project) {
    setActiveProject(project.slug);
    setActiveFile("projects");
    setTool("explorer");
    setMobileExplorerOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:project-select", { detail: project.slug }));
    const section = document.getElementById("projects");
    if (section) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(section, { immediate: reduced, duration: 0.9, offset: -80 });
      else section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }

  function toggleFolder(folder: keyof typeof expandedFolders) {
    setExpandedFolders((current) => ({ ...current, [folder]: !current[folder] }));
  }

  return (
    <>
      <div className={styles.editor}>
        <div className={styles.codePane}>
          <HighlightedCode lines={codeLines} />
        </div>
      </div>

      <div className={styles.activity} aria-label="Workspace tools">
        <button type="button" aria-label="Open file explorer" aria-pressed={tool === "explorer"} onClick={() => { setTool("explorer"); setMobileExplorerOpen((open) => !open); }}>
          <Files size={18} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Search files and projects" aria-pressed={tool === "search"} onClick={() => { setTool("search"); setMobileExplorerOpen(true); }}>
          <Search size={18} aria-hidden="true" />
        </button>
      </div>

      <aside className={`${styles.explorer} ${mobileExplorerOpen ? styles.explorerOpen : ""}`} aria-label={tool === "search" ? "Search files and projects" : "Portfolio file explorer"} aria-hidden={!mobileExplorerOpen} inert={!mobileExplorerOpen}>
        <div className={styles.explorerHeader}>
          <span>{tool === "search" ? "Search" : "Explorer"}</span>
          <button type="button" className={styles.closeExplorer} aria-label="Close file explorer" onClick={() => setMobileExplorerOpen(false)}><X size={15} aria-hidden="true" /></button>
        </div>
        {tool === "search" ? (
          <label className={styles.searchBox}>
            <Search size={13} aria-hidden="true" />
            <input value={query} onChange={(event) => { setQuery(event.target.value); setExpandedFolders({ app: true, data: true, work: true }); }} placeholder="Find a file or project" aria-label="Find a file or project" />
          </label>
        ) : null}
        <div className={styles.fileGroup}>
          <button type="button" className={styles.folderName} aria-expanded={expandedFolders.app} onClick={() => toggleFolder("app")}>
            {expandedFolders.app ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />} app
          </button>
          {expandedFolders.app ? matches.files.filter((item) => item.folder === "src / app").map((item) => (
            <button key={item.id} type="button" className={styles.fileRow} data-active={activeFile === item.id} onClick={() => selectFile(item.id)}>
              <FileCode2 size={14} aria-hidden="true" /><span>{item.fileName}</span>
            </button>
          )) : null}
        </div>
        <div className={styles.fileGroup}>
          <button type="button" className={styles.folderName} aria-expanded={expandedFolders.data} onClick={() => toggleFolder("data")}>
            {expandedFolders.data ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />} data
          </button>
          {expandedFolders.data ? matches.files.filter((item) => item.folder === "src / data").map((item) => (
            <button key={item.id} type="button" className={styles.fileRow} data-active={activeFile === item.id} onClick={() => selectFile(item.id)}>
              <FileCode2 size={14} aria-hidden="true" /><span>{item.fileName}</span>
            </button>
          )) : null}
        </div>
        <div className={styles.fileGroup}>
          <button type="button" className={styles.folderName} aria-expanded={expandedFolders.work} onClick={() => toggleFolder("work")}>
            {expandedFolders.work ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />} projects
          </button>
          {expandedFolders.work ? matches.projects.map((project) => (
            <button key={project.slug} type="button" className={styles.projectRow} data-active={activeProject === project.slug} onClick={() => selectProject(project)}>
              <FileCode2 size={13} aria-hidden="true" /><span>{project.slug}.tsx</span>
            </button>
          )) : null}
          {matches.files.length === 0 && matches.projects.length === 0 ? <p className={styles.empty}>No matching files.</p> : null}
        </div>
      </aside>

      <div className={styles.tabBar} role="tablist" aria-label="Open section files">
        {ideFiles.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={activeFile === item.id} className={styles.tab} data-active={activeFile === item.id} onClick={() => selectFile(item.id)}>
            <FileCode2 size={14} aria-hidden="true" /><span>{item.fileName}</span>
          </button>
        ))}
      </div>

      <aside className={styles.contextPanel} data-visible={activeFile !== "home"} aria-hidden={activeFile === "home"} aria-label="Current editor section">
        <div className={styles.contextLabel}><FileCode2 size={13} aria-hidden="true" /> {file.fileName}</div>
        <h2>{file.label}</h2>
        <p>{file.summary}</p>
        {activeFile === "projects" && selectedProject ? <p className={styles.projectState}><b>Selected project</b>{selectedProject.title}<span>{selectedProject.stack.slice(0, 3).join(" · ")}</span></p> : null}
      </aside>
    </>
  );
}
