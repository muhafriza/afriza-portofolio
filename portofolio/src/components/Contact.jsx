import { ArrowUpRight, MessageCircle } from "lucide-react";
import PaletteDots from "./PaletteDots";

export default function Contact({ profile }) {
  const whatsappUrl = `https://wa.me/${profile.phone.replace(/[^0-9]/g, "")}`;

  return (
    <section
      id="kontak"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-[#064553] py-16 text-white transition-colors sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-16 lg:px-8">
        <div>
          <PaletteDots variant="contact" className="mb-5" />
          <h2
            id="contact-heading"
            className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Ada peluang atau ide menarik?
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">
            Saya terbuka untuk peluang kerja, magang, dan kolaborasi di bidang
            web maupun mobile.
          </p>
        </div>

        <div className="border-t border-white/20 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <p className="text-sm font-medium text-blue-100">Kirim email ke</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-flex min-h-11 max-w-full items-center gap-2 break-all text-lg font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-xl"
          >
            {profile.email}
            <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </a>

          <div className="mt-6 border-t border-white/20 pt-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-white transition-colors hover:text-blue-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Atau hubungi saya lewat WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
