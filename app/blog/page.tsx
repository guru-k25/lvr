import { PageIntro } from "../_components/SiteShell";
import { posts } from "../_lib/content";

export default function Blog() {
  return (
    <>
      <PageIntro
        eyebrow="Blog"
        title="Helpful notes before your wedding, shoot, or family event."
        description="Practical thinking from the LVR team on photo timelines, candid coverage, outdoor locations, kids sessions, and event preparation."
      />
      <section className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-5xl gap-6">
          {posts.map((post) => (
            <article key={post.title} className="grid gap-5 border-t border-orange-200 py-8 lg:grid-cols-[0.35fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d97706]">
                  {post.tag}
                </p>
                <p className="mt-3 text-sm text-[#8b6b55]">{post.date}</p>
              </div>
              <div>
                <h2 className="text-3xl font-semibold leading-tight text-[#321615]">{post.title}</h2>
                <p className="mt-4 text-lg leading-8 text-[#6d4b38]">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
