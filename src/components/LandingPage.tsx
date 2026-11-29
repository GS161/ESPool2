"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { TRANSLATIONS, type Locale } from "@/data/translations";
import LeadForm from "@/components/LeadForm";
import ApplicationModal from "@/components/ApplicationModal";
import CookieBanner from "@/components/CookieBanner";
import { getStoredConsent, trackEvent } from "@/lib/analytics";

const LOCALES: Locale[] = ["en", "be", "de", "pl", "es"];

export default function LandingPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [portfolioIndex, setPortfolioIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("general");
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);

  const dict = TRANSLATIONS[locale];
  const portfolioItems = dict.portfolio.items;
  const activePortfolio = portfolioItems[portfolioIndex % portfolioItems.length];

  const testimonialItems = dict.testimonials.items;
  const activeTestimonial =
    testimonialItems[testimonialIndex % testimonialItems.length];

  useEffect(() => {
    if (getStoredConsent() === null) {
      setCookieBannerVisible(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function openOrderModal(serviceName: string, ctaLocation: string) {
    setSelectedService(serviceName);
    setModalOpen(true);
    trackEvent("cta_click", {
      location: ctaLocation,
      service: serviceName,
      locale,
    });
  }

  function handleLocaleSelect(nextLocale: Locale) {
    setLocale(nextLocale);
    setLangMenuOpen(false);
    setMobileMenuOpen(false);
    trackEvent("language_switch", { locale: nextLocale });
  }

  function stepPortfolio(direction: -1 | 1) {
    const nextIdx =
      (portfolioIndex + direction + portfolioItems.length) %
      portfolioItems.length;
    setPortfolioIndex(nextIdx);
    trackEvent("portfolio_navigate", {
      project: portfolioItems[nextIdx].id,
      direction: direction === 1 ? "next" : "prev",
    });
  }

  function stepTestimonial(direction: -1 | 1) {
    const nextIdx =
      (testimonialIndex + direction + testimonialItems.length) %
      testimonialItems.length;
    setTestimonialIndex(nextIdx);
    trackEvent("testimonial_navigate", {
      author: testimonialItems[nextIdx].id,
      direction: direction === 1 ? "next" : "prev",
    });
  }

  const navItems = [
    { href: "#about", label: dict.nav.about },
    { href: "#services", label: dict.nav.services },
    { href: "#approach", label: dict.nav.products },
    { href: "#portfolio", label: dict.nav.portfolio },
    { href: "#contacts", label: dict.nav.contacts },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#07142B]">
      {/* =====================================================================
          HERO & TOP NAVIGATION (#07142B outer frame + #07358B atmospheric hero)
      ====================================================================== */}
      <div className="bg-[#07142B] px-3 pt-3 sm:px-6 sm:pt-6 lg:px-10 lg:pt-8">
        <div className="mx-auto max-w-[1720px]">
          {/* Hero Main Visual Box */}
          <div className="relative overflow-hidden bg-[#1D5FA0]">
            {/* Blurred pool water backdrop + UI Kit #07358B translucent blue wash */}
            <div className="absolute inset-0 pointer-events-none select-none">
              <Image
                src="/images/hero-front.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-center scale-110 blur-[6px] opacity-55"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(100deg, rgba(7,53,139,0.82) 0%, rgba(27,98,162,0.74) 55%, rgba(16,56,93,0.82) 100%)",
                }}
              />
            </div>

            {/* Header Bar inside Hero */}
            <header className="relative z-20 border-b border-white/20">
              <div className="mx-auto flex max-w-[1300px] items-center justify-between px-4 py-4 sm:px-8 lg:px-4 lg:py-5">
                <a
                  href="#"
                  className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white"
                >
                  ESpool
                </a>

                {/* Desktop Navigation */}
                <nav
                  aria-label="Primary"
                  className="hidden lg:flex items-center gap-9"
                >
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() =>
                        trackEvent("nav_click", {
                          section: item.href.replace("#", ""),
                          device: "desktop",
                        })
                      }
                      className="text-[15px] font-normal text-white/90 hover:text-white hover:font-medium transition-all relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#FF8000] hover:after:w-full after:transition-all"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                {/* Language Switcher + Mobile Hamburger */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setLangMenuOpen((prev) => !prev)}
                      aria-expanded={langMenuOpen}
                      aria-label="Select language"
                      className="inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1.5 text-sm font-medium text-white/95 hover:text-[#FFB700] transition-colors cursor-pointer"
                    >
                      {/* UI Kit Globe Icon */}
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9.5" />
                        <path d="M2.5 12h19" />
                        <path d="M12 2.5c2.7 2.6 4.2 5.9 4.2 9.5s-1.5 6.9-4.2 9.5c-2.7-2.6-4.2-5.9-4.2-9.5S9.3 5.1 12 2.5z" />
                      </svg>
                      <span>{dict.localeLabel}</span>
                    </button>

                    {langMenuOpen && (
                      <div className="absolute right-0 mt-1.5 w-28 rounded-[2px] border border-white/15 bg-[#07142B] py-1 shadow-xl z-30">
                        {LOCALES.map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => handleLocaleSelect(code)}
                            className={`flex w-full items-center justify-between px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                              locale === code
                                ? "bg-[#07358B] font-semibold text-white"
                                : "text-white/80 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <span>{TRANSLATIONS[code].localeLabel}</span>
                            <span className="uppercase text-[10px] opacity-70">
                              {code}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                    aria-expanded={mobileMenuOpen}
                    aria-label="Toggle navigation menu"
                    className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-[2px] border border-white/25 text-white hover:border-[#FF8000] hover:text-[#FF8000] transition-colors cursor-pointer"
                  >
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      {mobileMenuOpen ? (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      ) : (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 7h16M4 12h16M4 17h16"
                        />
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              {/* Mobile Navigation Drawer */}
              {mobileMenuOpen && (
                <nav
                  aria-label="Mobile"
                  className="lg:hidden border-t border-white/15 bg-[#07142B]/95 px-6 py-4 backdrop-blur-md"
                >
                  <ul className="flex flex-col gap-3">
                    {navItems.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            trackEvent("nav_click", {
                              section: item.href.replace("#", ""),
                              device: "mobile",
                            });
                          }}
                          className="block py-1.5 text-base font-medium text-white/90 hover:text-[#FF8000] transition-colors"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </header>

            {/* Hero Body Content */}
            <div className="relative z-10 mx-auto max-w-[1300px] px-4 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:px-4 lg:pt-12 lg:pb-16">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
                {/* Left Copy Block */}
                <div className="lg:col-span-6 xl:col-span-6 text-white">
                  <h1 className="uikit-h1 max-w-[600px] text-white">
                    {dict.hero.title}
                  </h1>
                  <p className="mt-5 max-w-[490px] text-sm sm:text-[15.5px] leading-relaxed text-white/90">
                    {dict.hero.subtitle}
                  </p>
                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => openOrderModal("turnkey_pool", "hero")}
                      className="uikit-btn-primary min-w-[195px]"
                    >
                      {dict.hero.cta}
                    </button>
                  </div>
                </div>

                {/* Right Overlapping Pool Cards matching Landing.png */}
                <div className="lg:col-span-6 xl:col-span-6">
                  <div className="relative mx-auto h-[320px] max-w-[520px] sm:h-[420px] sm:max-w-[600px] lg:mr-[-60px] xl:mr-[-150px] lg:h-[520px] lg:max-w-none">
                    {/* Back card (sunset resort pool) */}
                    <div className="absolute right-0 top-0 h-[86%] w-[68%] overflow-hidden shadow-2xl">
                      <Image
                        src="/images/contact-pool.jpg"
                        alt="Luxury outdoor resort swimming pool at sunset"
                        fill
                        priority
                        sizes="(max-width: 1024px) 65vw, 480px"
                        className="object-cover"
                      />
                    </div>

                    {/* Front portrait card (infinity skyline pool) */}
                    <div className="absolute bottom-0 left-0 sm:left-4 lg:left-2 h-[86%] w-[56%] sm:w-[54%] overflow-hidden shadow-[0_20px_50px_rgba(7,20,43,0.45)]">
                      <Image
                        src="/images/hero-front.jpg"
                        alt="Modern infinity swimming pool overlooking European skyline"
                        fill
                        priority
                        sizes="(max-width: 1024px) 55vw, 400px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Strip (#10385D) */}
          <div className="bg-[#10385D] px-4 py-7 sm:px-8 sm:py-9">
            <div className="mx-auto grid max-w-[980px] grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
              <div className="flex items-center justify-center gap-3.5">
                <span className="font-heading text-4xl sm:text-[44px] font-bold leading-none text-[#FF8000]">
                  {dict.hero.stats.experienceValue}
                </span>
                <span className="max-w-[95px] text-xs sm:text-[13.5px] leading-snug text-white/90">
                  {dict.hero.stats.experienceLabel}
                </span>
              </div>

              <div className="flex items-center justify-center gap-3.5">
                <span className="font-heading text-4xl sm:text-[44px] font-bold leading-none text-[#FF8000]">
                  {dict.hero.stats.clientsValue}
                </span>
                <span className="max-w-[95px] text-xs sm:text-[13.5px] leading-snug text-white/90">
                  {dict.hero.stats.clientsLabel}
                </span>
              </div>

              <div className="flex items-center justify-center gap-3.5">
                <span className="font-heading text-4xl sm:text-[44px] font-bold leading-none text-[#FF8000]">
                  {dict.hero.stats.projectsValue}
                </span>
                <span className="max-w-[95px] text-xs sm:text-[13.5px] leading-snug text-white/90">
                  {dict.hero.stats.projectsLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SERVICES SECTION ("We can help you with:")
          Architectural split background: top #07142B -> bottom #F0F5FF
      ====================================================================== */}
      <section
        id="services"
        className="relative bg-[#F0F5FF] pt-14 pb-16 sm:pt-20 sm:pb-24"
      >
        {/* Top dark navy band behind heading and upper half of service photos */}
        <div
          className="absolute inset-x-0 top-0 h-[360px] sm:h-[430px] bg-[#07142B] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-8 lg:px-4">
          <h2 className="uikit-h2 text-white mb-8 sm:mb-11">
            {dict.services.heading}
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {dict.services.items.map((service) => (
              <article
                key={service.id}
                className="flex flex-col bg-white shadow-[0_14px_34px_rgba(7,20,43,0.07)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative aspect-[420/400] w-full overflow-hidden bg-[#07142B]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between px-6 pt-7 pb-8 sm:px-7">
                  <div>
                    <h3 className="uikit-h3 text-center text-[#07142B]">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-[13.5px] sm:text-sm leading-relaxed text-[#07142B]/80">
                      {service.intro}
                    </p>

                    {service.bullets && (
                      <ul className="mt-3.5 space-y-2 text-[13.5px] sm:text-sm leading-snug text-[#07142B]/80">
                        {service.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF8000]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-7 flex justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        openOrderModal(service.id, `service_${service.id}`)
                      }
                      className="uikit-btn-primary w-full max-w-[200px]"
                    >
                      {dict.services.cta}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          EXPERTS / ABOUT US SECTION ("Experts in the field of swimming pools")
      ====================================================================== */}
      <section
        id="about"
        className="bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1300px] px-4 sm:px-8 lg:px-4">
          <h2 className="uikit-h2 max-w-[780px] text-[#07142B]">
            {dict.experts.heading}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-5 items-start">
            {/* Left column: Two paragraphs + two asymmetrical pool images */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="max-w-[560px] space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#07142B]/80">
                <p>{dict.experts.paragraph1}</p>
                <p>{dict.experts.paragraph2}</p>
              </div>

              <div className="mt-8 grid grid-cols-12 gap-4 sm:gap-5 items-start">
                <div className="col-span-5 relative aspect-[310/316] w-full overflow-hidden">
                  <Image
                    src="/images/experts-lanes.jpg"
                    alt="Indoor sport swimming pool with competition lanes built by ESpool"
                    fill
                    sizes="(max-width: 1024px) 42vw, 310px"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-7 relative aspect-[420/434] w-full overflow-hidden sm:-mt-6">
                  <Image
                    src="/images/experts-garden.jpg"
                    alt="Landscaped outdoor garden pool built by ESpool"
                    fill
                    sizes="(max-width: 1024px) 58vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right column: Tall outdoor pool showcase image */}
            <div className="lg:col-span-5 lg:-mt-4">
              <div className="relative aspect-[530/548] w-full overflow-hidden">
                <Image
                  src="/images/experts-main.jpg"
                  alt="Private residential swimming pool with stone terrace and loungers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 530px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => openOrderModal("turnkey_pool", "experts_section")}
              className="uikit-btn-primary min-w-[195px]"
            >
              {dict.experts.cta}
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PORTFOLIO SECTION ("Our portfolio")
          Left 72.5% #07142B dark block + overlapping right villa pool showcase
      ====================================================================== */}
      <section
        id="portfolio"
        className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-0"
      >
        <div className="relative lg:py-20">
          {/* Left architectural dark navy block matching Landing.png */}
          <div
            className="absolute inset-y-0 left-0 w-full lg:w-[72.5%] bg-[#07142B] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-8 lg:px-4">
            {/* Heading & Slider Controls Row */}
            <div className="flex items-center justify-between mb-8 sm:mb-10">
              <h2 className="uikit-h2 text-white">{dict.portfolio.heading}</h2>

              {/* UI Kit Left/Right Arrow Controls */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => stepPortfolio(-1)}
                  aria-label={dict.portfolio.prevLabel}
                  className="group inline-flex h-10 w-12 items-center justify-center text-white lg:text-[#07142B]/75 hover:text-[#FF8000] lg:hover:text-[#FF8000] transition-colors cursor-pointer"
                >
                  <svg
                    className="h-5 w-8 transition-transform group-hover:-translate-x-1"
                    viewBox="0 0 36 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M35 8H2M8 2L2 8l6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => stepPortfolio(1)}
                  aria-label={dict.portfolio.nextLabel}
                  className="group inline-flex h-10 w-12 items-center justify-center text-white lg:text-[#07142B]/75 hover:text-[#FF8000] lg:hover:text-[#FF8000] transition-colors cursor-pointer"
                >
                  <svg
                    className="h-5 w-8 transition-transform group-hover:translate-x-1"
                    viewBox="0 0 36 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M1 8h33M28 2l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Layered Dual-Image Portfolio Stage */}
            <div className="relative flex items-center">
              {/* Left peeking secondary image (visible on desktop just like Landing.png) */}
              <div className="hidden md:block relative h-[420px] lg:h-[580px] w-[220px] lg:w-[250px] shrink-0 overflow-hidden opacity-90">
                <Image
                  src={activePortfolio.sideImage}
                  alt=""
                  fill
                  sizes="260px"
                  className="object-cover"
                />
              </div>

              {/* Featured Large Architectural Pool Photo extending right */}
              <div className="relative w-full md:-ml-4 lg:mr-[-150px] aspect-[16/11] sm:aspect-[1264/1000] max-h-[680px] overflow-hidden shadow-2xl">
                <Image
                  key={activePortfolio.mainImage}
                  src={activePortfolio.mainImage}
                  alt={activePortfolio.mainAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1150px"
                  className="object-cover transition-all duration-500"
                />

                {/* Subtle European project metadata caption */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-auto bg-[#07142B]/85 backdrop-blur-sm px-4 py-2.5 text-white border-l-2 border-[#FF8000]">
                  <p className="font-heading text-xs sm:text-sm font-semibold">
                    {activePortfolio.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-white/75 mt-0.5">
                    {activePortfolio.location} &bull; {activePortfolio.dimensions}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          OUR APPROACH TO WORK (4 Blue-Bordered Engineering Process Cards)
      ====================================================================== */}
      <section
        id="approach"
        className="bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1300px] px-4 sm:px-8 lg:px-4">
          <h2 className="uikit-h2 text-[#07142B] mb-9 sm:mb-12">
            {dict.approach.heading}
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.approach.steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col border border-[#07358B]/55 bg-white p-6 sm:p-7 min-h-[195px] transition-colors hover:border-[#07358B] hover:bg-[#F0F5FF]/35"
              >
                <div className="flex justify-end">
                  <span className="font-heading text-base font-bold text-[#07142B]">
                    {step.number}
                  </span>
                </div>
                <h3 className="uikit-h4 text-[#07142B] mt-1">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#07142B]/80">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          TESTIMONIALS SECTION ("Our clients say")
          Fixed section & card dimensions so layout never shifts regardless of quote length
      ====================================================================== */}
      <section className="relative flex h-[520px] sm:h-[540px] lg:h-[600px] items-center overflow-hidden">
        {/* Background Pool Terrace Photo + Dark Overlay */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/images/experts-main.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#07142B]/55" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1300px] px-4 sm:px-8 lg:px-4">
          <h2 className="uikit-h2 truncate text-white mb-6 sm:mb-9 lg:pl-16">
            {dict.testimonials.heading}
          </h2>

          {/* Centered White Quote Card with locked height & width */}
          <div className="relative mx-auto h-[350px] sm:h-[310px] lg:h-[300px] w-full max-w-[1040px] bg-white px-4 py-7 sm:px-12 sm:py-9 shadow-2xl">
            {/* Oversized UI Kit Pale Blue Quote Icon */}
            <svg
              className="pointer-events-none select-none absolute left-5 top-3 h-14 w-16 sm:left-10 sm:top-4 sm:h-20 sm:w-24 text-[#DCE6F7]"
              viewBox="0 0 96 76"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M0 76V42.4C0 28.5 3.4 17.7 10.2 10 17.1 2.3 26.8-0.9 39.2 0.3v15.8c-7.5 0.3-13 2.5-16.6 6.6-3.5 4.1-5.3 9.8-5.3 17.1H37V76H0zm56.8 0V42.4c0-13.9 3.4-24.7 10.2-32.4C73.9 2.3 83.6-0.9 96 0.3v15.8c-7.5 0.3-13 2.5-16.6 6.6-3.5 4.1-5.3 9.8-5.3 17.1h19.7V76H56.8z" />
            </svg>

            <div className="relative z-10 flex h-full w-full items-center justify-between gap-2 sm:gap-8">
              <button
                type="button"
                onClick={() => stepTestimonial(-1)}
                aria-label={dict.testimonials.prevLabel}
                className="shrink-0 p-2 text-[#07142B]/50 hover:text-[#FF8000] transition-colors cursor-pointer"
              >
                <svg
                  className="h-4 w-7"
                  viewBox="0 0 32 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M31 8H2M8 2L2 8l6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <blockquote className="flex h-full w-full flex-1 max-w-[740px] flex-col justify-between text-center overflow-hidden">
                <div className="testimonial-scroll flex flex-1 justify-center overflow-y-auto px-1">
                  <p className="my-auto w-full italic text-[13.5px] sm:text-[15px] leading-relaxed text-[#07142B]/85">
                    {activeTestimonial.quote}
                  </p>
                </div>
                <footer className="mt-3 shrink-0 min-h-[44px] flex flex-col justify-end">
                  <cite className="not-italic font-heading text-base font-semibold text-[#07142B] truncate">
                    {activeTestimonial.author}
                  </cite>
                  <span className="block text-xs text-[#07142B]/55 mt-0.5 truncate">
                    {activeTestimonial.location}
                  </span>
                </footer>
              </blockquote>

              <button
                type="button"
                onClick={() => stepTestimonial(1)}
                aria-label={dict.testimonials.nextLabel}
                className="shrink-0 p-2 text-[#07142B]/50 hover:text-[#FF8000] transition-colors cursor-pointer"
              >
                <svg
                  className="h-4 w-7"
                  viewBox="0 0 32 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M1 8h29M24 2l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CONTACT US SECTION (#F0F5FF light icy-blue background)
      ====================================================================== */}
      <section
        id="contacts"
        className="bg-[#F0F5FF] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1300px] px-4 sm:px-8 lg:px-4">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Sunset Pool Photo */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[600/668] w-full max-w-[600px] mx-auto overflow-hidden shadow-sm">
                <Image
                  src="/images/contact-pool.jpg"
                  alt="Sunset luxury swimming pool designed by ESpool"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-6">
              <div className="max-w-[520px] mx-auto lg:mx-0">
                <h2 className="uikit-h2 text-[#07142B]">
                  {dict.contact.heading}
                </h2>
                <p className="mt-3 mb-7 text-sm sm:text-[14.5px] leading-relaxed text-[#07142B]/75">
                  {dict.contact.subtitle}
                </p>

                <LeadForm
                  dict={dict}
                  locale={locale}
                  source="contact_section"
                  selectedService="general_estimate"
                  variant="section"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FOOTER (#07142B with subtle Europe silhouette map)
      ====================================================================== */}
      <footer className="relative overflow-hidden bg-[#07142B] text-white pt-14 pb-8 sm:pt-16 sm:pb-10">
        {/* Extracted Europe map silhouette centered behind columns */}
        <div
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center opacity-95"
          aria-hidden="true"
        >
          <div className="relative h-full w-full max-w-[1300px]">
            <Image
              src="/images/europe-map.png"
              alt=""
              fill
              sizes="1300px"
              className="object-contain object-center"
            />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1040px] px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-9 text-center md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
            {/* Column 1: Address */}
            <div className="px-4 py-2">
              <h3 className="font-heading text-base font-semibold text-white">
                {dict.footer.addressTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                {dict.footer.addressLine1}
                <br />
                {dict.footer.addressLine2}
              </p>
            </div>

            {/* Column 2: Follow us (UI Kit Social Icons) */}
            <div className="px-4 py-2">
              <h3 className="font-heading text-base font-semibold text-white">
                {dict.footer.followTitle}
              </h3>
              <div className="mt-3.5 flex items-center justify-center gap-3.5">
                {/* Telegram */}
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  onClick={() => trackEvent("social_click", { network: "telegram" })}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#07142B] hover:bg-[#FF8000] hover:text-white transition-colors"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M21.4 4.3c.3-.2.7.1.6.5l-3.2 15.1c-.1.5-.6.7-1 .4l-4.5-3.3-2.2 2.1c-.2.2-.6.1-.6-.3v-3.7l8.5-7.7c.2-.2 0-.4-.2-.3L8.3 13.7 3.9 12.3c-.5-.2-.5-.8 0-1l17.5-7z" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  onClick={() => trackEvent("social_click", { network: "facebook" })}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#07142B] hover:bg-[#FF8000] hover:text-white transition-colors"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  onClick={() => trackEvent("social_click", { network: "instagram" })}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#07142B] hover:bg-[#FF8000] hover:text-white transition-colors"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    aria-hidden="true"
                  >
                    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 3: Phone & E-mail */}
            <div className="px-4 py-2">
              <h3 className="font-heading text-base font-semibold text-white">
                {dict.footer.contactTitle}
              </h3>
              <div className="mt-3 space-y-1 text-sm text-white/80">
                <p>
                  <a
                    href="tel:+48061480088"
                    onClick={() => trackEvent("contact_link_click", { type: "phone" })}
                    className="hover:text-[#FF8000] transition-colors"
                  >
                    +48 061 480 088
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:espool@gmail.com"
                    onClick={() => trackEvent("contact_link_click", { type: "email" })}
                    className="hover:text-[#FF8000] transition-colors"
                  >
                    espool@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs text-white/55">
            <span>{dict.footer.rights}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              &bull;
            </span>
            <button
              type="button"
              onClick={() => setCookieBannerVisible(true)}
              className="underline hover:text-white transition-colors cursor-pointer"
            >
              {dict.footer.cookieSettings}
            </button>
          </div>
        </div>
      </footer>

      {/* UI Kit Application Modal */}
      <ApplicationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        dict={dict}
        locale={locale}
        selectedService={selectedService}
      />

      {/* EU / GDPR Analytics Consent Banner */}
      <CookieBanner
        dict={dict}
        visible={cookieBannerVisible}
        onClose={() => setCookieBannerVisible(false)}
      />
    </div>
  );
}
