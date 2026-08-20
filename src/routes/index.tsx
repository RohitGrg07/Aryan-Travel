import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Mountain,
  Phone,
  Mail,
  MapPin,
  Compass,
  CalendarDays,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

import { ImageCarousel, type Slide } from "@/components/ImageCarousel";
import { VideoGlimpses, type Glimpse } from "@/components/VideoGlimpses";
import { EnquiryDialog } from "@/components/EnquiryDialog";

import heroImg from "@/assets/hero-kanchenjunga.jpg";
import tsomgoImg from "@/assets/tsomgo.jpg";
import yumthangImg from "@/assets/yumthang.jpg";
import gangtokImg from "@/assets/gangtok.jpg";
import monasteryImg from "@/assets/monastery.jpg";
import silkrouteImg from "@/assets/silkroute.jpg";
import darjeelingImg from "@/assets/darjeeling.jpg";
import gurudongmarImg from "@/assets/gurudongmar.jpg";
import clipPeaks from "@/assets/clip-peaks.mp4.asset.json";
import clipLake from "@/assets/clip-lake.mp4.asset.json";
import clipMonastery from "@/assets/clip-monastery.mp4.asset.json";
import clipGurudongmar from "@/assets/clip-gurudongmar.mp4.asset.json";
import clipYumthang from "@/assets/clip-yumthang.mp4.asset.json";
import clipSilkroute from "@/assets/clip-silkroute.mp4.asset.json";
import logoMark from "@/assets/aryan-mark.png.asset.json";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aryan Tours & Travels | Sikkim & Darjeeling Tour Packages" },
      {
        name: "description",
        content:
          "Customised Sikkim holidays across Gangtok, Lachung, Lachen, Pelling and Darjeeling. Handpicked stays, permits handled, 24x7 on-trip support.",
      },
      { property: "og:title", content: "Aryan Tours & Travels | Sikkim Tour Packages" },
      {
        property: "og:description",
        content:
          "Handcrafted Himalayan journeys built around your dates, pace and people — Sikkim, Darjeeling and beyond.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const slides: Slide[] = [
  {
    src: gurudongmarImg,
    title: "Gurudongmar Lake",
    region: "North Sikkim · 17,800 ft",
    blurb: "A sacred blue mirror on the high plateau, best reached at first light from Lachen.",
  },
  {
    src: yumthangImg,
    title: "Yumthang Valley",
    region: "Valley of Flowers",
    blurb: "Rhododendrons flood the meadows between April and June, hot springs a short walk away.",
  },
  {
    src: tsomgoImg,
    title: "Tsomgo Lake",
    region: "East Sikkim · Silk Route",
    blurb: "Glacial water that changes colour with the season, an hour from Gangtok.",
  },
  {
    src: darjeelingImg,
    title: "Darjeeling Tea Country",
    region: "West Bengal",
    blurb: "Toy train mornings, sunrise at Tiger Hill and estates that run to the horizon.",
  },
  {
    src: silkrouteImg,
    title: "Old Silk Route",
    region: "Zuluk · Nathula",
    blurb: "Thirty-two hairpin bends climbing through cloud on the historic trade road.",
  },
];

const glimpses: Glimpse[] = [
  {
    url: clipPeaks.url,
    poster: heroImg,
    title: "Sunrise over Kanchenjunga",
    caption: "Glimpse 01",
  },
  { url: clipLake.url, poster: tsomgoImg, title: "Wind on Tsomgo", caption: "Glimpse 02" },
  {
    url: clipMonastery.url,
    poster: monasteryImg,
    title: "Morning at Rumtek",
    caption: "Glimpse 03",
  },
  {
    url: clipGurudongmar.url,
    poster: gurudongmarImg,
    title: "Stillness at Gurudongmar",
    caption: "Glimpse 04",
  },
  {
    url: clipYumthang.url,
    poster: yumthangImg,
    title: "Blooms in Yumthang",
    caption: "Glimpse 05",
  },
  {
    url: clipSilkroute.url,
    poster: silkrouteImg,
    title: "Bends of the Silk Route",
    caption: "Glimpse 06",
  },

];

const packages = [
  { name: "Gangtok Escape", nights: "03N / 04D", places: "Gangtok · Tsomgo", img: gangtokImg },
  {
    name: "Gangtok · Lachung",
    nights: "04N / 05D",
    places: "Yumthang Valley",
    img: yumthangImg,
  },
  {
    name: "Lachen · Lachung Circuit",
    nights: "05N / 06D",
    places: "Gurudongmar",
    img: gurudongmarImg,
  },
  { name: "Gangtok · Pelling", nights: "05N / 06D", places: "Monasteries", img: monasteryImg },
  { name: "North Sikkim Grand", nights: "06N / 07D", places: "Lachen · Yumthang", img: silkrouteImg },
  {
    name: "Sikkim & Darjeeling",
    nights: "07N / 08D",
    places: "Pelling · Darjeeling",
    img: darjeelingImg,
  },
];

const guides = [
  { title: "Best time to visit", text: "March–June for blooms, October–December for clear peaks." },
  { title: "How to reach", text: "Fly to Bagdogra/Pakyong, rail to NJP, road from Siliguri." },
  { title: "Permits & papers", text: "Protected area permits for North Sikkim and Nathula, handled by us." },
  { title: "Altitude care", text: "Acclimatise a night in Lachen, hydrate, move slow above 14,000 ft." },
];

const marquee = [
  "Gangtok",
  "Lachung",
  "Lachen",
  "Pelling",
  "Ravangla",
  "Namchi",
  "Zuluk",
  "Yuksom",
  "Darjeeling",
];

const heroSlides = [
  { src: heroImg, alt: "Sunrise over the Kanchenjunga range in Sikkim" },
  { src: gurudongmarImg, alt: "Gurudongmar Lake in North Sikkim" },
  { src: yumthangImg, alt: "Yumthang Valley in bloom" },
  { src: silkrouteImg, alt: "Hairpin bends of the Old Silk Route" },
];

function Index() {
  const [open, setOpen] = useState(false);
  const [enquiry, setEnquiry] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hero, setHero] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setHero((i) => (i + 1) % heroSlides.length), 5500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <EnquiryDialog
        open={enquiry !== null}
        subject={enquiry ?? undefined}
        onClose={() => setEnquiry(null)}
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || open ? "border-b border-border/60 bg-background/90" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src={logoMark.url}
              alt="Aryan Tours & Travels logo"
              width={44}
              height={44}
              className="h-10 w-10 object-contain"
            />
            <span className="font-display text-lg tracking-tight">Aryan Tours</span>
          </a>

          <nav
            className={`hidden items-center gap-8 text-sm md:flex ${
              scrolled || open ? "text-foreground" : "text-on-image"
            }`}
          >
            <a className="transition-opacity hover:opacity-70" href="#journeys">Journeys</a>
            <a className="transition-opacity hover:opacity-70" href="#glimpses">Glimpses</a>
            <a className="transition-opacity hover:opacity-70" href="#packages">Packages</a>
            <a className="transition-opacity hover:opacity-70" href="#guides">Guides</a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="tel:+919382763775"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-card/90 px-5 py-2.5 text-sm font-semibold text-foreground shadow-[var(--shadow-soft)] ring-1 ring-border/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:text-on-image hover:shadow-lg hover:ring-transparent sm:inline-flex"
            >
              <span
                className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: "var(--gradient-gold)" }}
                aria-hidden
              />
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-white/20 group-hover:text-on-image">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="tracking-tight">+91 93827 63775</span>
            </a>

            <button
              type="button"
              aria-label="Toggle menu"
              className="md:hidden"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="flex flex-col gap-3 border-t border-border px-5 py-4 text-sm md:hidden">
            <a onClick={() => setOpen(false)} href="#journeys">Journeys</a>
            <a onClick={() => setOpen(false)} href="#glimpses">Glimpses</a>
            <a onClick={() => setOpen(false)} href="#packages">Packages</a>
            <a onClick={() => setOpen(false)} href="#guides">Guides</a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-[92vh] items-end overflow-hidden">
        {heroSlides.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            loading={i === 0 ? "eager" : "lazy"}
            width={1920}
            height={1200}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-[var(--ease-silk)] ${
              i === hero ? "ken-burns opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.2_0.04_250/0.55)_0%,oklch(0.2_0.04_250/0.3)_40%,oklch(0.2_0.04_250/0.72)_100%)]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:pb-24 sm:pt-40">
          <h1 className="max-w-4xl text-5xl leading-[0.95] rise-in text-on-image sm:text-7xl lg:text-8xl">
            Let us plan you a <span className="gold-text">perfect</span> Himalayan holiday
          </h1>
          <p className="mt-6 max-w-xl text-base text-on-image-muted rise-in sm:text-lg">
            Handcrafted journeys across Gangtok, Lachung, Pelling and Darjeeling — designed around
            your dates, your pace and your people.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-gold)] px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-500 hover:scale-[1.03]"
            >
              Explore packages <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setEnquiry("Custom Sikkim holiday")}
              className="inline-flex items-center gap-2 rounded-full border border-on-image/40 bg-on-image/10 px-7 py-3.5 text-sm font-medium text-on-image backdrop-blur-[2px] transition-colors hover:bg-on-image/20"
            >
              Plan my trip
            </button>
          </div>

          {/* Slide indicators */}
          <div className="mt-10 flex items-center gap-3">
            {heroSlides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show ${s.alt}`}
                onClick={() => setHero(i)}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === hero ? "w-12 bg-on-image" : "w-6 bg-on-image/40 hover:bg-on-image/70"
                }`}
              />
            ))}
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-on-image/25 pt-8">
            {[
              ["100+", "Curated packages"],
              ["5000+", "Happy travellers"],
              ["24 × 7", "On-trip support"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="font-display text-3xl text-on-image sm:text-4xl">{k}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-on-image-muted">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-border bg-surface py-4">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...marquee, ...marquee].map((m, i) => (
            <span
              key={`${m}-${i}`}
              className="font-display text-xl text-muted-foreground sm:text-2xl"
            >
              {m} <span className="text-primary">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Carousel */}
      <section id="journeys" className="mx-auto max-w-7xl px-5 py-20 sm:py-28">
        <div className="mb-10">
          <p className="eyebrow">The scenery</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">Places we take you</h2>
        </div>
        <ImageCarousel slides={slides} />
      </section>

      {/* Video glimpses */}
      <section id="glimpses" className="border-y border-border bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-10">
            <p className="eyebrow">Moving postcards</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">A glimpse in motion</h2>
          </div>
          <VideoGlimpses glimpses={glimpses} />
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="mx-auto max-w-7xl px-5 py-20 sm:py-28">
        <div className="mb-10">
          <p className="eyebrow">Sikkim best sellers</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">Itineraries people keep booking</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <article
              key={p.name}
              className="group overflow-hidden rounded-2xl surface-panel lift"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  width={1400}
                  height={1000}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-xs font-semibold">
                  {p.nights}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.places}</p>
                <button
                  type="button"
                  onClick={() => setEnquiry(p.name)}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  Send enquiry <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Guides */}
      <section id="guides" className="border-y border-border bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <p className="eyebrow">Travel guides</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">Before you pack</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((g, i) => (
              <div key={g.title} className="rounded-2xl border border-border p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                  {i === 0 ? (
                    <CalendarDays className="h-5 w-5" />
                  ) : i === 1 ? (
                    <Compass className="h-5 w-5" />
                  ) : i === 2 ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <Mountain className="h-5 w-5" />
                  )}
                </span>
                <h3 className="mt-4 text-xl">{g.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden py-24">
        <img
          src={gangtokImg}
          alt="Gangtok hillside at dusk"
          loading="lazy"
          width={1400}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.2_0.04_250/0.5)_0%,oklch(0.2_0.04_250/0.62)_100%)]" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <p className="eyebrow text-on-image-muted">Custom trips</p>
          <h2 className="mt-3 text-4xl text-on-image sm:text-6xl">
            Tell us your dates. We'll do the rest.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-on-image-muted">
            Permits, hand-picked stays, seasoned mountain drivers and a human on call through your
            entire journey.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919382763775"
              className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-gold)] px-7 py-3.5 text-sm font-semibold text-primary-foreground"
            >
              <Phone className="h-4 w-4" /> +91 93827 63775
            </a>
            <a
              href="mailto:aryantravelgtk@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-sm font-medium transition-colors hover:bg-surface"
            >
              <Mail className="h-4 w-4" /> aryantravelgtk@gmail.com
            </a>
            <button
              type="button"
              onClick={() => setEnquiry("Custom Sikkim holiday")}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground"
            >
              Enquiry now
            </button>


          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" /> Gangtok, Sikkim · India
          </p>
          <p>© {new Date().getFullYear()} Aryan Tours &amp; Travels. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
