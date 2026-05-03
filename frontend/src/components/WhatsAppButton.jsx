import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../lib/data";

export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi GrowVibe Digitals, I'd like to discuss a project."
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-floating-button"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-400/40 blur-xl scale-110 group-hover:scale-125 transition-transform" />
      <span className="relative flex items-center gap-2 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-black font-semibold px-4 py-3 shadow-[0_10px_30px_-5px_rgba(16,185,129,0.5)] hover:scale-105 transition-transform">
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm">Chat with us</span>
      </span>
    </a>
  );
}
