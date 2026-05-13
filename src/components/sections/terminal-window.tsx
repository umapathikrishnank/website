"use client";

import { useEffect, useState, useRef } from "react";

const terminalLines = [
  { type: "prompt", text: "whoami" },
  { type: "output", text: "umapathi-krishnan" },
  { type: "blank", text: "" },
  { type: "prompt", text: "cat ./tech-stack.json" },
  { type: "output-json", text: `{
  "languages": ["TypeScript", "Python", "Go"],
  "frontend": ["Next.js", "React", "Tailwind"],
  "backend": ["Node.js", "PostgreSQL", "Redis"],
  "cloud": ["AWS", "Docker", "Kubernetes"],
  "status": { "open_to_work": true }
}` },
  { type: "blank", text: "" },
  { type: "prompt", text: "git log --oneline -3" },
  { type: "output-git", text: "a1b2c3d feat: shipped 50k users to production ✓" },
  { type: "output-git", text: "d4e5f6g perf: reduced API latency by 40% 🚀" },
  { type: "output-git", text: "g7h8i9j build: automated 200+ manual workflows ⚡" },
  { type: "blank", text: "" },
  { type: "prompt", text: "echo $READY_TO_BUILD" },
  { type: "output-accent", text: "absolutely." },
];

function TerminalLine({ line }: { line: (typeof terminalLines)[0] }) {
  if (line.type === "blank") return <div className="h-2" />;

  if (line.type === "prompt") {
    return (
      <div className="flex items-start gap-2">
        <span className="shrink-0 text-[oklch(0.71_0.18_195)]">❯</span>
        <span className="text-[oklch(0.93_0_0)]">{line.text}</span>
      </div>
    );
  }

  if (line.type === "output-json") {
    return (
      <pre className="pl-4 text-[oklch(0.75_0.18_145)] text-xs leading-relaxed whitespace-pre-wrap">
        {line.text}
      </pre>
    );
  }

  if (line.type === "output-git") {
    const [hash, ...rest] = line.text.split(" ");
    return (
      <div className="pl-4 text-xs">
        <span className="text-[oklch(0.63_0.22_278)]">{hash} </span>
        <span className="text-[oklch(0.62_0_0)]">{rest.join(" ")}</span>
      </div>
    );
  }

  if (line.type === "output-accent") {
    return (
      <div className="pl-4 text-[oklch(0.71_0.18_195)] font-semibold">{line.text}</div>
    );
  }

  return <div className="pl-4 text-[oklch(0.62_0_0)] text-sm">{line.text}</div>;
}

export function TerminalWindow() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [isComplete, setIsComplete] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const delays = terminalLines.map((_, i) => i * 180);

    delays.forEach((delay, i) => {
      timeoutRef.current = setTimeout(() => {
        setVisibleLines(i + 1);
        if (i === terminalLines.length - 1) setIsComplete(true);
      }, delay);
    });

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="w-full max-w-lg rounded-2xl border border-[oklch(1_0_0/8%)] bg-[oklch(0.11_0_0)] shadow-2xl overflow-hidden">
      {/* Traffic lights */}
      <div className="flex items-center gap-2 border-b border-[oklch(1_0_0/6%)] px-4 py-3">
        <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <div className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-4 text-xs text-[oklch(0.50_0_0)] font-mono">
          portfolio ~ zsh
        </span>
      </div>

      {/* Terminal body */}
      <div className="p-5 font-mono text-sm leading-relaxed min-h-[300px]">
        {terminalLines.slice(0, visibleLines).map((line, i) => (
          <TerminalLine key={i} line={line} />
        ))}
        {!isComplete && (
          <div className="flex items-center gap-2">
            <span className="text-[oklch(0.71_0.18_195)]">❯</span>
            <span className="terminal-cursor" />
          </div>
        )}
        {isComplete && (
          <div className="flex items-center gap-2">
            <span className="text-[oklch(0.71_0.18_195)]">❯</span>
            <span className="terminal-cursor" />
          </div>
        )}
      </div>
    </div>
  );
}
