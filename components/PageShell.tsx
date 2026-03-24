import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
  /** Extra classes on the outer `<main>` (e.g. flex utilities). */
  className?: string;
};

/**
 * Shared page chrome: animated surface, dual orbs, noise, grid, and floating nodes.
 */
export function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <main
      className={`surface-live relative min-h-screen overflow-hidden surface ${className}`.trim()}
    >
      <div
        className="pointer-events-none absolute -top-52 left-1/2 z-0 h-[520px] w-[980px] -translate-x-1/2 rounded-full glow-orb opacity-80 ambient-orb-drift"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-[-12%] z-0 h-[420px] w-[520px] rounded-full glow-orb opacity-50 ambient-orb-drift-secondary"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 z-0 noise" aria-hidden />
      <div
        className="secure-grid-overlay secure-grid-pan pointer-events-none absolute inset-0 z-0"
        aria-hidden
      />
      <div className="ambient-float-nodes pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <span className="float-node float-node-1" />
        <span className="float-node float-node-2" />
        <span className="float-node float-node-3" />
        <span className="float-node float-node-4" />
      </div>
      <div className="relative z-10">{children}</div>
    </main>
  );
}
