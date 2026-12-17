"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { TRANSLATIONS, type Locale } from "@/data/translations";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/data/contact";
import LeadForm from "@/components/LeadForm";
import ApplicationModal from "@/components/ApplicationModal";
import CookieBanner from "@/components/CookieBanner";
import { getStoredConsent, trackEvent } from "@/lib/analytics";

const LOCALES: Locale[] = ["en", "be", "de", "pl", "es"];

export default function LandingPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const heroHeaderRef = useRef<HTMLElement | null>(null);
  const contactsRef = useRef<HTMLElement | null>(null);
  const [pastHeroHeader, setPastHeroHeader] = useState(false);
  const [contactsInView, setContactsInView] = useState(false);

  const [serviceIndex, setServiceIndex] = useState(0);
  const servicesTrackRef = useRef<HTMLDivElement | null>(null);

  const [portfolioIndex, setPortfolioIndex] = useState(0);
  const [isDraggingPortfolio, setIsDraggingPortfolio] = useState(false);
  const portfolioTrackRef = useRef<HTMLDivElement | null>(null);
  const portfolioDragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
  });
  const portfolioAnimFrameRef = useRef<number | null>(null);
  const programmaticScrollUntilRef = useRef(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("general");
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);

  const dict = TRANSLATIONS[locale];
  const portfolioItems = dict.portfolio.items;

  const testimonialItems = dict.testimonials.items;
  const activeTestimonialIdx = testimonialIndex % testimonialItems.length;

  const showMobileActionBar =
    pastHeroHeader && !contactsInView && !cookieBannerVisible;

  useEffect(() => {
    if (getStoredConsent() === null) {
      setCookieBannerVisible(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const headerEl = heroHeaderRef.current;
    const contactsEl = contactsRef.current;
    if (headerEl === null || contactsEl === null) {
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === headerEl) {
          setPastHeroHeader(!entry.isIntersecting);
        } else {
          setContactsInView(entry.isIntersecting);
        }
      }
    });
    observer.observe(headerEl);
    observer.observe(contactsEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!langMenuOpen && !mobileMenuOpen) {
      return;
    }
    function onPointerDown(e: PointerEvent) {
      if (
        langMenuRef.current !== null &&
        e.target instanceof Node &&
        !langMenuRef.current.contains(e.target)
      ) {
        setLangMenuOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [langMenuOpen, mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (portfolioAnimFrameRef.current !== null) {
        window.cancelAnimationFrame(portfolioAnimFrameRef.current);
      }
    };
  }, []);

  function cancelPortfolioAnimation() {
    if (portfolioAnimFrameRef.current !== null) {
      window.cancelAnimationFrame(portfolioAnimFrameRef.current);
      portfolioAnimFrameRef.current = null;
    }
  }

  function animatePortfolioScroll(track: HTMLDivElement, targetLeft: number) {
    cancelPortfolioAnimation();

    const startLeft = track.scrollLeft;
    const distance = targetLeft - startLeft;
    if (Math.abs(distance) < 1) {
      track.scrollLeft = targetLeft;
      return;
    }

    const durationMs = 520;
    const startTime = performance.now();
    programmaticScrollUntilRef.current = Date.now() + durationMs + 120;

    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      track.scrollLeft = startLeft + distance * eased;

      if (progress < 1) {
        portfolioAnimFrameRef.current = window.requestAnimationFrame(step);
      } else {
        portfolioAnimFrameRef.current = null;
      }
    }

    portfolioAnimFrameRef.current = window.requestAnimationFrame(step);
  }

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

  function handleServicesScroll() {
    const track = servicesTrackRef.current;
    if (track === null) {
      return;
    }
    const cards = track.querySelectorAll<HTMLElement>("[data-service-card]");
    if (cards.length === 0) {
      return;
    }

    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) {
      setServiceIndex(cards.length - 1);
      return;
    }

    const firstOffset = cards[0].offsetLeft;
    let closestIdx = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, idx) => {
      const distance = Math.abs(
        track.scrollLeft - (card.offsetLeft - firstOffset)
      );
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIdx = idx;
      }
    });
    setServiceIndex(closestIdx);
  }

  function scrollToServiceCard(targetIdx: number) {
    const track = servicesTrackRef.current;
    if (track === null) {
      return;
    }
    const cards = track.querySelectorAll<HTMLElement>("[data-service-card]");
    const targetCard = cards[targetIdx];
    if (targetCard === undefined) {
      return;
    }
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    track.scrollTo({
      left: targetCard.offsetLeft - cards[0].offsetLeft,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    setServiceIndex(targetIdx);
    trackEvent("services_navigate", {
      service: dict.services.items[targetIdx].id,
      locale,
    });
  }

  function scrollToPortfolioCard(
    targetIdx: number,
    navigationSource: "prev" | "next" | "indicator" | "card"
  ) {
    const boundedIdx =
      ((targetIdx % portfolioItems.length) + portfolioItems.length) %
      portfolioItems.length;
    const track = portfolioTrackRef.current;

    if (track !== null) {
      const cards = track.querySelectorAll<HTMLElement>("[data-portfolio-card]");
      const targetCard = cards[boundedIdx];
      if (targetCard !== undefined) {
        const firstOffset = cards[0]?.offsetLeft ?? 0;
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        const desiredLeft = Math.min(
          maxScroll,
          Math.max(0, targetCard.offsetLeft - firstOffset)
        );
        animatePortfolioScroll(track, desiredLeft);
      }
    }

    setPortfolioIndex(boundedIdx);
    trackEvent("portfolio_navigate", {
      project: portfolioItems[boundedIdx].id,
      direction: navigationSource,
    });
  }

  function stepPortfolio(direction: -1 | 1) {
    const nextIdx =
      (portfolioIndex + direction + portfolioItems.length) %
      portfolioItems.length;
    scrollToPortfolioCard(nextIdx, direction === 1 ? "next" : "prev");
  }

  function handlePortfolioScroll() {
    if (Date.now() < programmaticScrollUntilRef.current) {
      return;
    }

    const track = portfolioTrackRef.current;
    if (track === null) {
      return;
    }

    const cards = track.querySelectorAll<HTMLElement>("[data-portfolio-card]");
    if (cards.length === 0) {
      return;
    }

    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 12) {
      setPortfolioIndex((prev) =>
        prev >= Math.max(0, cards.length - 3) ? prev : cards.length - 1
      );
      return;
    }

    const firstOffset = cards[0].offsetLeft;
    let closestIdx = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, idx) => {
      const cardStart = card.offsetLeft - firstOffset;
      const distance = Math.abs(track.scrollLeft - cardStart);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIdx = idx;
      }
    });

    setPortfolioIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  }

  function handlePortfolioPointerDown(
    event: React.PointerEvent<HTMLDivElement>
  ) {
    if (event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }
    const track = portfolioTrackRef.current;
    if (track === null) {
      return;
    }
    cancelPortfolioAnimation();
    portfolioDragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
    };
    setIsDraggingPortfolio(true);
  }

  function handlePortfolioPointerMove(
    event: React.PointerEvent<HTMLDivElement>
  ) {
    if (!portfolioDragRef.current.active) {
      return;
    }
    const track = portfolioTrackRef.current;
    if (track === null) {
      return;
    }
    const deltaX = event.clientX - portfolioDragRef.current.startX;
    if (Math.abs(deltaX) > 6) {
      portfolioDragRef.current.moved = true;
    }
    programmaticScrollUntilRef.current = 0;
    track.scrollLeft = portfolioDragRef.current.startScrollLeft - deltaX;
  }

  function handlePortfolioPointerEnd() {
    if (!portfolioDragRef.current.active) {
      return;
    }
    portfolioDragRef.current.active = false;
    setIsDraggingPortfolio(false);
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
    { href: "#services", label: dict.nav.services },
    { href: "#about", label: dict.nav.about },
    { href: "#portfolio", label: dict.nav.portfolio },
    { href: "#approach", label: dict.nav.approach },
    { href: "#contacts", label: dict.nav.contacts },
  ];

  function renderDesktopNavLinks(location: "hero" | "sticky") {
    return navItems.map((item) => (
      <a
        key={item.href}
        href={item.href}
        onClick={() =>
          trackEvent("nav_click", {
            section: item.href.replace("#", ""),
            device: "desktop",
            location,
          })
        }
        className="text-[15px] font-normal text-white/90 hover:text-white transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#FF8000] hover:after:w-full after:transition-all"
      >
        {item.label}
      </a>
    ));
  }

  function renderHamburgerButton() {
    return (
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
    );
  }

  function renderMobileNav() {
    return (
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
    );
  }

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
            <header
              ref={heroHeaderRef}
              className="relative z-20 border-b border-white/20"
            >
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
                  {renderDesktopNavLinks("hero")}
                </nav>

                {/* Language Switcher + Mobile Hamburger */}
                <div className="flex items-center gap-3">
                  <div ref={langMenuRef} className="relative">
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

                  {renderHamburgerButton()}
                </div>
              </div>

              {/* Mobile Navigation Drawer (moves to the compact header once this one scrolls away) */}
              {mobileMenuOpen && !pastHeroHeader && renderMobileNav()}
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

          {/* Phones: swipeable snap carousel with the next card peeking in.
              Tablet+: flex-wrap (not grid) so an odd last card is centered instead of leaving a gap */}
          <div
            ref={servicesTrackRef}
            onScroll={handleServicesScroll}
            role="region"
            aria-label={dict.services.heading}
            className="services-scroll -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-1 pb-6 md:mx-0 md:flex-wrap md:justify-center md:gap-6 md:overflow-visible md:p-0 lg:gap-5"
          >
            {dict.services.items.map((service) => (
              <article
                key={service.id}
                data-service-card
                className="flex w-[85%] max-w-[420px] shrink-0 snap-start flex-col bg-white shadow-[0_14px_34px_rgba(7,20,43,0.07)] transition-transform duration-200 md:w-[calc((100%-1.5rem)/2)] md:max-w-none md:hover:-translate-y-1 lg:w-[calc((100%-2.5rem)/3)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#07142B] md:aspect-[420/400]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 85vw, (max-width: 1024px) 50vw, 420px"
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

          <div className="flex items-center justify-center gap-1 md:hidden">
            {dict.services.items.map((service, idx) => {
              const isActive = idx === serviceIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToServiceCard(idx)}
                  aria-label={service.title}
                  aria-current={isActive ? "true" : undefined}
                  className="flex h-10 items-center px-2 cursor-pointer"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      isActive ? "w-6 bg-[#FF8000]" : "w-2 bg-[#07142B]/25"
                    }`}
                  />
                </button>
              );
            })}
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
          Horizontally scrollable multi-card showcase of completed European pools
      ====================================================================== */}
      <section
        id="portfolio"
        className="relative isolate overflow-hidden bg-[#07142B] py-16 sm:py-24 lg:py-28"
      >
        {/* Ambient water-light glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#07358B]/45 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 right-[-10%] -z-10 h-[460px] w-[460px] rounded-full bg-[#FF8000]/10 blur-[120px]"
        />

        <div className="mx-auto max-w-[1300px] px-4 sm:px-8 lg:px-4">
          {/* Heading & Subtitle */}
          <div className="mb-10 max-w-[640px] sm:mb-12">
            <h2 className="uikit-h2 text-white">{dict.portfolio.heading}</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-[15px]">
              {dict.portfolio.subtitle}
            </p>
          </div>
        </div>

        {/* Full-bleed horizontally scrollable track with always-visible left/right arrow buttons */}
        <div className="relative">
          <button
            type="button"
            onClick={() => stepPortfolio(-1)}
            aria-label={dict.portfolio.prevLabel}
            className="group absolute left-3 top-1/2 z-20 hidden sm:inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/30 bg-[#FF8000] text-white shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-105 hover:border-white/60 hover:bg-[#FFB700] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07142B] sm:left-6 sm:h-12 sm:w-12 cursor-pointer"
          >
            <svg
              className="h-5 w-5 transition-transform group-hover:-translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => stepPortfolio(1)}
            aria-label={dict.portfolio.nextLabel}
            className="group absolute right-3 top-1/2 z-20 hidden sm:inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/30 bg-[#FF8000] text-white shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-105 hover:border-white/60 hover:bg-[#FFB700] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07142B] sm:right-6 sm:h-12 sm:w-12 cursor-pointer"
          >
            <svg
              className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div
            ref={portfolioTrackRef}
            onScroll={handlePortfolioScroll}
            onWheel={cancelPortfolioAnimation}
            onTouchStart={cancelPortfolioAnimation}
            onPointerDown={handlePortfolioPointerDown}
            onPointerMove={handlePortfolioPointerMove}
            onPointerUp={handlePortfolioPointerEnd}
            onPointerLeave={handlePortfolioPointerEnd}
            onPointerCancel={handlePortfolioPointerEnd}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                stepPortfolio(1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                stepPortfolio(-1);
              }
            }}
            tabIndex={0}
            role="region"
            aria-label={dict.portfolio.heading}
            className={`portfolio-scroll flex gap-4 overflow-x-auto px-4 pb-2 pt-1 sm:gap-6 sm:px-8 lg:px-[max(1rem,calc((100vw_-_1300px)/2_+_1rem))] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF8000] ${
              isDraggingPortfolio
                ? "cursor-grabbing select-none"
                : "cursor-grab"
            }`}
          >
            {portfolioItems.map((item, idx) => {
              const isActive = idx === portfolioIndex;
              return (
                <article
                  key={item.id}
                  data-portfolio-card
                  onClick={() => {
                    if (!portfolioDragRef.current.moved) {
                      scrollToPortfolioCard(idx, "card");
                    }
                  }}
                  className={`group relative aspect-[4/5] w-[78vw] max-w-[340px] shrink-0 overflow-hidden rounded-2xl bg-[#10294F] transition-all duration-500 sm:w-[340px] sm:max-w-none lg:w-[400px] ${
                    isActive
                      ? "ring-2 ring-[#FF8000]/80 shadow-[0_30px_60px_-20px_rgba(255,128,0,0.35)]"
                      : "ring-1 ring-white/10 hover:ring-white/30"
                  }`}
                >
                  <Image
                    src={item.mainImage}
                    alt={item.mainAlt}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 340px, 400px"
                    className={`object-cover ${
                      item.imagePosition ?? "object-center"
                    } select-none transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07142B] via-[#07142B]/35 to-transparent" />

                  {/* Top row: project number */}
                  <div className="absolute inset-x-4 top-4 flex items-start justify-between sm:inset-x-5 sm:top-5">
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-heading text-xs font-semibold tracking-wider text-white backdrop-blur-md">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom: project details over the photo */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FFB700]">
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z" strokeLinejoin="round" />
                        <circle cx="12" cy="9.5" r="2.5" />
                      </svg>
                      {item.location}
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] text-white/85 backdrop-blur-md sm:text-xs">
                      {item.dimensions}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Counter + segmented, clickable progress bar */}
        <div className="mx-auto mt-8 flex max-w-[1300px] items-center gap-5 px-4 sm:mt-10 sm:px-8 lg:px-4">
          <span
            aria-live="polite"
            className="shrink-0 font-heading text-sm font-semibold tabular-nums text-white"
          >
            {String(portfolioIndex + 1).padStart(2, "0")}
            <span className="text-white/35">
              {" "}/ {String(portfolioItems.length).padStart(2, "0")}
            </span>
          </span>
          <div className="flex flex-1 items-center gap-1.5 sm:max-w-[420px]">
            {portfolioItems.map((item, idx) => {
              const isActive = idx === portfolioIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToPortfolioCard(idx, "indicator")}
                  aria-label={`${item.title} (${idx + 1}/${portfolioItems.length})`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex-1 py-3 cursor-pointer"
                >
                  <span
                    className={`block h-[3px] rounded-full transition-colors duration-300 ${
                      isActive
                        ? "bg-[#FF8000]"
                        : idx < portfolioIndex
                        ? "bg-white/45 group-hover:bg-white/70"
                        : "bg-white/15 group-hover:bg-white/40"
                    }`}
                  />
                </button>
              );
            })}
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
          All quotes share one grid cell, so the card is always as tall as the longest
          quote and switching reviews never shifts the layout (in any language or width)
      ====================================================================== */}
      <section className="relative flex min-h-[520px] sm:min-h-[540px] lg:min-h-[600px] items-center overflow-hidden py-14 sm:py-16">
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
          <h2 className="uikit-h2 text-white mb-6 sm:mb-9 lg:pl-16">
            {dict.testimonials.heading}
          </h2>

          {/* Centered White Quote Card */}
          <div className="relative mx-auto w-full max-w-[1040px] bg-white px-5 pt-14 pb-5 sm:min-h-[310px] sm:px-12 sm:py-9 lg:min-h-[300px] shadow-2xl">
            {/* Oversized UI Kit Pale Blue Quote Icon */}
            <svg
              className="pointer-events-none select-none absolute left-5 top-3 h-10 w-12 sm:left-10 sm:top-4 sm:h-20 sm:w-24 text-[#DCE6F7]"
              viewBox="0 0 96 76"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M0 76V42.4C0 28.5 3.4 17.7 10.2 10 17.1 2.3 26.8-0.9 39.2 0.3v15.8c-7.5 0.3-13 2.5-16.6 6.6-3.5 4.1-5.3 9.8-5.3 17.1H37V76H0zm56.8 0V42.4c0-13.9 3.4-24.7 10.2-32.4C73.9 2.3 83.6-0.9 96 0.3v15.8c-7.5 0.3-13 2.5-16.6 6.6-3.5 4.1-5.3 9.8-5.3 17.1h19.7V76H56.8z" />
            </svg>

            <div className="relative z-10 flex w-full flex-wrap items-center justify-center gap-x-10 gap-y-3 sm:min-h-[232px] sm:flex-nowrap sm:justify-between sm:gap-8">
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

              <div
                aria-live="polite"
                className="order-first grid w-full max-w-[740px] sm:order-none sm:flex-1"
              >
                {testimonialItems.map((item, idx) => {
                  const isActive = idx === activeTestimonialIdx;
                  return (
                    <blockquote
                      key={item.id}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 flex flex-col justify-center text-center transition-[opacity,visibility] duration-300 ${
                        isActive ? "visible opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      <p className="italic text-[13.5px] sm:text-[15px] leading-relaxed text-[#07142B]/85">
                        {item.quote}
                      </p>
                      <footer className="mt-4 flex flex-col">
                        <cite className="not-italic font-heading text-base font-semibold text-[#07142B]">
                          {item.author}
                        </cite>
                        <span className="block text-xs text-[#07142B]/55 mt-0.5">
                          {item.location}
                        </span>
                      </footer>
                    </blockquote>
                  );
                })}
              </div>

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
        ref={contactsRef}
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
      {/* Extra bottom padding below lg keeps the mobile action bar from covering footer content */}
      <footer className="relative overflow-hidden bg-[#07142B] text-white pt-14 pb-28 sm:pt-16 lg:pb-10">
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
                    href={`tel:${CONTACT_PHONE}`}
                    onClick={() => trackEvent("contact_link_click", { type: "phone" })}
                    className="hover:text-[#FF8000] transition-colors"
                  >
                    {CONTACT_PHONE}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    onClick={() => trackEvent("contact_link_click", { type: "email" })}
                    className="hover:text-[#FF8000] transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs text-white/55">
            <span>
              &copy; ESpool. {dict.footer.rights}
            </span>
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

      {/* Compact sticky header: slides in once the hero header has scrolled out of view */}
      <div
        inert={!pastHeroHeader}
        className={`fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#07142B]/90 shadow-[0_8px_24px_rgba(7,20,43,0.25)] backdrop-blur-md transition-transform duration-300 ${
          pastHeroHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto flex max-w-[1300px] items-center justify-between px-4 py-3 sm:px-8 lg:px-4">
          <a
            href="#"
            className="font-heading text-xl font-bold tracking-tight text-white"
          >
            ESpool
          </a>

          <nav
            aria-label="Primary (compact)"
            className="hidden lg:flex items-center gap-9"
          >
            {renderDesktopNavLinks("sticky")}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <button
                type="button"
                onClick={() => openOrderModal("turnkey_pool", "sticky_header")}
                className="uikit-btn-primary py-2.5! px-6!"
              >
                {dict.hero.cta}
              </button>
            </div>
            {renderHamburgerButton()}
          </div>
        </div>

        {mobileMenuOpen && pastHeroHeader && renderMobileNav()}
      </div>

      {/* Mobile Call / Order action bar */}
      <div
        inert={!showMobileActionBar}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#07142B]/95 px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 lg:hidden ${
          showMobileActionBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a
            href={`tel:${CONTACT_PHONE}`}
            onClick={() =>
              trackEvent("contact_link_click", { type: "phone", location: "mobile_bar" })
            }
            className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-white/30 px-3 text-[0.9375rem] font-medium text-white transition-colors hover:border-[#FF8000] hover:text-[#FF8000]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
              />
            </svg>
            {dict.nav.call}
          </a>
          <button
            type="button"
            onClick={() => openOrderModal("turnkey_pool", "mobile_bar")}
            className="uikit-btn-primary w-full px-3!"
          >
            {dict.hero.cta}
          </button>
        </div>
      </div>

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
