import Image from "next/image";
import { PageIntro } from "../_components/SiteShell";
import { galleryImages } from "../_lib/content";

export default function Gallery() {
  return (
    <>
      <PageIntro
        eyebrow="Gallery"
        title="Candid frames, wedding rituals, outdoor portraits, and kids milestones."
        description="A sample of the visual stories LVR creates for Indian families across weddings, birthdays, pre-wedding sessions, and private events."
      />
      <section className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item) => (
            <article key={item.title} className="group overflow-hidden bg-white shadow-sm ring-1 ring-orange-100">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d97706]">
                  {item.category}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-[#321615]">{item.title}</h2>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
