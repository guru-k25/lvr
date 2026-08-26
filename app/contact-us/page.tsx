import { PageIntro } from "../_components/SiteShell";

export default function ContactUs() {
  return (
    <>
      <PageIntro
        eyebrow="Contact Us"
        title="Check availability for your date."
        description="Share the event type, city, dates, rituals, and the photography or event support you need. LVR will respond with package options and next steps."
      />
      <section className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-[#321615] p-8 text-white">
            <h2 className="text-2xl font-semibold">Contact Details</h2>
            <div className="mt-8 space-y-6 text-orange-50/85">
              <p>
                <span className="block text-sm uppercase tracking-[0.2em] text-orange-200/60">
                  Email
                </span>
                hello@lvrevents.com
              </p>
              <p>
                <span className="block text-sm uppercase tracking-[0.2em] text-orange-200/60">
                  Phone
                </span>
                +91 98765 43210
              </p>
              <p>
                <span className="block text-sm uppercase tracking-[0.2em] text-orange-200/60">
                  Studio
                </span>
                Hyderabad, India
              </p>
            </div>
          </div>
          <form className="grid gap-5 bg-white p-6 shadow-sm ring-1 ring-orange-100 sm:p-8">
            <label className="grid gap-2 text-sm font-semibold text-[#321615]">
              Name
              <input className="border border-orange-200 px-4 py-3 font-normal outline-none focus:border-[#d97706]" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[#321615]">
              Email
              <input
                type="email"
                className="border border-orange-200 px-4 py-3 font-normal outline-none focus:border-[#d97706]"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[#321615]">
              Shoot Type
              <select className="border border-orange-200 px-4 py-3 font-normal outline-none focus:border-[#d97706]">
                <option>Candid Photography</option>
                <option>Wedding Photography</option>
                <option>Outdoor Photography</option>
                <option>Kids Photography</option>
                <option>Cinematic Wedding Film</option>
                <option>Event Management</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[#321615]">
              Message
              <textarea
                rows={6}
                className="resize-none border border-orange-200 px-4 py-3 font-normal outline-none focus:border-[#d97706]"
              />
            </label>
            <button
              type="submit"
              className="rounded-sm bg-[#d97706] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b45309]"
            >
              Send Booking Inquiry
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
