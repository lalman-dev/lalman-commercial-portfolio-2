import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function FloatingWhatsApp() {
  const number = siteConfig.whatsapp.replace(/\D/g, "");

  if (!number) return null;

  const message = encodeURIComponent("Hello Lalman, I came across your portfolio and would like to discuss an opportunity.");

  return (
    <a
      className="floating-whatsapp"
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Lalman on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={23} strokeWidth={1.8} />
      <span>Let&apos;s talk</span>
    </a>
  );
}
