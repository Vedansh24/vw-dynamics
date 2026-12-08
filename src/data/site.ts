export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  whatsappNumber: string;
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
  tagline: "Software & Digital Systems",
  description:
    "Custom websites, CRMs, and scalable web applications engineered for growing businesses.",
  whatsappNumber: "919999999999",
  email: "contact@vwdynamics.com",
  location: "Indore, India · Serving Clients Worldwide",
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
