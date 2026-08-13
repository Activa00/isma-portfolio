import Button from "./Button";
import { SITE } from "../content";

export default function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-28 sm:py-36">
      <div className="absolute inset-0 bg-ink-900" aria-hidden="true" />
      <div className="absolute inset-0 grid-backdrop opacity-50 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[130px]" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-3xl px-5 text-center sm:px-8">
        <p className="hero-stagger text-[11px] font-bold uppercase tracking-wide2 text-accent">Let's Work Together</p>
        <h2 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tighter text-white sm:text-6xl lg:text-[72px]">
          Ready to rank where <span className="text-accent">it counts?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-mist">
          Let's build an SEO strategy focused on visibility, qualified traffic, and measurable business growth.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={`mailto:${SITE.email}`} size="lg">
            Let's Talk
          </Button>
          <Button href="#case-studies" variant="secondary" size="lg">
            View My Work
          </Button>
        </div>

        <p className="mt-8 text-sm text-mist-dim">
          Email <a href={`mailto:${SITE.email}`} className="font-semibold text-white underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent">{SITE.email}</a>
        </p>
      </div>
    </section>
  );
}