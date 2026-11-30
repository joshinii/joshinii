"use client";

import { useEffect } from "react";
import { work, WorkItem } from "@/content/profile";

interface ProjectDetailPanelProps {
  projectId: string | null;
  onClose: () => void;
}

export default function ProjectDetailPanel({ projectId, onClose }: ProjectDetailPanelProps) {
  const project = projectId ? work.find((p) => p.id === projectId.replace("project-", "")) : null;

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (projectId) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [projectId, onClose]);

  if (!projectId || !project) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-screen w-full max-w-md bg-paper shadow-2xl z-50 border-l border-rule overflow-y-auto">
        <div className="sticky top-0 bg-paper/95 backdrop-blur border-b border-rule px-6 py-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-medium text-ink truncate">{project.title}</h2>
          <button
            onClick={onClose}
            className="text-ink-muted hover:text-accent transition-colors p-1"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Organization & Role */}
          {project.org && (
            <div>
              <p className="label text-ink-faint mb-1">Organization</p>
              <p className="text-ink font-medium">
                {project.org}
                {project.role && ` · ${project.role}`}
              </p>
            </div>
          )}

          {/* Dates */}
          <div>
            <p className="label text-ink-faint mb-1">Timeline</p>
            <p className="text-ink">
              {project.start} → {project.end}
            </p>
          </div>

          {/* Result/Metric */}
          {project.result && (
            <div className="border-l-2 border-accent pl-4">
              <p className="font-mono text-lg font-semibold text-accent">{project.result.value}</p>
              <p className="label text-ink-muted">{project.result.label}</p>
            </div>
          )}

          {/* Headline */}
          {project.headline && (
            <div>
              <p className="label text-ink-faint mb-2">Summary</p>
              <p className="text-sm text-ink leading-relaxed">{project.headline}</p>
            </div>
          )}

          {/* Details */}
          {project.detail.length > 0 && (
            <div>
              <p className="label text-ink-faint mb-3">Details</p>
              <ul className="space-y-2">
                {project.detail.map((detail, idx) => (
                  <li key={idx} className="text-sm text-ink-muted leading-relaxed flex gap-3">
                    <span className="text-accent mt-1">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          {project.tech.length > 0 && (
            <div>
              <p className="label text-ink-faint mb-3">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="label px-3 py-1 bg-surface border border-rule rounded text-xs text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Topics/Tags */}
          {project.topics.length > 0 && (
            <div>
              <p className="label text-ink-faint mb-3">Topics</p>
              <div className="flex flex-wrap gap-2">
                {project.topics.map((topic) => (
                  <span key={topic} className="label px-2 py-1 bg-accent-soft text-accent text-xs rounded">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          {project.links && project.links.length > 0 && (
            <div className="border-t border-rule pt-4">
              <p className="label text-ink-faint mb-3">Links</p>
              <ul className="space-y-2">
                {project.links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label text-accent hover:underline break-all"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
