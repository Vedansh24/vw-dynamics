export type ProjectWireframeVariant = "real-estate" | "healthcare" | "saas";

export interface Project {
  id: string;
  index: string;
  title: string;
  slug: string;
  industry: string;
  tagline: string;
  challenge: string;
  solution: string;
  features: string[];
  liveUrl: string;
  isLive: boolean;
  ctaLabel: string;
  wireframe: ProjectWireframeVariant;
  metrics: ReadonlyArray<{
    label: string;
    value: string;
  }>;
  image: string;
}

export const projects: Project[] = [
  {
    id: "viva-goa-realty",
    index: "01",
    title: "Viva Goa Realty",
    slug: "viva-goa-realty",
    industry: "Real Estate & CRM",
    tagline:
      "Mobile-first property catalogue, role-based broker CRM, automatic image watermarking, 1-click WhatsApp list sharing, and automated portal lead webhooks.",
    challenge:
      "Luxury real estate advisors were losing high-intent leads across disconnected spreadsheets while manually resizing, watermarking, and sending property media over WhatsApp.",
    solution:
      "We engineered a high-speed Next.js property portal backed by a role-based broker CRM that automatically watermarks uploaded assets, ingests portal leads via webhooks, and generates 1-click WhatsApp buyer shortlists.",
    features: [
      "Mobile-first property catalogue with instant locality & budget filtering",
      "Role-based broker CRM for inventory, lead stages, and advisor assignment",
      "Automatic server-side brand watermarking on all uploaded property imagery",
      "1-click WhatsApp shortlist sharing with formatted buyer previews",
      "Automated portal lead webhooks with sub-minute advisor notifications",
    ],
    liveUrl: "https://www.vivagoarealty.com",
    isLive: true,
    ctaLabel: "Visit Live Site",
    wireframe: "real-estate",
    metrics: [
      { label: "Watermark Pipeline", value: "Automated" },
      { label: "Lead Dispatch", value: "1-Click WA" },
      { label: "Access Model", value: "Role-Based" },
    ],
    image: "/images/viva-goa-realty.png",
  },
  {
    id: "medimeet",
    index: "02",
    title: "MediMeet",
    slug: "medimeet",
    industry: "Healthcare & Booking",
    tagline:
      "Digital healthcare platform streamlining doctor discovery, slot selection, and patient appointment management.",
    challenge:
      "Clinics and independent practitioners struggled with manual phone scheduling, overlapping appointment slots, and zero real-time visibility for incoming patients.",
    solution:
      "We built an end-to-end digital healthcare booking system featuring verified specialist discovery, conflict-free slot scheduling, and a unified appointment dashboard for clinical staff and patients.",
    features: [
      "Structured doctor discovery by specialty, availability, and clinic location",
      "Real-time slot selection engine preventing double-bookings",
      "Streamlined patient appointment confirmation and status tracking",
      "Clean, low-latency mobile interface built for quick patient checkouts",
    ],
    liveUrl: "https://medimeet-flame.vercel.app/",
    isLive: true,
    ctaLabel: "Visit Live Site",
    wireframe: "healthcare",
    metrics: [
      { label: "Booking Flow", value: "3-Step" },
      { label: "Slot Conflicts", value: "Zero" },
      { label: "Mobile UX", value: "First-Class" },
    ],
    image: "/images/medimeet.png",
  },
  {
    id: "flowforge",
    index: "03",
    title: "FlowForge",
    slug: "flowforge",
    industry: "SaaS & Operations",
    tagline:
      "Multi-tenant workspace and task management dashboard for growing teams.",
    challenge:
      "Multi-team organizations lacked an isolated, fast internal workspace to manage recurring client deliverables, role permissions, and cross-functional task handoffs without SaaS bloat.",
    solution:
      "We architected a multi-tenant operations SaaS platform with strict tenant data isolation, keyboard-first task workflows, and customizable team accountability pipelines.",
    features: [
      "Multi-tenant workspace isolation with organization-level permissions",
      "Structured sprint & operational task boards with status transitions",
      "Activity timelines and assignment tracking across distributed teams",
      "Modular TypeScript API layer designed for enterprise scaling",
    ],
    liveUrl: "#contact",
    isLive: false,
    ctaLabel: "Private Enterprise Demo",
    wireframe: "saas",
    metrics: [
      { label: "Architecture", value: "Multi-Tenant" },
      { label: "Workspace Speed", value: "Sub-100ms" },
      { label: "Deployment", value: "Private Cloud" },
    ],
    image: "/images/flowforge.png",
  },
];
