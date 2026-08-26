import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./_components/Reveal";
import { SectionHeading } from "./_components/SiteShell";
import { galleryImages, posts, services, stats } from "./_lib/content";

export default function Home() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-116px)] overflow-hidden bg-[#321615] text-white">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1800&q=85"
          aria-label="Indian wedding ceremony and celebration video"
        >
          <source
            src="https://videos.pexels.com/video-files/3015491/3015491-hd_1920_1080_24fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#321615]/90 via-[#321615]/45 to-[#d97706]/15" />
        <div className="relative mx-auto flex min-h-[calc(100vh-116px)] max-w-7xl items-center px-5 py-20 sm:px-8">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-[#ffd29a]">
              LVR Photos & Events
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] sm:text-7xl lg:text-8xl">
              Indian celebrations captured as they truly feel.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-100 sm:text-xl">
              Candid wedding photography, outdoor portraits, kids milestones,
              cinematic films, and event coordination for families who want
              natural images and a smooth celebration.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className="rounded-sm bg-[#d97706] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#b45309]"
              >
                See Photography Services
              </Link>
              <Link
                href="/gallery"
                className="rounded-sm border border-white/50 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white hover:text-stone-950"
              >
                View Stories
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="bg-white px-5 py-12 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 80} className="h-full">
                <div className="h-full border-l border-orange-200 pl-5">
                  <p className="text-4xl font-semibold text-[#6d1f1b]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm uppercase tracking-[0.18em] text-[#6d4b38]">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="What We Capture"
              title="Photography and planning for weddings, families, and joyful Indian gatherings."
              description="From intimate rituals at home to destination weddings and birthday celebrations, LVR brings candid photographers, cinematographers, and event coordinators into one dependable team."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.slice(0, 3).map((service, index) => (
                <Reveal
                  key={service.title}
                  delay={index * 120}
                  className="h-full"
                >
                  <article className="h-full bg-white p-7 shadow-sm ring-1 ring-orange-100">
                    <h3 className="text-xl font-semibold text-[#321615]">
                      {service.title}
                    </h3>
                    <p className="mt-4 leading-7 text-[#6d4b38]">
                      {service.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-[#fde8cc] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <SectionHeading
              eyebrow="Selected Frames"
              title="Haldi laughter, mandap rituals, tiny hands, and golden-hour portraits."
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {galleryImages.slice(0, 3).map((item, index) => (
                <Reveal key={item.title} delay={index * 120}>
                  <Link
                    href="/gallery"
                    className="group block overflow-hidden bg-white"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d97706]">
                        {item.category}
                      </p>
                      <h3 className="mt-2 font-semibold text-[#321615]">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* <Reveal>
        <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Journal" title="Photography planning tips for Indian families." />
          <div className="grid gap-5 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.title} delay={index * 120} className="h-full">
                <article className="h-full border-t border-orange-200 pt-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d97706]">
                  {post.tag}
                </p>
                <h3 className="mt-4 text-2xl font-semibold leading-snug text-[#321615]">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm text-[#8b6b55]">{post.date}</p>
                <p className="mt-4 leading-7 text-[#6d4b38]">{post.excerpt}</p>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      </Reveal> */}
    </>
  );
}
