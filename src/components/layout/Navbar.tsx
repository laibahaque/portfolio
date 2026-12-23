"use client";

import { site, nav } from "@/data/site";
import { ChevronDown, FileCode2, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { useContactModal } from "@/components/contact/ContactModalProvider";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SoundMuteToggle } from "@/components/layout/SoundMuteToggle";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import styles from "./Navbar.module.css";

function isCurrent(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function Navbar() {
  const pathname = usePathname();
  const { open: openContact } = useContactModal();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenPath(null);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`site-header ${styles.header}`}>
      <Link href="/" aria-label={`${site.name}, home`} className={styles.logo}>
        Lh<span>.</span>
      </Link>
      <div className={styles.explorerTitle}>Explorer</div>
      <nav aria-label="Primary" className={styles.tabs}>
        {[["/", "Home"], ["/about", "About"], ["/projects", "Projects"]].map(([href, label]) => (
          <Link key={href} href={href} aria-current={isCurrent(pathname, href) ? "page" : undefined} className={styles.tab}>
            <FileCode2 size={16} aria-hidden="true" /> {label}
          </Link>
        ))}
        <button type="button" className={styles.tab} onClick={openContact}>
          <FileCode2 size={16} aria-hidden="true" /> Contact
        </button>
        <details className={styles.more}>
          <summary>More <ChevronDown size={14} aria-hidden="true" /></summary>
          <div className={styles.dropdown}>
            {nav.filter((item) => !["/about", "/projects"].includes(item.href)).map((item) => (
              <Link key={item.href} href={item.href} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>{item.label}</Link>
            ))}
          </div>
        </details>
      </nav>
      <div className={styles.controls}>
        <SoundMuteToggle />
        <ThemeToggle />
        <a href={site.resumePath} className={styles.resume} target="_blank" rel="noopener">Resume</a>
        <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls={panelId} onClick={() => setOpenPath(open ? null : pathname)}>
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <MobileMenu open={open} panelId={panelId} onClose={() => setOpenPath(null)} onContact={() => { setOpenPath(null); openContact(); }} />
    </header>
  );
}

export { Navbar as Header };
