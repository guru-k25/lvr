import Image from "next/image";
import { PageIntro, SectionHeading } from "../_components/SiteShell";
import { stats } from "../_lib/content";

export default function AboutUs() {
  return (
    <>
      <PageIntro
        eyebrow="About Us"
        title="An Indian photography team built around emotion, timing, and trust."
        description="LVR started with candid wedding photography and grew into a full photos-and-events studio for families who want natural storytelling and reliable event support."
      />
      <section className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="relative aspect-[5/4] w-full overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1400&q=80"
              alt="Couple photographed outdoors during a wedding portrait session"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Our Approach"
              title="We photograph the story without taking over the day."
              description="Indian events move quickly: rituals overlap, families gather, and the best expressions appear for a second. Our team plans the schedule carefully, then works quietly so real moments stay real."
            />
            <p className="text-lg leading-8 text-[#6d4b38]">
              We cover weddings, engagements, pre-wedding shoots, baby showers,
              birthdays, naming ceremonies, house functions, and outdoor family
              portraits across India. When needed, our event team also handles
              vendors, decor, and on-ground coordination.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-t border-orange-200 pt-6">
              <p className="text-4xl font-semibold text-[#6d1f1b]">{stat.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-[#6d4b38]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
