import { InteractiveTilt3D } from "@/components/InteractiveTilt3D";
import { PageShell } from "@/components/PageShell";

export default function HomePage() {
  return (
    <PageShell>
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-16">
        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6 motion-safe:animate-secure-in">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-800 bg-slate-950/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-200 shadow-soft motion-safe:animate-hero-badge-float motion-reduce:animate-none">
              Welcome to Zerify
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300 shadow-[0_0_12px_rgb(125_211_252_/_0.85)] motion-reduce:animate-none" />
              Privacy-first KYC
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-slate-50 md:text-6xl">
              <span className="inline-block motion-safe:animate-secure-in-tight">Verify identity</span>{" "}
              <span className="block motion-safe:animate-secure-in-delay-1">
                <span className="block bg-gradient-to-r from-sky-300 via-slate-50 to-indigo-300 bg-clip-text text-transparent hero-gradient-text">
                  without revealing personal data.
                </span>
              </span>
            </h1>

            <div className="w-full max-w-xl space-y-6">
              <p className="motion-safe:animate-secure-in-delay-1 text-lg leading-8 text-slate-300">
                Zerify lets verifiers confirm eligibility (age, gender, address) using zero-knowledge proofs.
                Aadhaar QR processing stays in the browser. Only proof artifacts are shared.
              </p>

              <div className="motion-safe:animate-secure-in-delay-2 grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3">
                <a
                  href="/verifier"
                  className="btn-primary shimmer depth-card-hover flex min-h-[3.5rem] items-center justify-center rounded-2xl px-3 py-3 text-center text-sm font-semibold leading-snug text-slate-950 sm:px-4 sm:text-base"
                >
                  Login as Verifier
                </a>
                <a
                  href="/user/login"
                  className="depth-card-hover flex min-h-[3.5rem] items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/30 px-3 py-3 text-center text-sm font-semibold leading-snug text-slate-100 hover:border-sky-500/30 sm:px-4 sm:text-base"
                >
                  Login as User
                </a>
                <a
                  href="/user/register"
                  className="depth-card-hover flex min-h-[3.5rem] items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/30 px-3 py-3 text-center text-sm font-semibold leading-snug text-slate-100 hover:border-sky-500/30 sm:px-4 sm:text-base"
                >
                  Register as New User
                </a>
              </div>

              <div className="grid w-full gap-3 text-sm text-slate-200">
                <div className="motion-safe:animate-secure-in-tight motion-safe:delay-100 depth-card depth-card-hover flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/35 px-4 py-3">
                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-300/90 shadow-[0_0_10px_rgb(110_231_183_/_0.5)] motion-reduce:animate-none" />
                  Aadhaar data never leaves the browser
                </div>
                <div className="motion-safe:animate-secure-in-tight motion-safe:delay-200 depth-card depth-card-hover flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/35 px-4 py-3">
                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-sky-300/90 shadow-[0_0_10px_rgb(125_211_252_/_0.45)] motion-reduce:animate-none motion-safe:delay-300" />
                  Proofs generated with snarkjs (Groth16)
                </div>
                <div className="motion-safe:animate-secure-in-tight motion-safe:delay-300 depth-card depth-card-hover flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/35 px-4 py-3">
                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-indigo-300/90 shadow-[0_0_10px_rgb(129_140_248_/_0.45)] motion-reduce:animate-none motion-safe:delay-500" />
                  OTP login + Firebase-backed request inbox
                </div>
              </div>
            </div>
          </div>

          <InteractiveTilt3D
            className="h-fit motion-safe:animate-secure-in-delay-2 lg:justify-self-end lg:pl-6 xl:pl-12"
            maxTilt={13}
            scale={1.02}
          >
            <div className="gradient-border gradient-border-secure">
              <div className="card-glass depth-card rounded-[2rem] border border-slate-800/70 p-8 shadow-soft">
                <h2 className="text-xl font-semibold text-slate-50">Demo routes</h2>
                <div className="mt-4 grid gap-3 text-sm text-slate-300">
                  <a
                    className="depth-card-hover rounded-2xl border border-slate-800 bg-slate-950/30 px-4 py-3 transition-colors duration-200 hover:border-sky-400/40 hover:bg-slate-950/50"
                    href="/verifier"
                  >
                    <span className="font-semibold text-slate-100">/verifier</span> — create KYC requests
                  </a>
                  <a
                    className="depth-card-hover rounded-2xl border border-slate-800 bg-slate-950/30 px-4 py-3 transition-colors duration-200 hover:border-sky-400/40 hover:bg-slate-950/50"
                    href="/prover"
                  >
                    <span className="font-semibold text-slate-100">/prover</span> — pending requests (Firebase)
                  </a>
                  <a
                    className="depth-card-hover rounded-2xl border border-slate-800 bg-slate-950/30 px-4 py-3 transition-colors duration-200 hover:border-sky-400/40 hover:bg-slate-950/50"
                    href="/user/register"
                  >
                    <span className="font-semibold text-slate-100">/user/register</span> — register user (OTP)
                  </a>
                  <a
                    className="depth-card-hover rounded-2xl border border-slate-800 bg-slate-950/30 px-4 py-3 transition-colors duration-200 hover:border-sky-400/40 hover:bg-slate-950/50"
                    href="/user/login"
                  >
                    <span className="font-semibold text-slate-100">/user/login</span> — login user (OTP)
                  </a>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/30 px-4 py-3">
                    <span className="font-semibold text-slate-100">/kyc/&lt;request_id&gt;</span> — QR + local checks (ZK later)
                  </div>
                </div>

                <p className="mt-6 text-xs leading-6 text-slate-400">
                  This is a research MVP UI. KYC request links are opened from the prover dashboard (SMS optional later); ZK
                  circuits plug in when ready.
                </p>
              </div>
            </div>
          </InteractiveTilt3D>
        </section>
      </div>
    </PageShell>
  );
}
