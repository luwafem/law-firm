export const siteConfig = {
  // Site Metadata
  firm: {
    name: "Justice Legal Partners",
    acronym: "JLP",
    tagline: "Barristers & Solicitors",
    founded: "1998",
    description: "A premier Nigerian law firm providing sophisticated legal counsel across corporate, commercial, and regulatory matters.",
  },

  // Contact Information
  contact: {
    primaryPhone: "+234 801 234 5678",
    secondaryPhone: "+234 809 876 5432",
    email: "contact@justicelegal.ng",
    businessEmail: "bd@justicelegal.ng",
    careersEmail: "careers@justicelegal.ng",
    
    offices: [
      {
        city: "Lagos Office",
        address: "Plot 123, Victoria Island",
        phone: "+234 801 234 5678",
        hours: "Mon-Fri: 8:00 AM - 6:00 PM"
      },
      {
        city: "Abuja Office",
        address: "Suite 45, Central Business District",
        phone: "+234 802 345 6789",
        hours: "Mon-Fri: 8:00 AM - 6:00 PM"
      },
      {
        city: "Port Harcourt Office",
        address: "456 Trans-Amadi Layout",
        phone: "+234 803 456 7890",
        hours: "Mon-Fri: 8:00 AM - 6:00 PM"
      }
    ]
  },

  // Navigation
  navigation: {
    items: [
      { name: "Home", href: "#home", id: "home" },
      { name: "Practice Areas", href: "#services", id: "services" },
      { name: "About Us", href: "#about", id: "about" },
      { name: "Our Partners", href: "#team", id: "team" },
      { name: "Contact", href: "#contact", id: "contact" },
    ]
  },

  // Hero Section
  hero: {
    title: "Legal Excellence for Complex Matters",
    subtitle: "A premier Nigerian law firm providing sophisticated legal counsel across corporate, commercial, and regulatory matters with offices in Lagos, Abuja, and Port Harcourt.",
    ctaButtons: [
      { text: "Schedule Consultation", primary: true },
      { text: "View Practice Areas", primary: false }
    ],
    stats: [
      { value: "500+", label: "Cases Resolved" },
      { value: "25+", label: "Years Experience" },
      { value: "15+", label: "Legal Experts" }
    ]
  },

  // Services/Practice Areas
  services: {
    title: "Practice Areas",
    description: "Comprehensive legal services for corporate clients, financial institutions, and high-net-worth individuals.",
    items: [
      {
        title: "Corporate & Commercial Law",
        description: "Corporate governance, M&A, joint ventures, and commercial contracts.",
        areas: ["Company Formation", "Mergers & Acquisitions", "Corporate Governance", "Commercial Contracts"]
      },
      {
        title: "Energy & Natural Resources",
        description: "Oil & gas, mining, and renewable energy projects and regulations.",
        areas: ["Oil & Gas", "Power Projects", "Mining Law", "Renewable Energy"]
      },
      {
        title: "Real Estate & Construction",
        description: "Property transactions, development projects, and construction disputes.",
        areas: ["Property Acquisition", "Development Finance", "Lease Agreements", "Construction Law"]
      },
      {
        title: "Dispute Resolution",
        description: "Litigation, arbitration, and alternative dispute resolution.",
        areas: ["Commercial Litigation", "Arbitration", "Mediation", "Appellate Practice"]
      },
      {
        title: "Regulatory & Compliance",
        description: "Regulatory advice, compliance programs, and government relations.",
        areas: ["Regulatory Compliance", "Investigations", "Government Relations", "Risk Management"]
      },
      {
        title: "Tax & Estate Planning",
        description: "Tax advisory, estate planning, and wealth management.",
        areas: ["Tax Advisory", "Estate Planning", "Wealth Management", "Succession Planning"]
      }
    ],
    cta: {
      title: "Need Specialized Legal Counsel?",
      description: "Our team of experienced attorneys provides sophisticated legal solutions for complex business matters.",
      buttons: [
        { text: "Request Consultation", primary: true },
        { text: "Download Brochure", primary: false }
      ]
    }
  },

  // About Section
  about: {
    title: "About Our Firm",
    description: [
      "Justice Legal Partners is a full-service Nigerian law firm with offices in Lagos, Abuja, and Port Harcourt. Established in 1998, we have built a reputation for excellence in complex legal matters.",
      "Our attorneys combine deep local expertise with international legal standards, providing sophisticated counsel to corporations, financial institutions, and high-net-worth individuals across Nigeria and internationally.",
      "We are consistently recognized by leading legal directories for our work in corporate law, energy and natural resources, and dispute resolution."
    ],
    features: [
      {
        title: "Nigerian Expertise",
        description: "Deep understanding of Nigerian legal system and regulatory environment."
      },
      {
        title: "International Standards",
        description: "Global best practices combined with local market knowledge."
      },
      {
        title: "Client-Focused",
        description: "Strategic advice tailored to client objectives and risk profile."
      },
      {
        title: "Results-Driven",
        description: "Proven track record in complex transactions and disputes."
      }
    ],
    stats: [
      { value: "25+", label: "Years in Practice" },
      { value: "50+", label: "Corporate Clients" }
    ],
    recognitions: [
      "Chambers Global - Band 1 (2023)",
      "Legal 500 - Top Tier Firm",
      "IFLR1000 - Highly Regarded"
    ]
  },

  // Team Section
  team: {
    title: "Our Partners",
    description: "Led by Senior Advocates of Nigeria with extensive experience in complex legal matters.",
    members: [
      {
        name: "CHUKWUMA ADEBAYO, SAN",
        role: "SENIOR PARTNER",
        specialization: "Corporate & Commercial Law",
        experience: "30+ years experience",
        credentials: "LL.B (UNILAG), LL.M (Harvard), SAN"
      },
      {
        name: "AMINA MOHAMMED",
        role: "PARTNER",
        specialization: "Energy & Natural Resources",
        experience: "18 years experience",
        credentials: "LL.B (ABU), LL.M (Oxford)"
      },
      {
        name: "EMEKA OKORO",
        role: "PARTNER",
        specialization: "Dispute Resolution",
        experience: "15 years experience",
        credentials: "LL.B (UNN), BL"
      },
      {
        name: "FUNKE ALABI",
        role: "PARTNER",
        specialization: "Regulatory & Compliance",
        experience: "12 years experience",
        credentials: "LL.B (UI), LL.M (LSE)"
      }
    ],
    cta: {
      title: "Associates & Counsel",
      description: "Our team includes experienced associates and counsel specializing in various practice areas, supported by a dedicated team of paralegals and legal assistants.",
      buttonText: "View Full Team"
    }
  },

  // Footer
  footer: {
    practiceAreas: [
      "Corporate Law",
      "Mergers & Acquisitions",
      "Energy & Natural Resources",
      "Real Estate",
      "Dispute Resolution",
      "Arbitration",
      "Regulatory Compliance",
      "Tax Advisory"
    ],
    quickLinks: [
      "Home",
      "Practice Areas",
      "Our Team",
      "About Us",
      "Contact",
      "Careers",
      "News",
      "Publications"
    ],
    disclaimer: "Justice Legal Partners is a registered Nigerian law firm. SAN denotes Senior Advocate of Nigeria. This website is for informational purposes only and does not constitute legal advice."
  },

  // Animations Configuration
  animations: {
    duration: 0.6,
    stagger: 0.1,
    spring: { type: "spring", damping: 25, stiffness: 300 }
  }
};