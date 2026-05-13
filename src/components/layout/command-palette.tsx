"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import {
  User,
  Briefcase,
  Code2,
  FolderOpen,
  Mail,
  FileDown,
  BookOpen,
  Award,
  X,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/lib/data/profile";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const commands = [
  {
    group: "Navigate",
    items: [
      { icon: User, label: "About", action: () => scrollTo("#about") },
      { icon: Code2, label: "Skills", action: () => scrollTo("#skills") },
      { icon: Briefcase, label: "Experience", action: () => scrollTo("#experience") },
      { icon: FolderOpen, label: "Projects", action: () => scrollTo("#projects") },
      { icon: Award, label: "Certifications", action: () => scrollTo("#certifications") },
      { icon: BookOpen, label: "Blog", action: () => scrollTo("#blog") },
      { icon: Mail, label: "Contact", action: () => scrollTo("#contact") },
    ],
  },
  {
    group: "Links",
    items: [
      {
        icon: GitHubIcon,
        label: "GitHub",
        action: () => window.open(profile.socials.github, "_blank"),
      },
      {
        icon: LinkedInIcon,
        label: "LinkedIn",
        action: () => window.open(profile.socials.linkedin, "_blank"),
      },
      {
        icon: FileDown,
        label: "Download Resume",
        action: () => window.open(profile.resumeUrl, "_blank"),
      },
    ],
  },
];

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!open) setSearch("");
  }, [open]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [onClose]);

  const handleSelect = (action: () => void) => {
    action();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Command className="flex flex-col" shouldFilter>
                <div className="flex items-center border-b border-border px-4">
                  <Command.Input
                    value={search}
                    onValueChange={setSearch}
                    placeholder="Type a command or search..."
                    className="flex-1 bg-transparent py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                  <button
                    onClick={onClose}
                    className="ml-2 rounded-md p-1 text-muted-foreground hover:text-foreground"
                  >
                    <X size={16} />
                  </button>
                </div>

                <Command.List className="max-h-80 overflow-y-auto p-2">
                  <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
                    No results found.
                  </Command.Empty>

                  {commands.map((group) => (
                    <Command.Group
                      key={group.group}
                      heading={group.group}
                      className="[&>[cmdk-group-heading]]:px-2 [&>[cmdk-group-heading]]:py-1.5 [&>[cmdk-group-heading]]:text-xs [&>[cmdk-group-heading]]:font-medium [&>[cmdk-group-heading]]:text-muted-foreground"
                    >
                      {group.items.map((item) => (
                        <Command.Item
                          key={item.label}
                          value={item.label}
                          onSelect={() => handleSelect(item.action)}
                          className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-cyan"
                        >
                          <item.icon size={16} className="shrink-0 text-muted-foreground" />
                          {item.label}
                        </Command.Item>
                      ))}
                    </Command.Group>
                  ))}
                </Command.List>

                <div className="flex items-center gap-3 border-t border-border px-4 py-2">
                  <span className="text-xs text-muted-foreground">
                    <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-xs">
                      ↑↓
                    </kbd>{" "}
                    navigate
                  </span>
                  <span className="text-xs text-muted-foreground">
                    <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-xs">
                      ↵
                    </kbd>{" "}
                    select
                  </span>
                  <span className="text-xs text-muted-foreground">
                    <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-xs">
                      esc
                    </kbd>{" "}
                    close
                  </span>
                </div>
              </Command>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
