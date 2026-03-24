const GITHUB_URL = "https://github.com/Intellicrypt/Zerify";
const DOCS_URL =
  "https://sheer-music-793.notion.site/Zerify-Privacy-Preserving-KYC-System-32d3e6e210b080d1ac7bcb2e28cc5d60?pvs=73";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.463 2 11.97c0 4.404 2.865 8.14 6.839 9.458.5.092.682-.216.682-.48 0-.236-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.107 22 16.373 22 11.969 22 6.463 17.522 2 12 2z"
      />
    </svg>
  );
}

function DocsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M8 7h8M8 11h6" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-auto border-t border-slate-800/80 bg-slate-950/70 backdrop-blur-xl motion-safe:animate-secure-in-tight">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent motion-safe:animate-secure-shine motion-reduce:animate-none"
        aria-hidden
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div className="space-y-1">
          <p className="text-sm font-medium tracking-tight text-slate-200">
            Zerify
          </p>
          <p className="text-xs leading-relaxed text-slate-500">
            © 2026 Zerify. All Rights Reserved.{" "}
            <span className="text-slate-400">Intellicrypt</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:mr-1">
            Resources
          </span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-2xl border border-slate-800/90 bg-slate-900/40 px-4 py-2.5 text-sm font-medium text-slate-200 shadow-soft transition hover:border-sky-500/35 hover:bg-slate-900/70 hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/40 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            aria-label="Zerify on GitHub"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/80 text-slate-300 ring-1 ring-slate-700/80 transition group-hover:text-white group-hover:ring-sky-500/30">
              <GitHubIcon className="h-5 w-5" />
            </span>
            GitHub
          </a>
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-2xl border border-slate-800/90 bg-slate-900/40 px-4 py-2.5 text-sm font-medium text-slate-200 shadow-soft transition hover:border-indigo-400/35 hover:bg-slate-900/70 hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/40 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            aria-label="Zerify documentation on Notion"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/80 text-slate-300 ring-1 ring-slate-700/80 transition group-hover:text-white group-hover:ring-indigo-400/30">
              <DocsIcon className="h-5 w-5" />
            </span>
            Documentation
          </a>
        </div>
      </div>
    </footer>
  );
}
