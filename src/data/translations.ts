export type Locale = "en" | "de" | "pl" | "es" | "be";

export interface ServiceItem {
  id: "construction" | "designing" | "servicing";
  title: string;
  image: string;
  imageAlt: string;
  intro: string;
  bullets?: string[];
  paragraphs?: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  location: string;
  dimensions: string;
  mainImage: string;
  mainAlt: string;
  imagePosition?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  location: string;
  quote: string;
}

export interface Dictionary {
  localeLabel: string;
  nav: {
    about: string;
    services: string;
    approach: string;
    portfolio: string;
    contacts: string;
    call: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    stats: {
      experienceValue: string;
      experienceLabel: string;
      clientsValue: string;
      clientsLabel: string;
      projectsValue: string;
      projectsLabel: string;
    };
  };
  services: {
    heading: string;
    cta: string;
    items: ServiceItem[];
  };
  experts: {
    heading: string;
    paragraph1: string;
    paragraph2: string;
    cta: string;
  };
  portfolio: {
    heading: string;
    subtitle: string;
    prevLabel: string;
    nextLabel: string;
    items: PortfolioItem[];
  };
  approach: {
    heading: string;
    steps: ProcessStep[];
  };
  testimonials: {
    heading: string;
    prevLabel: string;
    nextLabel: string;
    items: TestimonialItem[];
  };
  contact: {
    heading: string;
    subtitle: string;
    cta: string;
  };
  modal: {
    heading: string;
    cta: string;
    privacyNotice: string;
    closeLabel: string;
  };
  form: {
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    errors: {
      nameRequired: string;
      emailInvalid: string;
      phoneInvalid: string;
      genericError: string;
    };
  };
  footer: {
    addressTitle: string;
    addressLine1: string;
    addressLine2: string;
    followTitle: string;
    contactTitle: string;
    rights: string;
    cookieSettings: string;
  };
  cookies: {
    message: string;
    acceptAll: string;
    essentialOnly: string;
  };
}

export const TRANSLATIONS: Record<Locale, Dictionary> = {
  en: {
    localeLabel: "En",
    nav: {
      about: "About us",
      services: "Services",
      approach: "How we work",
      portfolio: "Portfolio",
      contacts: "Contacts",
      call: "Call us",
    },
    hero: {
      title: "Your new swimming pool is waiting for you",
      subtitle:
        "We deliver complete swimming pool solutions: from design and installation to commissioning and maintenance",
      cta: "Order now",
      stats: {
        experienceValue: "10+",
        experienceLabel: "work experience",
        clientsValue: "210+",
        clientsLabel: "happy clients",
        projectsValue: "170+",
        projectsLabel: "projects designed",
      },
    },
    services: {
      heading: "We can help you with:",
      cta: "Order now",
      items: [
        {
          id: "construction",
          title: "Construction",
          image: "/images/service-construction.jpg",
          imageAlt: "Engineers assembling reinforced steel foundation for a concrete swimming pool",
          intro:
            "Before engaging in construction, it is important to consider the following points:",
          bullets: [
            "Place of operation and purpose of the object.",
            "Configuration, design and its dimensions.",
            "Necessary equipment.",
            "Finishing material.",
          ],
        },
        {
          id: "designing",
          title: "Designing",
          image: "/images/service-designing.jpg",
          imageAlt: "Architectural swimming pool blueprints and premium decking material samples",
          intro:
            "Our company develops project documentation for objects of any complexity. Design work is carried out in several sections: reinforcement, structural engineering, water treatment, architectural section, and equipment layout schematics.",
        },
        {
          id: "servicing",
          title: "Servicing",
          image: "/images/service-servicing.jpg",
          imageAlt: "High-efficiency swimming pool filtration manifold, valves and circulation pipes",
          intro:
            "Long-term and full-fledged operation of a pool, fountain, sauna, or hammam directly depends on the equipment and accessories used. Our company ESpool offers a wide range of products and accessories from well-known global manufacturers.",
        },
      ],
    },
    experts: {
      heading: "Experts in the field of swimming pools",
      paragraph1:
        "ESpool - professionals in the field of construction, maintenance, and design of pools with over 10 years of experience. We guarantee high quality and adhere to project deadlines. ESpool operates throughout the EU territory.",
      paragraph2:
        "The main feature of our company is turnkey pool construction. We are also ready to perform repairs on your pool and equipment.",
      cta: "Order now",
    },
    portfolio: {
      heading: "Our portfolio",
      subtitle:
        "Browse completed residential, rooftop, and resort swimming pools across Europe — swipe, drag, or use the arrows to explore.",
      prevLabel: "Previous project",
      nextLabel: "Next project",
      items: [
        {
          id: "munich-villa",
          title: "Contemporary Glass Villa Pool",
          location: "Munich, Germany",
          dimensions: "12 × 5 m • Mosaic Overflow",
          mainImage: "/images/portfolio-villa.jpg",
          mainAlt: "Modern glass-fronted European villa with turquoise mosaic swimming pool",
        },
        {
          id: "marbella-sunset",
          title: "Sunset Resort Terrace Pool",
          location: "Marbella, Spain",
          dimensions: "15 × 6 m • Saltwater Skimmer",
          mainImage: "/images/contact-pool.jpg",
          mainAlt: "Luxury outdoor swimming pool at sunset with loungers and umbrellas",
        },
        {
          id: "krakow-residence",
          title: "Private Woodland Residence Pool",
          location: "Kraków, Poland",
          dimensions: "10 × 4.5 m • Heated Stone Deck",
          mainImage: "/images/experts-main.jpg",
          mainAlt: "Secluded stone-deck residential pool surrounded by lush greenery",
          imagePosition: "object-[50%_65%]",
        },
        {
          id: "milan-rooftop",
          title: "Skyline Rooftop Infinity Pool",
          location: "Milan, Italy",
          dimensions: "16 × 4 m • Panoramic Mosaic Edge",
          mainImage: "/images/hero-front.jpg",
          mainAlt: "Luxury rooftop infinity pool overlooking city skyline",
          imagePosition: "object-[50%_72%]",
        },
        {
          id: "vienna-wellness",
          title: "Tropical Courtyard & Horizon Pool",
          location: "Vienna, Austria",
          dimensions: "14 × 4 m • Counter-Current System",
          mainImage: "/images/experts-garden.jpg",
          mainAlt: "Landscaped garden swimming pool with natural stone coping",
        },
        {
          id: "prague-lap",
          title: "Indoor Wellness & Training Pool",
          location: "Prague, Czechia",
          dimensions: "25 × 8 m • 4-Lane Indoor Natatorium",
          mainImage: "/images/experts-lanes.jpg",
          mainAlt: "Indoor multi-lane competition and wellness swimming pool",
        },
      ],
    },
    approach: {
      heading: "Our approach to work:",
      steps: [
        {
          number: "01",
          title: "Field visit",
          description:
            "Our specialists take measurements and consult with the client.",
        },
        {
          number: "02",
          title: "Design",
          description:
            "Planning construction work, selecting materials, calculating strength, reinforcing, and creating a design project.",
        },
        {
          number: "03",
          title: "Installation work",
          description:
            "Manufacturing the bowl, installing of embedded parts, equipment installation.",
        },
        {
          number: "04",
          title: "Commissioning work",
          description:
            "Checking waterproofing, shut-off fittings, equipment startup.",
        },
      ],
    },
    testimonials: {
      heading: "Our clients say",
      prevLabel: "Previous review",
      nextLabel: "Next review",
      items: [
        {
          id: "nikola-schmidt",
          author: "Nikola Schmidt",
          location: "Berlin, Germany",
          quote:
            "I am very pleased with the work of the company that built my pool. They demonstrated professionalism at every stage of the process, from planning and material selection to the final installation. The result exceeded my expectations, and now I have a beautiful pool that brings me immense joy. Thank you very much for the excellent work!",
        },
        {
          id: "marek-kowalski",
          author: "Marek Kowalski",
          location: "Kraków, Poland",
          quote:
            "ESpool handled our turnkey backyard pool from soil engineering to automated UV water treatment without a single delay. Even after two winters our mosaic finish and heat-pump system run flawlessly.",
        },
        {
          id: "claire-dubois",
          author: "Claire Dubois",
          location: "Lyon, France",
          quote:
            "What impressed us most was the precision of the architectural blueprints and clean installation crew. Our infinity pool integrates seamlessly with our terrace and uses remarkably little energy.",
        },
      ],
    },
    contact: {
      heading: "Contact us",
      subtitle:
        "For more information or to request an estimate for service, contact our professional pool service technicians.",
      cta: "Order now",
    },
    modal: {
      heading: "Submit your application:",
      cta: "Contact me",
      privacyNotice:
        "By clicking the submit button, you agree to the terms of the privacy policy",
      closeLabel: "Close dialog",
    },
    form: {
      namePlaceholder: "name",
      emailPlaceholder: "e-mail",
      phonePlaceholder: "phone",
      messagePlaceholder: "Describe the question you are interested in",
      submitting: "Sending...",
      successTitle: "Application received!",
      successBody:
        "Thank you! An ESpool engineer will contact you within 1 business day with a tailored estimate.",
      errors: {
        nameRequired: "Please enter your name",
        emailInvalid: "Incorrect email address entered",
        phoneInvalid: "Incorrect phone number entered",
        genericError: "Could not send request. Please try again.",
      },
    },
    footer: {
      addressTitle: "Address",
      addressLine1: "30-120, Lesnaya str. 2",
      addressLine2: "Krakow, Poland",
      followTitle: "Follow us",
      contactTitle: "Phone & E-mail",
      rights: "All rights reserved",
      cookieSettings: "Cookie preferences",
    },
    cookies: {
      message:
        "We use privacy-friendly analytics (Vercel Analytics & Google Analytics) to improve our pool services across the EU.",
      acceptAll: "Accept analytics",
      essentialOnly: "Essential only",
    },
  },
  de: {
    localeLabel: "De",
    nav: {
      about: "Über uns",
      services: "Leistungen",
      approach: "Arbeitsweise",
      portfolio: "Portfolio",
      contacts: "Kontakt",
      call: "Anrufen",
    },
    hero: {
      title: "Ihr neuer Swimmingpool wartet auf Sie",
      subtitle:
        "Wir liefern schlüsselfertige Pool-Lösungen in ganz Europa: von Planung und Bau bis zur Inbetriebnahme und Wartung",
      cta: "Jetzt anfragen",
      stats: {
        experienceValue: "10+",
        experienceLabel: "Jahre Erfahrung",
        clientsValue: "210+",
        clientsLabel: "zufriedene Kunden",
        projectsValue: "170+",
        projectsLabel: "geplante Projekte",
      },
    },
    services: {
      heading: "Wir unterstützen Sie bei:",
      cta: "Jetzt anfragen",
      items: [
        {
          id: "construction",
          title: "Poolbau",
          image: "/images/service-construction.jpg",
          imageAlt: "Stahlbeton-Fundamentarbeiten für einen Swimmingpool",
          intro:
            "Vor Baubeginn berücksichtigen unsere Ingenieure folgende Schlüsselfaktoren:",
          bullets: [
            "Einsatzort und Nutzungszweck der Anlage.",
            "Formgebung, Design und exakte Abmessungen.",
            "Erforderliche Filter- und Heiztechnik.",
            "Hochwertige Auskleidungs- und Oberflächenelemente.",
          ],
        },
        {
          id: "designing",
          title: "Planung",
          image: "/images/service-designing.jpg",
          imageAlt: "Architekturpläne und Materialmuster für Schwimmbäder",
          intro:
            "Unser Ingenieurbüro erstellt vollständige Projektdokumentationen jeder Komplexität: Bewehrungspläne, Statik, Wasseraufbereitung, Architekturkonzept und Technik-Schemata.",
        },
        {
          id: "servicing",
          title: "Wartung & Technik",
          image: "/images/service-servicing.jpg",
          imageAlt: "Pool-Filteranlage, Rohrleitungen und Ventile",
          intro:
            "Der langlebige Betrieb von Pool, Sauna oder Hammam hängt direkt von der eingesetzten Technik ab. ESpool liefert erstklassige Komponenten führender europäischer und globaler Hersteller.",
        },
      ],
    },
    experts: {
      heading: "Experten im Bereich Schwimmbadbau",
      paragraph1:
        "ESpool – Ihre Spezialisten für Bau, Wartung und Planung von Schwimmbädern mit über 10 Jahren Erfahrung. Wir garantieren höchste Qualität und Termintreue im gesamten Gebiet der Europäischen Union.",
      paragraph2:
        "Unser Schwerpunkt liegt auf dem schlüsselfertigen Poolbau. Darüber hinaus übernehmen wir fachgerechte Sanierungen und Reparaturen Ihres Pools sowie der Technik.",
      cta: "Jetzt anfragen",
    },
    portfolio: {
      heading: "Unser Portfolio",
      subtitle:
        "Entdecken Sie realisierte Privat-, Dachterrassen- und Resortpools in ganz Europa – zum Durchscrollen, Wischen oder Blättern.",
      prevLabel: "Vorheriges Projekt",
      nextLabel: "Nächstes Projekt",
      items: [
        {
          id: "munich-villa",
          title: "Moderne Glasvilla mit Überlaufpool",
          location: "München, Deutschland",
          dimensions: "12 × 5 m • Glasmosaik",
          mainImage: "/images/portfolio-villa.jpg",
          mainAlt: "Moderne europäische Villa mit türkisfarbenem Mosaikpool",
        },
        {
          id: "marbella-sunset",
          title: "Sunset-Resort Terrassenpool",
          location: "Marbella, Spanien",
          dimensions: "15 × 6 m • Salzwasser-System",
          mainImage: "/images/contact-pool.jpg",
          mainAlt: "Luxuspool bei Sonnenuntergang",
        },
        {
          id: "krakow-residence",
          title: "Privatresidenz Natursteinpool",
          location: "Krakau, Polen",
          dimensions: "10 × 4,5 m • Wärmepumpe",
          mainImage: "/images/experts-main.jpg",
          mainAlt: "Privater Außenpool im Grünen",
          imagePosition: "object-[50%_65%]",
        },
        {
          id: "milan-rooftop",
          title: "Panorama-Dachterrassen-Infinitypool",
          location: "Mailand, Italien",
          dimensions: "16 × 4 m • Infinity-Mosaikkante",
          mainImage: "/images/hero-front.jpg",
          mainAlt: "Luxuriöser Rooftop-Infinitypool mit Blick auf die Skyline",
          imagePosition: "object-[50%_72%]",
        },
        {
          id: "vienna-wellness",
          title: "Garten- & Horizontbecken",
          location: "Wien, Österreich",
          dimensions: "14 × 4 m • Gegenstromanlage",
          mainImage: "/images/experts-garden.jpg",
          mainAlt: "Gartenpool mit Natursteinumrandung",
        },
        {
          id: "prague-lap",
          title: "Indoor-Sport- & Wellnesshalle",
          location: "Prag, Tschechien",
          dimensions: "25 × 8 m • 4-Bahnen-Schwimmhalle",
          mainImage: "/images/experts-lanes.jpg",
          mainAlt: "Hallenbad mit mehreren Schwimmbahnen",
        },
      ],
    },
    approach: {
      heading: "Unsere Arbeitsweise:",
      steps: [
        {
          number: "01",
          title: "Vor-Ort-Termin",
          description:
            "Unsere Spezialisten nehmen vor Ort Maß und beraten Sie individuell.",
        },
        {
          number: "02",
          title: "Konzept & Statik",
          description:
            "Bauplanung, Materialauswahl, Festigkeitsberechnung, Bewehrung und Designprojekt.",
        },
        {
          number: "03",
          title: "Montagearbeiten",
          description:
            "Fertigung des Beckens, Einbau der Einbauteile sowie Installation der Pooltechnik.",
        },
        {
          number: "04",
          title: "Inbetriebnahme",
          description:
            "Prüfung der Abdichtung, Armaturenkontrolle und vollständiger Systemstart.",
        },
      ],
    },
    testimonials: {
      heading: "Das sagen unsere Kunden",
      prevLabel: "Vorherige Bewertung",
      nextLabel: "Nächste Bewertung",
      items: [
        {
          id: "nikola-schmidt",
          author: "Nikola Schmidt",
          location: "Berlin, Deutschland",
          quote:
            "Ich bin mit der Arbeit des Teams beim Bau meines Pools äußerst zufrieden. In jeder Phase – von der Planung über die Materialauswahl bis zur Endmontage – zeigte ESpool höchste Professionalität. Das Ergebnis hat meine Erwartungen übertroffen!",
        },
        {
          id: "marek-kowalski",
          author: "Marek Kowalski",
          location: "Krakau, Polen",
          quote:
            "ESpool hat unseren schlüsselfertigen Gartenpool inklusive UV-Wasseraufbereitung absolut termingerecht realisiert. Auch nach zwei Wintern läuft alles perfekt.",
        },
        {
          id: "claire-dubois",
          author: "Claire Dubois",
          location: "Lyon, Frankreich",
          quote:
            "Besonders beeindruckt hat uns die Präzision der Baupläne und die saubere Umsetzung vor Ort. Unser Infinity-Pool fügt sich nahtlos in die Terrasse ein.",
        },
      ],
    },
    contact: {
      heading: "Kontaktieren Sie uns",
      subtitle:
        "Für weitere Informationen oder ein unverbindliches Angebot kontaktieren Sie unsere Schwimmbad-Fachingenieure.",
      cta: "Jetzt anfragen",
    },
    modal: {
      heading: "Anfrage senden:",
      cta: "Kontaktieren Sie mich",
      privacyNotice:
        "Mit dem Absenden stimmen Sie den Bestimmungen unserer Datenschutzerklärung zu",
      closeLabel: "Dialog schließen",
    },
    form: {
      namePlaceholder: "Name",
      emailPlaceholder: "E-Mail",
      phonePlaceholder: "Telefon",
      messagePlaceholder: "Beschreiben Sie Ihr Wunschprojekt oder Ihre Frage",
      submitting: "Wird gesendet...",
      successTitle: "Anfrage erhalten!",
      successBody:
        "Vielen Dank! Ein ESpool-Ingenieur meldet sich innerhalb eines Werktags mit einer Kalkulation bei Ihnen.",
      errors: {
        nameRequired: "Bitte geben Sie Ihren Namen ein",
        emailInvalid: "Ungültige E-Mail-Adresse eingegeben",
        phoneInvalid: "Ungültige Telefonnummer eingegeben",
        genericError: "Senden fehlgeschlagen. Bitte erneut versuchen.",
      },
    },
    footer: {
      addressTitle: "Adresse",
      addressLine1: "30-120, Lesnaya str. 2",
      addressLine2: "Krakau, Polen",
      followTitle: "Folgen Sie uns",
      contactTitle: "Telefon & E-Mail",
      rights: "Alle Rechte vorbehalten",
      cookieSettings: "Cookie-Einstellungen",
    },
    cookies: {
      message:
        "Wir verwenden datenschutzfreundliche Analysen (Vercel Analytics & Google Analytics), um unseren Service in der EU zu optimieren.",
      acceptAll: "Analyse akzeptieren",
      essentialOnly: "Nur notwendige",
    },
  },
  pl: {
    localeLabel: "Pl",
    nav: {
      about: "O nas",
      services: "Usługi",
      approach: "Jak pracujemy",
      portfolio: "Portfolio",
      contacts: "Kontakt",
      call: "Zadzwoń",
    },
    hero: {
      title: "Twój nowy basen już na Ciebie czeka",
      subtitle:
        "Kompleksowe rozwiązania basenowe w całej Europie: od projektu i budowy po uruchomienie oraz serwis",
      cta: "Zamów wycenę",
      stats: {
        experienceValue: "10+",
        experienceLabel: "lat doświadczenia",
        clientsValue: "210+",
        clientsLabel: "zadowolonych klientów",
        projectsValue: "170+",
        projectsLabel: "gotowych projektów",
      },
    },
    services: {
      heading: "W czym możemy pomóc:",
      cta: "Zamów wycenę",
      items: [
        {
          id: "construction",
          title: "Budowa",
          image: "/images/service-construction.jpg",
          imageAlt: "Zbrojenie niecki basenowej przez inżynierów ESpool",
          intro:
            "Przed rozpoczęciem budowy basenu analizujemy kluczowe parametry inwestycji:",
          bullets: [
            "Miejsce eksploatacji oraz przeznaczenie obiektu.",
            "Konfiguracja, kształt oraz dokładne wymiary niecki.",
            "Niezbędny osprzęt filtracyjny i grzewczy.",
            "Materiał wykończeniowy (mozaika, ceramika, folia).",
          ],
        },
        {
          id: "designing",
          title: "Projektowanie",
          image: "/images/service-designing.jpg",
          imageAlt: "Dokumentacja techniczna i próbki wykończenia basenu",
          intro:
            "Opracowujemy dokumentację projektową dla obiektów o dowolnej skali trudności: konstrukcje żelbetowe, uzdatnianie wody, architektura oraz schematy instalacji.",
        },
        {
          id: "servicing",
          title: "Serwis i osprzęt",
          image: "/images/service-servicing.jpg",
          imageAlt: "Instalacja filtracyjna i zawory basenowe",
          intro:
            "Wieloletnia, bezawaryjna praca basenu, fontanny, sauny czy hammamu zależy od klasy osprzętu. ESpool dostarcza urządzenia renomowanych światowych producentów.",
        },
      ],
    },
    experts: {
      heading: "Eksperci w dziedzinie basenów kąpielowych",
      paragraph1:
        "ESpool to zespół profesjonalistów w zakresie budowy, serwisu i projektowania basenów z ponad 10-letnim doświadczeniem. Gwarantujemy najwyższą jakość oraz dotrzymanie terminów na terenie całej Unii Europejskiej.",
      paragraph2:
        "Naszą specjalnością jest budowa basenów pod klucz. Wykonujemy również modernizacje oraz naprawy istniejących niecek i wyposażenia.",
      cta: "Zamów wycenę",
    },
    portfolio: {
      heading: "Nasze portfolio",
      subtitle:
        "Zobacz zrealizowane baseny rezydencjalne, dachowe i hotelowe w całej Europie — przewijaj zdjęcia gestem, myszką lub strzałkami.",
      prevLabel: "Poprzedni projekt",
      nextLabel: "Następny projekt",
      items: [
        {
          id: "munich-villa",
          title: "Nowoczesna willa z basenem przelewowym",
          location: "Monachium, Niemcy",
          dimensions: "12 × 5 m • Mozaika szklana",
          mainImage: "/images/portfolio-villa.jpg",
          mainAlt: "Nowoczesna willa z basenem wyłożonym turkusową mozaiką",
        },
        {
          id: "marbella-sunset",
          title: "Basen tarasowy o zachodzie słońca",
          location: "Marbella, Hiszpania",
          dimensions: "15 × 6 m • Elektroliza soli",
          mainImage: "/images/contact-pool.jpg",
          mainAlt: "Luksusowy basen zewnętrzny o zachodzie słońca",
        },
        {
          id: "krakow-residence",
          title: "Prywatna rezydencja wśród zieleni",
          location: "Kraków, Polska",
          dimensions: "10 × 4,5 m • Pompa ciepła",
          mainImage: "/images/experts-main.jpg",
          mainAlt: "Basen ogrodowy z kamiennym tarasem",
          imagePosition: "object-[50%_65%]",
        },
        {
          id: "milan-rooftop",
          title: "Panoramiczny basen infinity na dachu",
          location: "Mediolan, Włochy",
          dimensions: "16 × 4 m • Krawędź infinity",
          mainImage: "/images/hero-front.jpg",
          mainAlt: "Luksusowy basen na dachu z widokiem na panoramę miasta",
          imagePosition: "object-[50%_72%]",
        },
        {
          id: "vienna-wellness",
          title: "Basen ogrodowy z przeciwprądem",
          location: "Wiedeń, Austria",
          dimensions: "14 × 4 m • System sportowy",
          mainImage: "/images/experts-garden.jpg",
          mainAlt: "Basen w ogrodzie z naturalnym kamieniem",
        },
        {
          id: "prague-lap",
          title: "Kryta pływalnia sportowa i wellness",
          location: "Praga, Czechy",
          dimensions: "25 × 8 m • 4 tory pływackie",
          mainImage: "/images/experts-lanes.jpg",
          mainAlt: "Kryty basen pływacki z torami",
        },
      ],
    },
    approach: {
      heading: "Nasze podejście do pracy:",
      steps: [
        {
          number: "01",
          title: "Wizyta lokalna",
          description:
            "Nasi specjaliści wykonują pomiary na miejscu i konsultują szczegóły z inwestorem.",
        },
        {
          number: "02",
          title: "Projekt",
          description:
            "Planowanie robót, dobór materiałów, obliczenia wytrzymałościowe, zbrojenie i wizualizacja.",
        },
        {
          number: "03",
          title: "Prace montażowe",
          description:
            "Wykonanie niecki, montaż elementów osadzanych oraz instalacja technologii basenowej.",
        },
        {
          number: "04",
          title: "Rozruch",
          description:
            "Kontrola hydroizolacji, armatury odcinającej oraz pełne uruchomienie osprzętu.",
        },
      ],
    },
    testimonials: {
      heading: "Opinie naszych klientów",
      prevLabel: "Poprzednia opinia",
      nextLabel: "Następna opinia",
      items: [
        {
          id: "nikola-schmidt",
          author: "Nikola Schmidt",
          location: "Berlin, Niemcy",
          quote:
            "Jestem niezwykle zadowolony ze współpracy przy budowie mojego basenu. Zespół wykazał się pełnym profesjonalizmem na każdym etapie — od planowania i doboru materiałów po montaż końcowy. Efekt przerósł moje oczekiwania!",
        },
        {
          id: "marek-kowalski",
          author: "Marek Kowalski",
          location: "Kraków, Polska",
          quote:
            "ESpool zrealizował nasz basen pod klucz od projektu po automatyczne uzdatnianie wody UV bez jednego dnia opóźnienia. Polecam każdemu inwestorowi.",
        },
        {
          id: "claire-dubois",
          author: "Claire Dubois",
          location: "Lyon, Francja",
          quote:
            "Największe wrażenie zrobiła na nas precyzja dokumentacji technicznej i czystość prac montażowych. Nasz basen idealnie współgra z architekturą domu.",
        },
      ],
    },
    contact: {
      heading: "Skontaktuj się z nami",
      subtitle:
        "Aby uzyskać więcej informacji lub zamówić bezpłatną wycenę, skontaktuj się z naszymi inżynierami.",
      cta: "Zamów wycenę",
    },
    modal: {
      heading: "Wyślij zgłoszenie:",
      cta: "Skontaktuj się ze mną",
      privacyNotice:
        "Klikając przycisk wyślij, akceptujesz warunki polityki prywatności",
      closeLabel: "Zamknij okno",
    },
    form: {
      namePlaceholder: "imię",
      emailPlaceholder: "e-mail",
      phonePlaceholder: "telefon",
      messagePlaceholder: "Opisz pytanie lub wymiary wymarzonego basenu",
      submitting: "Wysyłanie...",
      successTitle: "Zgłoszenie przyjęte!",
      successBody:
        "Dziękujemy! Inżynier ESpool skontaktuje się z Tobą w ciągu 1 dnia roboczego.",
      errors: {
        nameRequired: "Wprowadź swoje imię",
        emailInvalid: "Wprowadzono nieprawidłowy adres e-mail",
        phoneInvalid: "Wprowadzono nieprawidłowy numer telefonu",
        genericError: "Nie udało się wysłać formularza. Spróbuj ponownie.",
      },
    },
    footer: {
      addressTitle: "Adres",
      addressLine1: "30-120, Lesnaya str. 2",
      addressLine2: "Kraków, Polska",
      followTitle: "Obserwuj nas",
      contactTitle: "Telefon i E-mail",
      rights: "Wszelkie prawa zastrzeżone",
      cookieSettings: "Ustawienia cookies",
    },
    cookies: {
      message:
        "Używamy analityki (Vercel Analytics i Google Analytics), aby ulepszać nasze usługi na terenie UE.",
      acceptAll: "Akceptuj analitykę",
      essentialOnly: "Tylko niezbędne",
    },
  },
  es: {
    localeLabel: "Es",
    nav: {
      about: "Nosotros",
      services: "Servicios",
      approach: "Cómo trabajamos",
      portfolio: "Portafolio",
      contacts: "Contacto",
      call: "Llamar",
    },
    hero: {
      title: "Tu nueva piscina te está esperando",
      subtitle:
        "Ofrecemos soluciones integrales de piscinas en toda Europa: desde el diseño y la construcción hasta la puesta en marcha y el mantenimiento",
      cta: "Solicitar ahora",
      stats: {
        experienceValue: "10+",
        experienceLabel: "años de experiencia",
        clientsValue: "210+",
        clientsLabel: "clientes felices",
        projectsValue: "170+",
        projectsLabel: "proyectos diseñados",
      },
    },
    services: {
      heading: "Podemos ayudarte con:",
      cta: "Solicitar ahora",
      items: [
        {
          id: "construction",
          title: "Construcción",
          image: "/images/service-construction.jpg",
          imageAlt: "Ingenieros armando estructura de acero reforzado para piscina",
          intro:
            "Antes de iniciar la construcción, es fundamental considerar los siguientes puntos:",
          bullets: [
            "Ubicación y propósito de uso de la instalación.",
            "Configuración, diseño arquitectónico y dimensiones.",
            "Equipamiento hidráulico y climatización necesaria.",
            "Materiales de revestimiento y acabado.",
          ],
        },
        {
          id: "designing",
          title: "Diseño técnico",
          image: "/images/service-designing.jpg",
          imageAlt: "Planos arquitectónicos de piscinas y muestras de acabados",
          intro:
            "Desarrollamos documentación técnica para proyectos de cualquier complejidad: cálculo estructural, armado, tratamiento del agua, arquitectura y esquemas de equipamiento.",
        },
        {
          id: "servicing",
          title: "Mantenimiento",
          image: "/images/service-servicing.jpg",
          imageAlt: "Sistema de filtración, tuberías y válvulas de piscina",
          intro:
            "El funcionamiento duradero de una piscina, fuente, sauna o hammam depende directamente de los equipos instalados. ESpool trabaja con fabricantes líderes a nivel mundial.",
        },
      ],
    },
    experts: {
      heading: "Expertos en el sector de las piscinas",
      paragraph1:
        "ESpool: profesionales en construcción, mantenimiento y diseño de piscinas con más de 10 años de experiencia. Garantizamos máxima calidad y cumplimiento de plazos en todo el territorio de la Unión Europea.",
      paragraph2:
        "Nuestra especialidad es la construcción de piscinas llave en mano. También realizamos rehabilitación y reparación de vasos y equipos.",
      cta: "Solicitar ahora",
    },
    portfolio: {
      heading: "Nuestro portafolio",
      subtitle:
        "Explore piscinas residenciales, de azotea y de resort realizadas en toda Europa: deslice, arrastre o use las flechas para recorrerlas.",
      prevLabel: "Proyecto anterior",
      nextLabel: "Proyecto siguiente",
      items: [
        {
          id: "munich-villa",
          title: "Villa Contemporánea de Cristal",
          location: "Múnich, Alemania",
          dimensions: "12 × 5 m • Mosaico Desbordante",
          mainImage: "/images/portfolio-villa.jpg",
          mainAlt: "Villa moderna europea con piscina de mosaico turquesa",
        },
        {
          id: "marbella-sunset",
          title: "Piscina Sunset Resort",
          location: "Marbella, España",
          dimensions: "15 × 6 m • Cloración Salina",
          mainImage: "/images/contact-pool.jpg",
          mainAlt: "Piscina exterior de lujo al atardecer",
        },
        {
          id: "krakow-residence",
          title: "Residencia Privada en el Bosque",
          location: "Cracovia, Polonia",
          dimensions: "10 × 4,5 m • Climatizada",
          mainImage: "/images/experts-main.jpg",
          mainAlt: "Piscina residencial rodeada de naturaleza",
          imagePosition: "object-[50%_65%]",
        },
        {
          id: "milan-rooftop",
          title: "Piscina Infinity Panorámica en Azotea",
          location: "Milán, Italia",
          dimensions: "16 × 4 m • Borde Infinito",
          mainImage: "/images/hero-front.jpg",
          mainAlt: "Piscina infinity en azotea con vistas al horizonte urbano",
          imagePosition: "object-[50%_72%]",
        },
        {
          id: "vienna-wellness",
          title: "Piscina Jardín y Nado Contracorriente",
          location: "Viena, Austria",
          dimensions: "14 × 4 m • Piedra Natural",
          mainImage: "/images/experts-garden.jpg",
          mainAlt: "Piscina ajardinada con borde de piedra",
        },
        {
          id: "prague-lap",
          title: "Piscina Cubierta Deportiva y Wellness",
          location: "Praga, Chequia",
          dimensions: "25 × 8 m • 4 Calles Interiores",
          mainImage: "/images/experts-lanes.jpg",
          mainAlt: "Piscina cubierta de entrenamiento con múltiples calles",
        },
      ],
    },
    approach: {
      heading: "Nuestro método de trabajo:",
      steps: [
        {
          number: "01",
          title: "Visita técnica",
          description:
            "Nuestros especialistas toman medidas en terreno y asesoran al cliente.",
        },
        {
          number: "02",
          title: "Diseño",
          description:
            "Planificación de obra, selección de materiales, cálculo estructural y proyecto ejecutivo.",
        },
        {
          number: "03",
          title: "Instalación",
          description:
            "Construcción del vaso, piezas empotradas e instalación completa de equipos.",
        },
        {
          number: "04",
          title: "Puesta en marcha",
          description:
            "Verificación de impermeabilización, válvulas de cierre y arranque del sistema.",
        },
      ],
    },
    testimonials: {
      heading: "Nuestros clientes opinan",
      prevLabel: "Opinión anterior",
      nextLabel: "Opinión siguiente",
      items: [
        {
          id: "nikola-schmidt",
          author: "Nikola Schmidt",
          location: "Berlín, Alemania",
          quote:
            "Estoy muy satisfecho con el trabajo de la empresa que construyó mi piscina. Demostraron profesionalismo en cada etapa, desde la planificación y elección de materiales hasta la instalación final. ¡El resultado superó mis expectativas!",
        },
        {
          id: "marek-kowalski",
          author: "Marek Kowalski",
          location: "Cracovia, Polonia",
          quote:
            "ESpool ejecutó nuestra piscina llave en mano con tratamiento UV automático sin un solo retraso. Dos inviernos después sigue impecable.",
        },
        {
          id: "claire-dubois",
          author: "Claire Dubois",
          location: "Lyon, Francia",
          quote:
            "Nos impresionó la precisión de los planos técnicos y la limpieza del equipo de obra. Nuestra piscina infinita se integra perfectamente con la terraza.",
        },
      ],
    },
    contact: {
      heading: "Contáctenos",
      subtitle:
        "Para más información o solicitar un presupuesto personalizado, contacte con nuestros técnicos especialistas.",
      cta: "Solicitar ahora",
    },
    modal: {
      heading: "Envíe su solicitud:",
      cta: "Contáctame",
      privacyNotice:
        "Al hacer clic en enviar, acepta los términos de nuestra política de privacidad",
      closeLabel: "Cerrar ventana",
    },
    form: {
      namePlaceholder: "nombre",
      emailPlaceholder: "e-mail",
      phonePlaceholder: "teléfono",
      messagePlaceholder: "Describa la consulta o proyecto que le interesa",
      submitting: "Enviando...",
      successTitle: "¡Solicitud recibida!",
      successBody:
        "¡Gracias! Un ingeniero de ESpool se pondrá en contacto con usted en menos de 24 horas laborables.",
      errors: {
        nameRequired: "Por favor ingrese su nombre",
        emailInvalid: "Dirección de correo electrónico incorrecta",
        phoneInvalid: "Número de teléfono incorrecto",
        genericError: "No se pudo enviar la solicitud. Inténtelo de nuevo.",
      },
    },
    footer: {
      addressTitle: "Dirección",
      addressLine1: "30-120, Lesnaya str. 2",
      addressLine2: "Cracovia, Polonia",
      followTitle: "Síguenos",
      contactTitle: "Teléfono y E-mail",
      rights: "Todos los derechos reservados",
      cookieSettings: "Preferencias de cookies",
    },
    cookies: {
      message:
        "Utilizamos analítica web (Vercel Analytics y Google Analytics) para mejorar nuestros servicios de piscinas en la UE.",
      acceptAll: "Aceptar analítica",
      essentialOnly: "Solo esenciales",
    },
  },
  be: {
    localeLabel: "Be",
    nav: {
      about: "Пра нас",
      services: "Паслугі",
      approach: "Як мы працуем",
      portfolio: "Партфоліа",
      contacts: "Кантакты",
      call: "Патэлефанаваць",
    },
    hero: {
      title: "Ваш новы басейн ужо чакае вас",
      subtitle:
        "Комплексныя рашэнні для плавальных басейнаў па ўсёй Еўропе: ад праектавання і мантажу да ўводу ў эксплуатацыю і сэрвіснага абслугоўвання",
      cta: "Замовіць зараз",
      stats: {
        experienceValue: "10+",
        experienceLabel: "гадоў досведу",
        clientsValue: "210+",
        clientsLabel: "задаволеных кліентаў",
        projectsValue: "170+",
        projectsLabel: "распрацаваных праектаў",
      },
    },
    services: {
      heading: "Мы дапаможам вам з:",
      cta: "Замовіць зараз",
      items: [
        {
          id: "construction",
          title: "Будаўніцтва",
          image: "/images/service-construction.jpg",
          imageAlt: "Інжынеры ESpool выконваюць арміраванне чашы плавальнага басейна",
          intro:
            "Перад пачаткам будаўніцтва важна ўлічыць наступныя ключавыя моманты:",
          bullets: [
            "Месца эксплуатацыі і прызначэнне аб'екта.",
            "Канфігурацыя, дызайн чашы і яе памеры.",
            "Неабходнае фільтрацыйнае і цеплавое абсталяванне.",
            "Абліцавальны і аздобны матэрыял.",
          ],
        },
        {
          id: "designing",
          title: "Праектаванне",
          image: "/images/service-designing.jpg",
          imageAlt: "Архітэктурныя чарцяжы басейнаў і ўзоры аздобных матэрыялаў",
          intro:
            "Наша кампанія распрацоўвае праектную дакументацыю для аб'ектаў любой складанасці. Праектаванне вядзецца па некалькіх раздзелах: арміраванне, канструктыўныя рашэнні, водападрыхтоўка, архітэктурны раздзел і схемы размяшчэння абсталявання.",
        },
        {
          id: "servicing",
          title: "Абслугоўванне",
          image: "/images/service-servicing.jpg",
          imageAlt: "Сістэма фільтрацыі, трубаправоды і запорная арматура басейна",
          intro:
            "Працяглая і бездакорная праца басейна, фантана, саўны ці хамама наўпрост залежыць ад якасці абсталявання і аксесуараў. Кампанія ESpool прапануе шырокі выбар прадукцыі ад вядучых сусветных вытворцаў.",
        },
      ],
    },
    experts: {
      heading: "Эксперты ў галіне плавальных басейнаў",
      paragraph1:
        "ESpool — прафесіяналы ў сферы будаўніцтва, абслугоўвання і праектавання басейнаў з больш чым 10-гадовым досведам працы. Мы гарантуем высокую якасць і дакладнае захаванне тэрмінаў праекта. ESpool працуе па ўсёй тэрыторыі Еўрапейскага саюза.",
      paragraph2:
        "Галоўная асаблівасць нашай кампаніі — будаўніцтва басейнаў пад ключ. Таксама мы гатовыя выканаць рамонт і мадэрнізацыю вашага басейна і абсталявання.",
      cta: "Замовіць зараз",
    },
    portfolio: {
      heading: "Наша партфоліа",
      subtitle:
        "Азнаёмцеся з рэалізаванымі прыватнымі, дахавымі і курортнымі басейнамі па ўсёй Еўропе — гартайце фота жэстам, мышкай або стрэлкамі.",
      prevLabel: "Папярэдні праект",
      nextLabel: "Наступны праект",
      items: [
        {
          id: "munich-villa",
          title: "Сучасная шкляная віла з пераліўным басейнам",
          location: "Мюнхен, Германія",
          dimensions: "12 × 5 м • Шкляная мазаіка",
          mainImage: "/images/portfolio-villa.jpg",
          mainAlt: "Сучасная еўрапейская віла з бірузовым мазаічным басейнам",
        },
        {
          id: "marbella-sunset",
          title: "Тэрасны басейн на захадзе сонца",
          location: "Марбелья, Іспанія",
          dimensions: "15 × 6 м • Саляны электраліз",
          mainImage: "/images/contact-pool.jpg",
          mainAlt: "Прэміяльны адкрыты басейн з шэзлонгамі на захадзе сонца",
        },
        {
          id: "krakow-residence",
          title: "Прыватная лясная рэзідэнцыя",
          location: "Кракаў, Польшча",
          dimensions: "10 × 4,5 м • Падагрэў і натуральны камень",
          mainImage: "/images/experts-main.jpg",
          mainAlt: "Прыватны басейн з каменнай тэрасай сярод зеляніны",
          imagePosition: "object-[50%_65%]",
        },
        {
          id: "milan-rooftop",
          title: "Панарамны інфініці-басейн на даху",
          location: "Мілан, Італія",
          dimensions: "16 × 4 м • Мазаічны пераліў",
          mainImage: "/images/hero-front.jpg",
          mainAlt: "Прэміяльны басейн на даху з выглядам на горад",
          imagePosition: "object-[50%_72%]",
        },
        {
          id: "vienna-wellness",
          title: "Садовы і гарызонтны басейн",
          location: "Вена, Аўстрыя",
          dimensions: "14 × 4 м • Сістэма супрацьтоку",
          mainImage: "/images/experts-garden.jpg",
          mainAlt: "Добраўпарадкаваны садовы басейн з каменным бортам",
        },
        {
          id: "prague-lap",
          title: "Крыты спартыўны і wellness-басейн",
          location: "Прага, Чэхія",
          dimensions: "25 × 8 м • 4 плавальныя дарожкі",
          mainImage: "/images/experts-lanes.jpg",
          mainAlt: "Крыты басейн з плавальнымі дарожкамі",
        },
      ],
    },
    approach: {
      heading: "Наш падыход да працы:",
      steps: [
        {
          number: "01",
          title: "Выезд на аб'ект",
          description:
            "Нашы спецыялісты робяць замеры на месцы і кансультуюць кліента.",
        },
        {
          number: "02",
          title: "Праектаванне",
          description:
            "Планаванне будаўнічых работ, падбор матэрыялаў, разлік трываласці, арміраванне і стварэнне дызайн-праекта.",
        },
        {
          number: "03",
          title: "Мантажныя работы",
          description:
            "Выраб чашы басейна, мантаж закладных дэталяў і ўстаноўка абсталявання.",
        },
        {
          number: "04",
          title: "Пусканаладка",
          description:
            "Праверка гідраізаляцыі, запорнай арматуры і поўны запуск абсталявання.",
        },
      ],
    },
    testimonials: {
      heading: "Водгукі нашых кліентаў",
      prevLabel: "Папярэдні водгук",
      nextLabel: "Наступны водгук",
      items: [
        {
          id: "nikola-schmidt",
          author: "Нікола Шміт",
          location: "Берлін, Германія",
          quote:
            "Я вельмі задаволены працай кампаніі, якая пабудавала мой басейн. Яны прадэманстравалі прафесіяналізм на кожным этапе — ад планавання і выбару матэрыялаў да фінальнага мантажу. Вынік пераўзышоў мае чаканні, і цяпер у мяне цудоўны басейн, які прыносіць вялікую радасць. Вялікі дзякуй за выдатную працу!",
        },
        {
          id: "marek-kowalski",
          author: "Марэк Кавальскі",
          location: "Кракаў, Польшча",
          quote:
            "ESpool рэалізаваў наш прысядзібны басейн пад ключ з аўтаматычнай УФ-водападрыхтоўкай без адзінага дня затрымкі. Нават пасля дзвюх зім мазаіка і цеплавая помпа працуюць бездакорна.",
        },
        {
          id: "claire-dubois",
          author: "Клер Дзюбуа",
          location: "Ліён, Францыя",
          quote:
            "Найбольш уразіла дакладнасць архітэктурных чарцяжоў і акуратнасць мантажнай брыгады. Наш пераліўны басейн ідэальна гарманіруе з тэрасай і спажывае мінімум энергіі.",
        },
      ],
    },
    contact: {
      heading: "Звязацца з намі",
      subtitle:
        "Каб атрымаць дадатковую інфармацыю або замовіць разлік кошту, звярніцеся да нашых прафесійных інжынераў па басейнах.",
      cta: "Замовіць зараз",
    },
    modal: {
      heading: "Пакіньце вашу заяўку:",
      cta: "Звязацца са мной",
      privacyNotice:
        "Націскаючы кнопку адпраўкі, вы пагаджаецеся з умовамі палітыкі прыватнасці",
      closeLabel: "Закрыць акно",
    },
    form: {
      namePlaceholder: "імя",
      emailPlaceholder: "e-mail",
      phonePlaceholder: "тэлефон",
      messagePlaceholder: "Апішыце пытанне або праект, які вас цікавіць",
      submitting: "Адпраўка...",
      successTitle: "Заяўка прынята!",
      successBody:
        "Дзякуй! Інжынер ESpool звяжацца з вамі на працягу 1 працоўнага дня з індывідуальным разлікам.",
      errors: {
        nameRequired: "Калі ласка, увядзіце ваша імя",
        emailInvalid: "Уведзены няправільны адрас электроннай пошты",
        phoneInvalid: "Уведзены няправільны нумар тэлефона",
        genericError: "Не ўдалося адправіць запыт. Паспрабуйце яшчэ раз.",
      },
    },
    footer: {
      addressTitle: "Адрас",
      addressLine1: "30-120, Lesnaya str. 2",
      addressLine2: "Кракаў, Польшча",
      followTitle: "Мы ў сацсетках",
      contactTitle: "Тэлефон і E-mail",
      rights: "Усе правы абаронены",
      cookieSettings: "Налады cookie",
    },
    cookies: {
      message:
        "Мы выкарыстоўваем вэб-аналітыку (Vercel Analytics і Google Analytics) для паляпшэння нашых паслуг па ўсім ЕС.",
      acceptAll: "Прыняць аналітыку",
      essentialOnly: "Толькі неабходныя",
    },
  },
};
