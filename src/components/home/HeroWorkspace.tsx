"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Braces, Command, Grip, MapPin, Minus, Square, X } from "lucide-react";
import { site } from "@/data/site";
import styles from "./HeroWorkspace.module.css";

type Entry = { command: string; output: string };

function runCommand(value: string) {
  const command = value.trim().toLowerCase();
  const responses: Record<string, string> = {
    help: "Available: whoami · stack · projects · contact · clear",
    whoami: `${site.fullName} — ${site.role} at ${site.company}. Based in ${site.location}.`,
    stack: "JavaScript · React · Node.js · Python · Java · PostgreSQL · Git",
    projects: "Three projects are featured. Open projects.tsx in the Explorer to browse them.",
    contact: site.email,
  };
  return responses[command] ?? `Command not found: ${value}. Type help to see available commands.`;
}

export function HeroWorkspace() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [entries, setEntries] = useState<Entry[]>([{ command: "help", output: runCommand("help") }]);
  const [value, setValue] = useState("");
  const input = useRef<HTMLInputElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = value.trim();
    if (!command) return;
    if (command.toLowerCase() === "clear") setEntries([]);
    else setEntries((current) => [...current.slice(-3), { command, output: runCommand(command) }]);
    setValue("");
  }

  function keyboardMove(event: KeyboardEvent<HTMLElement>) {
    const directions: Record<string, [number, number]> = {
      ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12],
    };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    setOffset((current) => ({ x: current.x + direction[0], y: current.y + direction[1] }));
  }

  return (
    <div className={styles.workspace}>
      <motion.article
        className={styles.idCard}
        drag
        dragMomentum={false}
        dragConstraints={{ left: -32, right: 32, top: -28, bottom: 28 }}
        animate={offset}
        onKeyDown={keyboardMove}
        tabIndex={0}
        aria-label="Draggable developer ID card. Use arrow keys to move it."
      >
        <div className={styles.idChrome}><span><Grip size={13} aria-hidden="true" /> developer.id</span><span className={styles.windowActions} aria-hidden="true"><Minus size={12} /><Square size={10} /><X size={12} /></span></div>
        <div className={styles.idBody}>
          <div className={styles.avatar} aria-hidden="true">LH<span>01</span></div>
          <div className={styles.identity}>
            <p className={styles.kicker}>PORTFOLIO / PROFILE</p>
            <h2>{site.name}</h2>
            <p>{site.role}</p>
          </div>
        </div>
        <div className={styles.idMeta}><span><MapPin size={13} aria-hidden="true" /> {site.location}</span><span className={styles.status}><i /> available</span></div>
        <div className={styles.cardRule} />
        <p className={styles.cardNote}>Building playful interfaces and reliable systems.</p>
      </motion.article>

      <section className={styles.terminal} aria-label="Interactive portfolio terminal">
        <div className={styles.terminalTop}>
          <span><Command size={13} aria-hidden="true" /> portfolio — zsh</span>
          <span className={styles.terminalDots}><i /><i /><i /></span>
        </div>
        <div className={styles.terminalBody} onClick={() => input.current?.focus()}>
          <p className={styles.terminalPath}>~/laiba-portfolio <span>main</span></p>
          <div className={styles.output} aria-live="polite" aria-atomic="false">
            {entries.map((entry, index) => (
              <div className={styles.entry} key={`${entry.command}-${index}`}>
                <p><b>$</b> {entry.command}</p>
                <p className={styles.response}>{entry.command.toLowerCase() === "contact" ? <a href={`mailto:${site.email}`}>{entry.output} <ArrowUpRight size={12} aria-hidden="true" /></a> : entry.output}</p>
              </div>
            ))}
          </div>
          <form className={styles.prompt} onSubmit={submit}>
            <label htmlFor="hero-terminal-input"><b>$</b><span className="sr-only">Terminal command</span></label>
            <input ref={input} id="hero-terminal-input" value={value} onChange={(event) => setValue(event.target.value)} placeholder="try: whoami" autoComplete="off" spellCheck={false} />
            <button type="submit" aria-label="Run command"><Braces size={14} aria-hidden="true" /></button>
          </form>
        </div>
        <div className={styles.terminalFooter}><span>UTF-8</span><span>interactive shell</span></div>
      </section>
    </div>
  );
}
