import {
  Cpu, Code2, Network, Server, Cloud, Shield, Globe, LifeBuoy, Camera,
} from "lucide-react";

export interface Solution {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: typeof Cpu;
  image: string;
  benefits: string[];
  features: string[];
  industries: string[]; // industry slugs
  color: string;
}

export const solutions: Solution[] = [
  {
    slug: "ict-consultancy",
    title: "ICT Consultancy",
    short: "Strategic technology advisory to align IT with your business goals.",
    description:
      "We help institutions design and execute their digital strategy — from IT roadmaps and system audits to procurement advisory and change management. Our consultants combine deep technical expertise with practical delivery experience across the Kenyan market.",
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Independent, vendor-neutral technology advice",
      "Reduced IT spend through consolidated procurement",
      "Clear digital roadmap aligned to business KPIs",
      "Risk-managed rollouts with measurable outcomes",
    ],
    features: [
      "IT strategy and digital transformation roadmaps",
      "System audits, gap analysis, and modernisation plans",
      "Procurement and vendor evaluation support",
      "Change management and staff enablement",
      "Governance, policy, and standards frameworks",
    ],
    industries: ["government", "ngos", "education", "finance", "healthcare"],
    color: "text-blue-600 bg-blue-100",
  },
  {
    slug: "software-development",
    title: "Software Development",
    short: "Custom software built to fit how your organisation actually works.",
    description:
      "We design, build, and maintain custom software — from internal business systems to customer-facing platforms. Every engagement follows a structured delivery process with clear milestones, code ownership, and documentation.",
    icon: Code2,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Systems tailored to your workflows, not the other way around",
      "Full source code ownership and documentation",
      "Modern, maintainable tech stacks (Node, React, Python, Postgres)",
      "Continuous delivery with staging + production environments",
    ],
    features: [
      "Custom web and mobile applications",
      "Internal tools, dashboards, and admin portals",
      "API development and third-party integrations",
      "Automated testing and CI/CD pipelines",
      "Ongoing maintenance and feature roadmaps",
    ],
    industries: ["finance", "healthcare", "retail", "manufacturing", "smes"],
    color: "text-purple-600 bg-purple-100",
  },
  {
    slug: "network-installation",
    title: "Network Infrastructure Installation",
    short: "Reliable, secure, and scalable network infrastructure — designed and installed by certified engineers.",
    description:
      "We design and install network infrastructure for offices, schools, campuses, and multi-branch organisations. From structured cabling to enterprise Wi-Fi and firewalled edge, our engineers deliver networks that stay fast, stable, and secure under real load.",
    icon: Network,
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Certified installers with post-installation testing reports",
      "Networks scoped for real-world capacity, not just theoretical throughput",
      "Documented topology and labelled cabling for easy support",
      "Security-first design: segmented VLANs, firewalled edge, guest isolation",
    ],
    features: [
      "Structured cabling (Cat6/Cat6a, fibre backbones)",
      "LAN, WAN, and site-to-site VPN deployment",
      "Enterprise Wi-Fi design and heatmap-based AP placement",
      "Router, switch, and firewall configuration",
      "Network monitoring, documentation, and SLA-based support",
    ],
    industries: ["education", "government", "healthcare", "manufacturing", "ngos", "smes"],
    color: "text-teal-600 bg-teal-100",
  },
  {
    slug: "ict-hardware",
    title: "ICT Hardware Supply",
    short: "Genuine, warrantied ICT hardware — sourced, configured, and delivered.",
    description:
      "We supply laptops, desktops, servers, printers, projectors, and networking hardware from trusted manufacturers. Every unit ships tested, configured to your specification, and covered by manufacturer warranty.",
    icon: Server,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Only genuine, warrantied stock — never grey-market",
      "Bulk pricing for institutions and enterprise buyers",
      "Pre-imaging, asset tagging, and delivery included",
      "Trade-in and disposal options for legacy hardware",
    ],
    features: [
      "Laptops, workstations, and thin clients",
      "Servers, storage arrays, and UPS systems",
      "Printers, scanners, projectors, and A/V kit",
      "Switches, routers, access points, and firewalls",
      "Asset management, imaging, and rollout services",
    ],
    industries: ["education", "government", "smes", "ngos", "healthcare"],
    color: "text-orange-600 bg-orange-100",
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    short: "Migrate, run, and optimise workloads on AWS, Azure, or Google Cloud.",
    description:
      "We help organisations move from ageing on-prem infrastructure to secure, cost-optimised cloud environments — and manage them day-to-day. Whether you need a first workload migrated or a full multi-cloud landing zone, we design for reliability, security, and cost transparency.",
    icon: Cloud,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Predictable monthly cloud spend with cost controls",
      "Reduced downtime through resilient multi-AZ design",
      "Security baseline aligned to CIS and NIST guidance",
      "Faster releases through infrastructure-as-code",
    ],
    features: [
      "Cloud migration assessments and execution",
      "Landing zone and identity design (SSO, MFA, IAM)",
      "Managed backups, disaster recovery, and monitoring",
      "Cost optimisation and FinOps reporting",
      "Kubernetes, containers, and serverless architectures",
    ],
    industries: ["finance", "healthcare", "smes", "retail", "manufacturing"],
    color: "text-cyan-600 bg-cyan-100",
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity Services",
    short: "Practical, defensible security — from assessment to 24/7 response.",
    description:
      "We help institutions defend against real-world threats with a layered approach: assess where you are, close the highest-risk gaps first, and put continuous monitoring in place. Our practice is built by engineers who ship secure systems every day — not just paper compliance.",
    icon: Shield,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Vendor-neutral security assessments — no tool-selling agenda",
      "Findings ranked by real business impact, not CVSS score alone",
      "Alignment to Kenya's Data Protection Act (2019)",
      "Executive-friendly reporting alongside deep technical detail",
    ],
    features: [
      "Vulnerability assessments and penetration testing",
      "Security posture and compliance audits (ISO 27001, DPA)",
      "Endpoint protection and email security hardening",
      "Security awareness training for staff",
      "Incident response planning and tabletop exercises",
    ],
    industries: ["finance", "government", "healthcare", "ngos", "education"],
    color: "text-red-600 bg-red-100",
  },
  {
    slug: "website-development",
    title: "Website Development",
    short: "Fast, accessible, SEO-ready websites for organisations that need to be found.",
    description:
      "We build websites that load fast on Kenyan mobile networks, rank on Google, and give your team a clean editor to update content. Every site ships with Core Web Vitals in the green, structured data, and analytics wired up on day one.",
    icon: Globe,
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Core Web Vitals in the green (LCP < 2.5s, CLS < 0.1)",
      "Editor-friendly CMS your team can actually use",
      "WCAG 2.1 AA accessibility as a baseline, not an add-on",
      "SEO foundation: structured data, sitemaps, meta per page",
    ],
    features: [
      "Marketing sites, portals, and landing pages",
      "Headless CMS integration (Sanity, Strapi)",
      "E-commerce and payment gateway integration",
      "Analytics, conversion tracking, and A/B testing setup",
      "Hosting, DNS, SSL, and ongoing maintenance",
    ],
    industries: ["smes", "ngos", "education", "retail", "government"],
    color: "text-indigo-600 bg-indigo-100",
  },
  {
    slug: "managed-it-support",
    title: "Managed IT Support",
    short: "Outsourced IT desk with SLAs — keep your team productive, without hiring in-house.",
    description:
      "Our managed support service acts as an extension of your team. We handle helpdesk tickets, patch management, backups, and hardware lifecycle — with clear response-time SLAs and a named account manager who actually knows your environment.",
    icon: LifeBuoy,
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Predictable monthly cost instead of surprise IT bills",
      "Response-time SLAs in writing, tracked monthly",
      "Named account manager, not a rotating call centre",
      "Proactive monitoring — issues caught before users notice",
    ],
    features: [
      "Helpdesk (email, phone, WhatsApp) with tracked tickets",
      "Endpoint monitoring, patching, and antivirus management",
      "Backup verification and disaster recovery testing",
      "User onboarding, offboarding, and access reviews",
      "Monthly reporting on ticket volume, uptime, and SLA compliance",
    ],
    industries: ["smes", "ngos", "healthcare", "retail", "finance"],
    color: "text-emerald-600 bg-emerald-100",
  },
  {
    slug: "cctv-installation",
    title: "CCTV System Installation",
    short: "End-to-end CCTV and surveillance — installed, secured, and remotely monitored.",
    description:
      "We design and install CCTV systems for homes, offices, schools, and commercial premises. Every installation combines modern HD/IP cameras, secure video storage, and mobile remote monitoring — with a security-first approach so the surveillance system itself doesn't become an attack surface.",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80",
    benefits: [
      "Site walk-through and coverage plan before you commit",
      "Cameras and NVRs from reputable brands with local warranty",
      "Hardened default credentials and firmware — not out-of-the-box insecure",
      "Remote viewing from your phone with encrypted access",
    ],
    features: [
      "On-site survey and surveillance system design",
      "HD analogue and IP camera installation",
      "DVR/NVR setup with secure, redundant video storage",
      "Remote monitoring via mobile and web dashboards",
      "System maintenance, firmware updates, and support",
    ],
    industries: ["retail", "smes", "education", "healthcare", "manufacturing"],
    color: "text-rose-600 bg-rose-100",
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
