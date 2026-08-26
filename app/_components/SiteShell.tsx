import Link from "next/link";
import { navigation } from "../_lib/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-amber-900/10 bg-[#fff8ee]/92 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="LVR home">
          <span className="grid size-11 place-items-center rounded-sm bg-[#6d1f1b] text-lg font-semibold tracking-[0.18em] text-white shadow-sm">
            LVR
          </span>
          <span className="hidden text-sm font-semibold uppercase tracking-[0.22em] text-[#321615] sm:inline">
            Photos & Events
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#6d4b38] lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[#321615]">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact-us"
          className="rounded-sm bg-[#d97706] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#b45309]"
        >
          Book a Shoot
        </Link>
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t border-amber-900/10 px-5 py-3 text-sm font-medium text-[#6d4b38] lg:hidden">
        {navigation.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#321615] text-orange-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="mb-5 text-2xl font-semibold tracking-[0.18em]">LVR</div>
          <p className="max-w-md text-sm leading-7 text-orange-100/80">
            LVR is an Indian photography and event management studio capturing
            candid weddings, outdoor portraits, kids milestones, and family
            celebrations with color, emotion, and calm coordination.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-orange-200/60">
            Pages
          </h2>
          <div className="grid gap-3 text-sm">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-orange-50/85 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-orange-200/60">
            Contact
          </h2>
          <address className="space-y-3 text-sm not-italic text-orange-100/80">
            <p>hello@lvrevents.com</p>
            <p>+91 98765 43210</p>
            <p>Hyderabad, India</p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-orange-100/60">
        © 2026 LVR Photos & Events. All rights reserved.
      </div>
    </footer>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-[#fff8ee] px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#d97706]">
          {eyebrow}
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-[#321615] sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#6d4b38]">{description}</p>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[#d97706]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold leading-tight text-[#321615] sm:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-lg leading-8 text-[#6d4b38]">{description}</p> : null}
    </div>
  );
}
