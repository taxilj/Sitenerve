import { ArrowRight, Check, MessageCircle } from "lucide-react";

const whatsappMessage = encodeURIComponent(
  "Hi SiteNerve, I want to know more about the ₹25,000 7-Day Business Website package."
);

const packageIncludes = [
  "Up to 5 mobile-first pages",
  "WhatsApp enquiry button and contact form",
  "Basic SEO, speed and launch setup",
  "One focused revision round",
];

export function ConversionOffer() {
  return (
    <section
      id="website-offer"
      className="relative overflow-hidden bg-[#212121] px-5 py-14 text-white sm:px-[3.8vw] sm:py-20"
      aria-labelledby="website-offer-heading"
    >
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.35em] text-emerald-300">
            One clear offer
          </p>
          <h2
            id="website-offer-heading"
            className="max-w-4xl font-FoundersGrotesk text-[clamp(42px,7vw,88px)] uppercase leading-[0.9] tracking-tight"
          >
            Get a professional business website in 7 days.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Built for local businesses that need more enquiries, clearer credibility,
            and a website that works properly on a phone.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/15 bg-white p-6 text-[#212121] shadow-2xl sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
                7-Day Business Website
              </p>
              <p className="mt-3 text-4xl font-semibold tracking-tight">₹25,000</p>
              <p className="mt-1 text-sm text-slate-500">50% advance to start</p>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              December offer
            </span>
          </div>

          <ul className="mt-7 space-y-3 border-t border-slate-200 pt-6 text-sm text-slate-700">
            {packageIncludes.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href={`https://wa.me/919104980549?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Get your free project call
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#completed-work"
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-50"
          >
            See completed work
          </a>
        </div>
      </div>
    </section>
  );
}
