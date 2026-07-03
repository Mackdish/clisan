import { GraduationCap, Stethoscope, Landmark, HeartHandshake, Store, ShoppingBag, Factory, Banknote, Wheat } from "lucide-react";

export interface Industry {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: typeof GraduationCap;
  image: string;
  challenges: string[];
  solutions: string[]; // solution slugs
  compliance?: string;
  color: string;
}

export const industries: Industry[] = [
  {
    slug: "education",
    title: "Education",
    short: "Digital classrooms, campus networks, and e-learning platforms for schools and universities.",
    description:
      "We help schools, colleges, and universities build the digital foundation modern learning demands — from campus-wide Wi-Fi to learning management systems and computer labs.",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    challenges: [
      "Under-invested IT infrastructure struggling to support digital learning",
      "Fragmented systems for admissions, fees, and academics",
      "Limited in-house IT capacity to run campus networks",
      "Rising need for digital literacy and coding in the curriculum",
    ],
    solutions: ["network-installation", "ict-hardware", "software-development", "website-development", "managed-it-support"],
    color: "text-blue-600 bg-blue-100",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    short: "Hospital IT, EMR integration, and clinic infrastructure with patient-data safeguards.",
    description:
      "From clinics to referral hospitals, we deliver IT infrastructure and software that keep patient data private, systems available, and clinicians focused on care rather than tech issues.",
    icon: Stethoscope,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    challenges: [
      "Patient data privacy under the Data Protection Act (2019)",
      "Downtime tolerance measured in minutes, not hours",
      "Integrating EMR, lab, and billing systems that don't natively talk",
      "Secure remote access for on-call clinicians",
    ],
    solutions: ["cybersecurity", "network-installation", "cloud-solutions", "managed-it-support", "cctv-installation"],
    compliance: "Aligned to Kenya's Data Protection Act (2019) and Ministry of Health digital-health guidelines.",
    color: "text-red-600 bg-red-100",
  },
  {
    slug: "government",
    title: "Government",
    short: "Secure, standards-aligned technology for national and county government institutions.",
    description:
      "We support government agencies and county departments with vendor-neutral consultancy, secure infrastructure, and citizen-facing digital services — with the documentation and audit trail public-sector procurement demands.",
    icon: Landmark,
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80",
    challenges: [
      "Public-sector procurement rules and audit requirements",
      "Data sovereignty and hosting-location constraints",
      "Interoperability across ministries and county systems",
      "Cybersecurity threats targeting critical public services",
    ],
    solutions: ["ict-consultancy", "cybersecurity", "software-development", "network-installation", "ict-hardware"],
    compliance: "PPRA-compliant procurement documentation and Data Protection Act (2019) alignment.",
    color: "text-indigo-600 bg-indigo-100",
  },
  {
    slug: "ngos",
    title: "NGOs & Development",
    short: "Donor-ready IT, M&E systems, and secure comms for NGOs and CBOs.",
    description:
      "We help NGOs stretch every donor shilling — with lean, well-documented technology, secure communications for field teams, and monitoring & evaluation platforms that produce the reports donors actually ask for.",
    icon: HeartHandshake,
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
    challenges: [
      "Tight, restricted budgets with donor-reporting overhead",
      "Field connectivity in hard-to-reach areas",
      "Beneficiary data protection and consent management",
      "Rapid team turnover requiring simple, well-documented tools",
    ],
    solutions: ["software-development", "cloud-solutions", "cybersecurity", "website-development", "managed-it-support"],
    color: "text-emerald-600 bg-emerald-100",
  },
  {
    slug: "smes",
    title: "SMEs",
    short: "Right-sized IT and digital tools for growing Kenyan small and medium businesses.",
    description:
      "Growing businesses need enterprise-grade reliability without enterprise-grade cost. We package the essentials — network, email, backups, website, and support — into predictable monthly plans that scale with you.",
    icon: Store,
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80",
    challenges: [
      "No dedicated in-house IT team",
      "Fragmented tools (WhatsApp for ops, spreadsheets for records)",
      "Unpredictable IT costs and one-off emergency spending",
      "Cybersecurity risk that's often invisible until it isn't",
    ],
    solutions: ["managed-it-support", "website-development", "cloud-solutions", "cctv-installation", "ict-hardware"],
    color: "text-orange-600 bg-orange-100",
  },
  {
    slug: "retail",
    title: "Retail",
    short: "POS, e-commerce, and CCTV for single shops and multi-branch retailers.",
    description:
      "From a single supermarket to a national retail chain, we deliver POS, stock, and e-commerce systems that stay synchronised across branches — plus CCTV and network installations that protect shrinkage and shopper safety.",
    icon: ShoppingBag,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    challenges: [
      "Multi-branch inventory and pricing sync",
      "Integrating POS with M-Pesa, cards, and e-commerce",
      "Shrinkage and shopper-safety monitoring",
      "Peak-season uptime for high-traffic stores",
    ],
    solutions: ["cctv-installation", "software-development", "network-installation", "website-development", "managed-it-support"],
    color: "text-pink-600 bg-pink-100",
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    short: "Plant networks, ERP, and industrial security for factories and processors.",
    description:
      "Manufacturing environments punish weak infrastructure — dust, heat, distance, and 24/7 uptime demands. We design and support plant networks, ERP integrations, and industrial security that stand up in real conditions.",
    icon: Factory,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    challenges: [
      "Harsh environments demanding ruggedised network gear",
      "OT / IT convergence and industrial cybersecurity",
      "24/7 uptime with limited on-site technical staff",
      "ERP and MES integration across production and finance",
    ],
    solutions: ["network-installation", "cybersecurity", "cctv-installation", "software-development", "managed-it-support"],
    color: "text-slate-600 bg-slate-100",
  },
  {
    slug: "finance",
    title: "Finance",
    short: "Regulator-aligned technology for banks, SACCOs, and fintech.",
    description:
      "Financial institutions can't afford ambiguity in security, compliance, or availability. We deliver assessments, hardening, and software with the documentation that CBK, SASRA, and internal auditors expect.",
    icon: Banknote,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    challenges: [
      "CBK / SASRA regulatory reporting and audit trails",
      "Fraud prevention across digital and branch channels",
      "24/7 uptime for core banking and mobile channels",
      "Third-party and integration risk management",
    ],
    solutions: ["cybersecurity", "cloud-solutions", "software-development", "ict-consultancy", "managed-it-support"],
    compliance: "Aligned to CBK Guidance on Cybersecurity, ISO 27001, and Data Protection Act (2019).",
    color: "text-green-600 bg-green-100",
  },
  {
    slug: "agriculture",
    title: "Agriculture & Agribusiness",
    short: "Digital tools for cooperatives, processors, and agribusinesses along the value chain.",
    description:
      "We work with cooperatives, processors, and agribusiness ventures to digitise farmer records, streamline payments, and open new markets — with tools that work on low-bandwidth rural connections.",
    icon: Wheat,
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80",
    challenges: [
      "Rural connectivity and offline-capable tooling",
      "Farmer records, payments, and traceability at scale",
      "Fragmented value chains with poor market visibility",
      "Data collection from field teams and out-growers",
    ],
    solutions: ["software-development", "cloud-solutions", "website-development", "ict-consultancy", "managed-it-support"],
    color: "text-amber-600 bg-amber-100",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
