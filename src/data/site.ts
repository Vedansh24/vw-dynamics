export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  whatsappNumber: string;
  phone: string;
  phoneHref: string;
  email: string;
  location: string;
  navLinks: ReadonlyArray<{
    label: string;
    href: string;
  }>;
  getWhatsAppUrl: (message?: string) => string;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Hi VW Dynamics, I'd like to discuss a software or website project for our business.";

export const SITE_CONFIG: SiteConfig = {
  name: "VW Dynamics",
  tagline: "Websites & CRM Software",
  description:
    "We build websites and CRM software that keep your enquiries and follow-ups in one place.",
  whatsappNumber: "919039467289",
  phone: "+91 90394 67289",
  phoneHref: "tel:+919039467289",
  email: "vedanshwagh1@gmail.com",
  location: "Indore, India · Working with clients online",
  navLinks: [
    { label: "Solutions", href: "#solutions" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
  getWhatsAppUrl(message?: string): string {
    const text = message?.trim() ? message.trim() : DEFAULT_WHATSAPP_MESSAGE;
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(text)}`;
  },
};
