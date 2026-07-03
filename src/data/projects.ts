export interface Project {
  slug: string;
  title: string;
  client: string;
  industry_slug: string;
  service_slugs: string[];
  summary: string;
  image: string;
  challenge: string;
  approach: string[];
  outcomes: { metric: string; label: string }[];
  testimonial?: { quote: string; author: string; role: string };
  year: number;
}

export const projects: Project[] = [
  {
    slug: "county-office-network-rollout",
    title: "Campus-wide Network & Wi-Fi Rollout for a County Government Office",
    client: "County Government Department (Western Kenya)",
    industry_slug: "government",
    service_slugs: ["network-installation", "ict-hardware", "managed-it-support"],
    summary:
      "Designed and deployed a segmented office network with enterprise Wi-Fi across a three-storey county government building, replacing an unmanaged, ad-hoc setup.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80",
    challenge:
      "The department relied on daisy-chained consumer routers, unstable Wi-Fi, and no VLAN separation between finance, HR, and public-Wi-Fi traffic. Regular outages disrupted service delivery to citizens.",
    approach: [
      "Full site survey, cabling audit, and Wi-Fi heatmap analysis",
      "Structured Cat6a re-cabling with a labelled patch panel",
      "Enterprise access points on a segmented, VLAN-separated LAN",
      "Firewalled edge with guest-Wi-Fi isolation and content filtering",
      "Handover documentation, topology map, and support runbook",
    ],
    outcomes: [
      { metric: "99.8%", label: "Uptime measured over 90 days post-launch" },
      { metric: "3x", label: "Wi-Fi throughput improvement in benchmark tests" },
      { metric: "0", label: "Security incidents recorded in first 6 months" },
    ],
    testimonial: {
      quote:
        "For the first time our staff can rely on the network to get their work done. Documentation is proper, and support tickets are actually tracked.",
      author: "ICT Officer",
      role: "County Government Department",
    },
    year: 2025,
  },
  {
    slug: "sacco-core-system-modernisation",
    title: "SACCO Core Systems Modernisation & Security Audit",
    client: "Regional SACCO (Nyanza)",
    industry_slug: "finance",
    service_slugs: ["cybersecurity", "cloud-solutions", "software-development"],
    summary:
      "Migrated an on-prem SACCO management system to a resilient cloud environment and remediated a backlog of security findings from an internal audit.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    challenge:
      "The SACCO's core system ran on an ageing on-prem server with no verified backups and 40+ open findings from a SASRA-driven internal IT audit.",
    approach: [
      "Cloud landing zone with SSO, MFA, and least-privilege IAM",
      "Verified daily backups with quarterly restore drills",
      "Prioritised remediation of the top 20 highest-risk audit findings",
      "Staff security-awareness training for all branch users",
    ],
    outcomes: [
      { metric: "40 → 3", label: "Open audit findings reduced within 90 days" },
      { metric: "< 15 min", label: "Recovery time objective, verified in drills" },
      { metric: "100%", label: "Branch staff completed security-awareness training" },
    ],
    year: 2025,
  },
  {
    slug: "school-computer-lab-rollout",
    title: "Computer Lab Rollout & Coding Curriculum for a Secondary School",
    client: "Secondary School (Kisumu County)",
    industry_slug: "education",
    service_slugs: ["ict-hardware", "network-installation", "website-development"],
    summary:
      "Supplied and installed a 30-seat computer lab, deployed a school website, and trained teachers to deliver an introductory coding curriculum.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    challenge:
      "The school had received a CSR grant to equip a computer lab but no partner to design, deliver, and train staff on how to actually use it.",
    approach: [
      "30 refurbished business-grade PCs, imaged and asset-tagged",
      "Structured cabling, a managed switch, and content-filtered internet",
      "Simple, editor-friendly school website with news and admissions info",
      "5-day teacher training on lab management and intro coding lessons",
    ],
    outcomes: [
      { metric: "30", label: "Learner workstations deployed and inventoried" },
      { metric: "12", label: "Teachers trained on the coding curriculum" },
      { metric: "4x", label: "Increase in online admissions enquiries in 3 months" },
    ],
    year: 2025,
  },
  {
    slug: "retail-chain-cctv-and-pos",
    title: "Multi-branch CCTV & POS Network for a Retail Chain",
    client: "Retail Chain (Western Kenya, 6 branches)",
    industry_slug: "retail",
    service_slugs: ["cctv-installation", "network-installation", "managed-it-support"],
    summary:
      "Installed IP CCTV across six retail branches with a central monitoring dashboard, and upgraded the branch networks to keep POS terminals stable at peak.",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80",
    challenge:
      "The chain had inconsistent CCTV coverage (mostly non-functional), and branch POS terminals regularly disconnected during peak hours — losing revenue and eroding customer trust.",
    approach: [
      "Standardised IP CCTV coverage plan applied across all six branches",
      "NVRs with 30-day secure video retention and encrypted remote access",
      "Segmented POS network with QoS to guarantee terminal uptime",
      "Central dashboard for owners to view any branch from mobile",
    ],
    outcomes: [
      { metric: "6", label: "Branches brought onto a consistent standard" },
      { metric: "> 99%", label: "POS terminal uptime during peak trading hours" },
      { metric: "-70%", label: "Reduction in shrinkage-related incidents reported" },
    ],
    year: 2026,
  },
  {
    slug: "clinic-emr-and-network",
    title: "Clinic Network Rebuild & EMR Integration",
    client: "Private Medical Clinic (Kisumu)",
    industry_slug: "healthcare",
    service_slugs: ["network-installation", "cybersecurity", "managed-it-support"],
    summary:
      "Rebuilt an unreliable clinic network, integrated the EMR with the lab and billing systems, and put a Data Protection Act-aligned baseline in place.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    challenge:
      "Clinicians were losing 30+ minutes per day to network drops and manual re-entry between the EMR, lab system, and billing platform.",
    approach: [
      "Full network rebuild with segmented clinical, admin, and guest VLANs",
      "EMR ↔ lab ↔ billing integration via a middleware layer",
      "Data protection baseline: access reviews, backups, audit logging",
      "Ongoing managed support with a 2-hour response SLA",
    ],
    outcomes: [
      { metric: "-30 min", label: "Daily time saved per clinician on data re-entry" },
      { metric: "100%", label: "Patient records covered by verified daily backups" },
      { metric: "2 hr", label: "Guaranteed support response time, tracked monthly" },
    ],
    year: 2026,
  },
  {
    slug: "ngo-me-platform",
    title: "Custom M&E Platform for a Development NGO",
    client: "Development NGO (Regional programme, Nyanza)",
    industry_slug: "ngos",
    service_slugs: ["software-development", "cloud-solutions"],
    summary:
      "Built a custom monitoring & evaluation platform that collects beneficiary data offline in the field and produces donor-ready reports automatically.",
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
    challenge:
      "The NGO relied on paper forms and Excel to track thousands of beneficiaries. Producing a single donor report took weeks and often surfaced inconsistencies.",
    approach: [
      "Offline-capable mobile data collection for field officers",
      "Consent capture and beneficiary-privacy controls built in",
      "Automated dashboards and one-click donor report generation",
      "Role-based access aligned to programme, region, and funder",
    ],
    outcomes: [
      { metric: "5,000+", label: "Beneficiaries onboarded to the platform" },
      { metric: "-80%", label: "Reduction in time to produce a donor report" },
      { metric: "0", label: "Data protection incidents since launch" },
    ],
    year: 2026,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
