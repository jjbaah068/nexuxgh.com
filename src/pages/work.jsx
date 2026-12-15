import { useEffect } from "react";
import { Link } from "react-router";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import workHero from "../assets/images/workshero.webp";
import nexuxVideo from "../assets/videos/nexux1.mp4";
import { Helmet } from "react-helmet-async";
import workCta from '../assets/images/img6.webp'
import ledgerockLogo from "../assets/images/brands/ledgerock.webp";
import aklassLogo from "../assets/images/brands/aklass.webp";
import drcMark from "../assets/images/brands/drc-mark.svg";
import nexkudiLogo from "../assets/images/brands/nexkudi.svg";
import philgoodLogo from "../assets/images/brands/philgood.jpeg";

/* ── Page styles (fonts now live globally in index.css) ─────────── */
const STYLES = `
  /* ---------- Cinematic hero ---------- */
  @keyframes heroZoom {
    from { transform: scale(1.12); filter: brightness(.35) blur(6px); }
    to   { transform: scale(1);    filter: brightness(1) blur(0); }
  }
  .hero-media { animation: heroZoom 2.4s cubic-bezier(.16,1,.3,1) both; }

  @keyframes lineRise {
    from { transform: translateY(115%) rotate(4deg); opacity: 0; filter: blur(10px); }
    to   { transform: translateY(0) rotate(0);       opacity: 1; filter: blur(0); }
  }
  .hero-line        { display: block; overflow: hidden; padding-bottom: .1em; }
  .hero-line > span { display: inline-block; transform-origin: left bottom;
                      animation: lineRise 1.2s cubic-bezier(.16,1,.3,1) both; }

  @keyframes ruleDraw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  .hero-rule { transform-origin: left; animation: ruleDraw 1.4s cubic-bezier(.65,0,.35,1) .5s both; }

  @keyframes softIn {
    from { opacity: 0; transform: translateY(14px); filter: blur(4px); }
    to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
  }
  .hero-soft { animation: softIn .9s cubic-bezier(.16,1,.3,1) both; }

  /* ---------- Scroll reveal ---------- */
  .reveal { opacity:0; transform:translateY(22px); transition: opacity .55s ease, transform .55s ease; }
  .reveal.in { opacity:1; transform:translateY(0); }

  /* ---------- Testimonials ---------- */
  .testi-card { transition: border-color .2s, transform .2s; }
  .testi-card:hover { border-color: rgba(0,191,166,0.35); transform: translateY(-3px); }

  /* ---------- Brand marquee ---------- */
  @keyframes marqueeLeft  { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
  @keyframes marqueeRight { from { transform: translateX(-50%); } to { transform: translateX(0); } }
  .marquee {
    overflow: hidden;
    mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  }
  .marquee-track { display: flex; width: max-content; animation: marqueeLeft 40s linear infinite; }
  .marquee-track.reverse { animation-name: marqueeRight; }
  .marquee:hover .marquee-track { animation-play-state: paused; }


  @media (prefers-reduced-motion: reduce) {
    .marquee-track { animation: none !important; flex-wrap: wrap; width: auto; justify-content: center; }
    .marquee-track [aria-hidden="true"] { display: none; }
    .hero-media, .hero-line > span, .hero-rule, .hero-soft { animation: none !important; }
  }
`;

/* ── Scroll reveal ─────────────────────────────────────────────── */
function useReveal() {
    useEffect(() => {
        const els = document.querySelectorAll(".reveal");
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
            { threshold: 0.15 }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);
}

/* ── DATA ───────────────────────────────────────────────────────── */
const WORK_HERO_LINES = ["Work that moves", "the needle for", "growing brands."];

const TESTIMONIALS = [
    {
        quote: "Working with the Nexux team was a smooth experience from start to finish. They were calm, attentive, and really took time to understand exactly what we wanted for PhilGood Homes. Instead of rushing the process, they listened carefully, presented us with multiple creative options, and guided us through the best direction for our apartment booking website. When the final product was presented, my immediate reaction was simple: ‘This is solid.’ The website truly captured our vision and elevated our brand online.",
        name: "Nana Kwame",
        role: "Founder, PhilGood Homes",
        initials: "NK",
    },
    {
        quote: "From the very first meeting, it was clear that James and the Nexux team genuinely cared about bringing the MelAnu vision to life. They didn’t just build a website — they took time to understand our brand identity, target audience, and the feeling we wanted customers to experience online. The process was thoughtful and stress-free. Every idea we shared was received with attention, and we were presented with creative options that made decision-making easy.",
        name: "Anita Asige",
        role: "CEO, Melanu Skincare",
        initials: "AA",
    },
];

/* ── BRANDS (marquee) ───────────────────────────────────────────────
   Brands with a `logo` show the image; the rest render a typeset
   wordmark until a logo file is added. */
const BRANDS = [
    { name: "PhilGood Homes", logo: philgoodLogo, logoH: 80, rounded: true },
    { name: "LedgeRock", logo: ledgerockLogo, logoH: 56 },
    { name: "Melanu", wordmark: { font: "Georgia, serif", color: "#C8860A", size: 28, italic: true, tracking: "0.02em" } },
    { name: "Aklass Homes", logo: aklassLogo, logoH: 64 },
    { name: "Dansoman Run Club", logo: drcMark, logoBg: "#134db9", logoH: 22, label: "Dansoman Run Club" },
    { name: "Dear December", wordmark: { font: "'DM Serif Display', Georgia, serif", color: "#FF746D", size: 26, italic: true } },
    { name: "NexKudi", logo: nexkudiLogo, logoH: 44, lockup: { color: "#172B4D", size: 24, weight: 400, tracking: "-0.4px" } },
];

function BrandTile({ brand, hidden = false }) {
    return (
        <div
            {...(hidden ? { "aria-hidden": "true" } : {})}
            className="brand-tile shrink-0 mx-2.5 w-[220px] h-[120px] md:w-[250px] md:h-[130px] bg-white border border-gray-100 rounded-2xl flex items-center justify-center px-6"
        >
            {brand.logo ? (
                <span className="flex items-center gap-3">
                    {brand.logoBg ? (
                        <span className="flex items-center justify-center rounded-lg px-3 py-2.5" style={{ background: brand.logoBg }}>
                            <img src={brand.logo} alt={brand.label ? "" : brand.name} loading="lazy" style={{ height: brand.logoH }} className="w-auto" />
                        </span>
                    ) : (
                        <img src={brand.logo} alt={brand.label || brand.lockup ? "" : brand.name} loading="lazy" style={{ height: brand.logoH }} className={`w-auto max-w-[170px] object-contain${brand.rounded ? " rounded-xl" : ""}`} />
                    )}
                    {brand.label && (
                        <span className="text-[#0B1F3A] font-extrabold uppercase leading-[1.05] text-[13px] tracking-wide">
                            {brand.label.split(" ").map((w) => <span key={w} className="block">{w}</span>)}
                        </span>
                    )}
                    {brand.lockup && (
                        <span
                            className="whitespace-nowrap"
                            style={{ color: brand.lockup.color, fontSize: brand.lockup.size, fontWeight: brand.lockup.weight, letterSpacing: brand.lockup.tracking }}
                        >
                            {brand.name}
                        </span>
                    )}
                </span>
            ) : (
                <span
                    className="whitespace-nowrap"
                    style={{
                        fontFamily: brand.wordmark.font,
                        color: brand.wordmark.color,
                        fontSize: brand.wordmark.size,
                        fontWeight: brand.wordmark.weight ?? 400,
                        fontStyle: brand.wordmark.italic ? "italic" : "normal",
                        letterSpacing: brand.wordmark.tracking ?? "normal",
                    }}
                >
                    {brand.name}
                </span>
            )}
        </div>
    );
}

function BrandMarquee({ brands, reverse = false, duration = 40 }) {
    return (
        <div className="marquee py-2.5">
            <div className={`marquee-track${reverse ? " reverse" : ""}`} style={{ animationDuration: `${duration}s` }}>
                {brands.map((b) => <BrandTile key={b.name} brand={b} />)}
                {/* duplicate set for a seamless loop */}
                {brands.map((b) => <BrandTile key={`${b.name}-dup`} brand={b} hidden />)}
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════════
   WORK PAGE
══════════════════════════════════════════════════════════════════ */
export default function Work() {
    useReveal();

    return (
        <>
            <Helmet>
                <title>Our Work</title>
                <meta name="description" content="See how Nexux has helped brands in Ghana and around the world grow through web design, brand strategy, digital marketing, and growth systems." />
            </Helmet>

            <style>{STYLES}</style>

            {/* transparent = see-through over the hero, white once you scroll */}
            <Navbar transparent />

            {/* ── HERO (showreel video) ────────────────────────────── */}
            <section className="relative min-h-[88svh] flex flex-col justify-end overflow-hidden bg-[#0B1F3A]">
                <video
                    src={nexuxVideo}
                    // poster={workHero}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    className="hero-media absolute inset-0 w-full h-full object-cover"
                />

                {/* Light overlays: top for the navbar, bottom for the text band */}
                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: "linear-gradient(180deg, rgba(11,31,58,.55) 0%, rgba(11,31,58,0) 22%)" }} />
                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: "linear-gradient(0deg, rgba(11,31,58,.92) 0%, rgba(11,31,58,.6) 30%, rgba(11,31,58,0) 60%)" }} />

                {/* Lower-third text band */}
                <div className="relative z-10 max-w-6xl mx-auto w-full px-6 pb-12 md:pb-16">
                    {/* <div className="hero-rule relative h-px w-full bg-white/25 mb-8 md:mb-10">
                        <span className="absolute left-0 top-[-1px] h-[3px] w-16 bg-[#00BFA6] rounded-full" />
                    </div> */}

                    {/* <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16 items-end">
                        <div>
                            <span className="hero-soft block text-[#00BFA6] text-[11px] font-semibold tracking-widest uppercase mb-4"
                                style={{ animationDelay: ".6s" }}>
                                Our Work
                            </span>
                            <h1
                                className="text-white font-semibold leading-[1.06]"
                                style={{ fontSize: "clamp(30px, 3.6vw, 52px)", letterSpacing: "-0.03em" }}
                            >
                                {WORK_HERO_LINES.map((line, i) => (
                                    <span key={line} className="hero-line">
                                        <span style={{ animationDelay: `${0.7 + i * 0.14}s` }}>{line}</span>
                                    </span>
                                ))}
                            </h1>
                        </div>

                        <div className="lg:pb-2">
                            <p className="hero-soft text-white/80 leading-relaxed mb-6"
                                style={{ fontSize: "clamp(15px,1.3vw,17px)", maxWidth: 400, animationDelay: "1.5s" }}>
                                Real projects, real results. Every engagement is built around measurable growth.
                            </p>
                            <div className="hero-soft flex flex-wrap gap-3" style={{ animationDelay: "1.7s" }}>
                                <a
                                    href="#brands"
                                    className="bg-[#00BFA6] hover:bg-[#00a892] text-white font-semibold text-sm px-7 py-3.5 rounded-lg transition-colors duration-200"
                                    style={{ boxShadow: "0 8px 30px rgba(0,191,166,.3)" }}
                                >
                                    See the projects
                                </a>
                                <Link
                                    to="/contact"
                                    className="border border-white/35 hover:border-white hover:bg-white/10 backdrop-blur-sm text-white font-medium text-sm px-7 py-3.5 rounded-lg transition-all duration-200"
                                >
                                    Start a project
                                </Link>
                            </div>
                        </div>
                    </div> */}
                </div>
            </section>

            {/* ── BRANDS WE WORK WITH ──────────────────────────────── */}
            <section id="brands" className="bg-[#F5F7FA] pb-24 scroll-mt-20">
                <div className="max-w-6xl mx-auto px-6 pt-24 mb-12 text-center">
                    <span className="reveal block text-[#00BFA6] text-[11px] font-semibold tracking-widest uppercase mb-3">Our Clients</span>
                    <h2 className="reveal text-[#0B1F3A] font-extrabold leading-tight tracking-tight mx-auto"
                        style={{ fontSize: "clamp(26px,3.5vw,44px)", maxWidth: 560 }}>
                        Brands we work with.
                    </h2>
                    <p className="reveal text-[#0B1F3A]/55 text-sm md:text-base leading-relaxed mt-4 mx-auto" style={{ maxWidth: 460 }}>
                        From hospitality and real estate to skincare, community and apps, brands in Ghana and around the world trust Nexux to build how they show up online.
                    </p>
                </div>

                <div className="reveal">
                    <BrandMarquee brands={BRANDS} duration={42} />
                    <BrandMarquee brands={[...BRANDS.slice(3), ...BRANDS.slice(0, 3)]} reverse duration={48} />
                </div>
            </section>

            {/* ── TESTIMONIALS ─────────────────────────────────────── */}
            <section className="bg-white px-6 py-24">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-12">
                        <span className="reveal block text-[#00BFA6] text-[11px] font-semibold tracking-widest uppercase mb-3">Client Feedback</span>
                        <h2 className="reveal text-[#0B1F3A] font-extrabold leading-tight tracking-tight"
                            style={{ fontSize: "clamp(26px,3.5vw,44px)", maxWidth: 460 }}>
                            What clients say after working with us.
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {TESTIMONIALS.map((t, i) => (
                            <div
                                key={t.name}
                                className="testi-card reveal bg-white border border-gray-100 rounded-2xl p-7 flex flex-col gap-5"
                                style={{ transitionDelay: `${i * 70}ms` }}
                            >
                                <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                                    <path d="M0 20V12C0 8.667 .733 6 2.2 4.4 3.667 2.667 5.8 1.467 8.6.8L9.8 3.2C8.2 3.6 6.933 4.333 6 5.4 5.067 6.333 4.6 7.667 4.6 9.4H8.6V20H0ZM16 20V12c0-3.333.733-6 2.2-7.6 1.467-1.733 3.6-2.933 6.4-3.6L25.8 3.2c-1.6.4-2.867 1.133-3.8 2.2-.933.933-1.4 2.267-1.4 4H24.6V20H16Z" fill="#00BFA6" opacity="0.25" />
                                </svg>

                                <p className="text-[#334455] text-sm leading-relaxed flex-1">“{t.quote}”</p>

                                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                                    <div
                                        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
                                        style={{ background: "linear-gradient(135deg, #0B1F3A, #1a3d6e)" }}
                                    >
                                        {t.initials}
                                    </div>
                                    <div>
                                        <p className="text-[#0B1F3A] font-bold text-sm leading-none mb-0.5">{t.name}</p>
                                        <p className="text-[#0B1F3A]/40 text-xs">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden bg-[#F6F7FB] border-t border-[#0B1F3A]/[.06]">

                {/* Desktop: full photo anchored right, its blank board blends into the section */}
                <img
                    src={workCta}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="hidden md:block absolute right-0 bottom-0 h-full w-auto max-w-none"
                    style={{
                        maskImage: "linear-gradient(90deg, transparent 0%, #000 12%)",
                        WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 12%)",
                    }}
                />

                <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 md:py-28 lg:py-32">
                    <div className="max-w-md lg:max-w-lg">
                        <span className="reveal block text-[#00BFA6] text-[11px] font-semibold tracking-widest uppercase mb-4">
                            Start a Project
                        </span>
                        <h2
                            className="reveal text-[#0B1F3A] font-extrabold leading-[1.05] tracking-tight mb-5"
                            style={{ fontSize: "clamp(30px,4.2vw,52px)" }}
                        >
                            Ready to be our<br />
                            <span className="text-[#00BFA6]">next success story?</span>
                        </h2>
                        <p className="reveal text-[#0B1F3A]/60 text-base leading-relaxed mb-9" style={{ maxWidth: 380 }}>
                            Let's talk about what you're building and how we can help you grow it.
                        </p>
                        <div className="reveal flex flex-wrap gap-3">
                            <a
                                href="mailto:info@nexuxgh.com"
                                className="bg-[#00BFA6] hover:bg-[#00a892] text-white font-bold text-[15px] px-8 py-4 rounded-lg transition-colors"
                                style={{ boxShadow: "0 10px 30px rgba(0,191,166,.3)" }}
                            >
                                Start a conversation
                            </a>
                            <Link
                                to="/services"
                                className="border border-[#0B1F3A]/20 hover:border-[#0B1F3A] text-[#0B1F3A] font-semibold text-[15px] px-8 py-4 rounded-lg transition-all"
                            >
                                Our services
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Mobile: show just her side of the photo below the text */}
                {/* Mobile: full-height photo pinned right; the blank board crops off to the left */}
                {/* <div className="md:hidden flex justify-end overflow-hidden mt-10">
                    <img
                        src={workCta}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="block h-80 w-auto max-w-none"
                    />
                </div> */}
            </section>

            <Footer />
        </>
    );
}