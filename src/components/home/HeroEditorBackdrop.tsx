import { Files, Search, GitBranch, Play, PanelsTopLeft, Folder, FileText } from "lucide-react";
import styles from "./HeroLetters.module.css";

export function HeroEditorBackdrop() {
  return (
    <div className={styles.editorBackdrop} aria-hidden="true">
      <div className={styles.activityRail}>
        {[Files, Search, GitBranch, Play, PanelsTopLeft].map((Icon, index) => <Icon key={index} size={22} strokeWidth={1.5} />)}
      </div>
      <div className={styles.editorSidebar}>
        <strong>⌄ &nbsp; my-portfolio</strong>
        <span><Folder /> src</span>
        {['components', 'pages', 'lib', 'styles'].map((name) => <span className={styles.indented} key={name}><Folder /> {name}</span>)}
        {['App.tsx', 'main.tsx', '.gitignore', 'package.json', 'tsconfig.json', 'README.md'].map((name) => (
          <span className={styles.indented} key={name}><FileText /> {name}</span>
        ))}
      </div>
      <div className={styles.editorArea}>
        <pre className={styles.editorCode}>{` 1   export default function Home() {\n 2     return (\n 3       <section className="hero">\n 4         <h1>Laiba Haque</h1>\n 5       </section>\n 6     );\n 7   }`}</pre>
      </div>
    </div>
  );
}
