"use client";

import dynamic from "next/dynamic";

interface D3CareerGraphProps {
  onSelectProject: (projectId: string | null) => void;
}

const GraphComponent = dynamic(() => import("./ForceGraphWrapper"), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center text-ink-muted">Loading graph...</div>,
});

export default function D3CareerGraph({ onSelectProject }: D3CareerGraphProps) {
  return (
    <div className="relative w-full border border-rule rounded bg-paper overflow-hidden" style={{ aspectRatio: "16/9", maxHeight: "600px" }}>
      <GraphComponent onSelectProject={onSelectProject} />
    </div>
  );
}
