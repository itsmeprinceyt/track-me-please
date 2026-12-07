const glass =
  "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-2xl " +
  "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_30px_80px_-40px_rgba(0,0,0,0.95)]";

export default function Home() {
  return (
    <main className="relative flex h-dvh w-full flex-col gap-3 overflow-hidden p-3 sm:p-4 lg:gap-4 lg:p-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-88 w-176 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,204,154,0.38),rgba(255,168,98,0.14)_45%,transparent_70%)] blur-[70px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-14%,rgba(255,213,172,0.12),transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.14] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>

      <header className="flex h-12 shrink-0 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/4 px-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10),0_20px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:h-14 sm:px-4">
        <p className="truncate pl-1 text-[13px] font-semibold tracking-tight text-white sm:text-[14px]">
          Track Me Please
        </p>

        <button className="shrink-0 cursor-pointer rounded-xl bg-white px-4 py-2 text-[12px] font-semibold text-black shadow-[0_8px_24px_-10px_rgba(255,255,255,0.7)] transition hover:bg-zinc-100 active:scale-[0.98]">
          Login
        </button>
      </header>

      <div
        className={
          glass +
          " flex min-h-0 flex-1 flex-col justify-center p-6 sm:p-8 lg:p-10"
        }
      >
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-white/40 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,transparent_18%,rgba(255,255,255,0.055)_38%,rgba(255,255,255,0.015)_48%,transparent_60%)]" />
        <div className="mx-auto min-h-0 w-full max-w-2xl text-center">
          <h1 className="text-balance text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[4rem] lg:text-[5.5rem]">
            <span className="bg-linear-to-b from-white via-white to-white/60 bg-clip-text text-transparent">
              Track Me Please
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-[13px] leading-relaxed text-white/45 lg:mt-5 lg:text-[14px]">
            One quiet home for everything you build. Follow the modules in
            flight, the features taking shape, and the timeline of projects you
            have already shipped.
          </p>
        </div>
      </div>
    </main>
  );
}
