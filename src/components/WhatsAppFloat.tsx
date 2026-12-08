import { BUSINESS_CONTACT } from '../data/services';

export default function WhatsAppFloat() {
  return (
    <a
      href={BUSINESS_CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      data-playground-ui="true"
      aria-label="Chat with Sanjay Flex Printing on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-[88px] right-4 md:bottom-[88px] md:right-6 z-40 inline-flex items-center gap-2.5 h-12 px-3.5 md:px-4 rounded-full bg-[#25D366] text-[#0C0C0C] shadow-[0_10px_28px_rgba(0,0,0,0.45)] border border-[#0C0C0C]/15 hover:bg-white hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.51 2 2 6.48 2 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.33A10.03 10.03 0 0 0 12.04 22C17.57 22 22.05 17.52 22.05 12S17.57 2 12.04 2Zm5.85 14.21c-.25.7-1.45 1.33-2 1.42-.51.08-1.17.12-1.88-.11-.43-.14-.99-.32-1.7-.63-3-1.3-4.96-4.33-5.11-4.53-.15-.2-1.22-1.62-1.22-3.09s.77-2.2 1.04-2.5c.28-.3.6-.37.8-.37h.58c.19 0 .44-.07.69.53.25.61.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.08.12.08.73-.17 1.43Z" />
      </svg>
      <span className="hidden sm:inline text-[12px] font-bold uppercase tracking-[0.04em]">
        WhatsApp
      </span>
    </a>
  );
}
