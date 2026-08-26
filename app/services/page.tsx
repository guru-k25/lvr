import Link from "next/link";
import { PageIntro } from "../_components/SiteShell";
import { services } from "../_lib/content";

export default function Services() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Photography and event support for every family milestone."
        description="Book LVR for candid photography, traditional wedding coverage, outdoor shoots, kids sessions, cinematic films, and event coordination."
      />
      <section className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article key={service.title} className="bg-white p-7 shadow-sm ring-1 ring-orange-100">
              <p className="mb-8 text-sm font-semibold uppercase tracking-[0.22em] text-[#d97706]">
                0{index + 1}
              </p>
              <h2 className="text-2xl font-semibold text-[#321615]">{service.title}</h2>
              <p className="mt-4 leading-7 text-[#6d4b38]">{service.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-[#321615] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#ffd29a]">
              Packages
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold sm:text-5xl">
              Tell us the city, dates, rituals, and deliverables. We will shape the package.
            </h2>
          </div>
          <Link
            href="/contact-us"
            className="rounded-sm bg-[#d97706] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#b45309]"
          >
            Ask for Availability
          </Link>
        </div>
      </section>
    </>
  );
}
