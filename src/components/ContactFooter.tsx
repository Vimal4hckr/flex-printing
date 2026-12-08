import { useState } from 'react';
import { ArrowUp, Instagram } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/services';

interface ContactFooterProps {
  onBackToTop: () => void;
}

export default function ContactFooter({ onBackToTop }: ContactFooterProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(BUSINESS_CONTACT.phoneDisplay).catch(() => {});
    }
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 1800);
  };

  return (
    <footer
      id="contact"
      aria-label="Contact and Footer"
      className="w-full xl:w-[500px] min-[1400px]:w-[580px] min-h-[82svh] xl:h-screen shrink-0 bg-[#FF2222] text-[#0C0C0C] px-5 md:px-9 xl:px-[40px] min-[1400px]:px-[44px] pt-16 xl:pt-[90px] pb-7 xl:pb-[24px] flex flex-col justify-between"
    >
      {/* Top Oversized Contact Heading */}
      <div className="space-y-6">
        <h2 className="text-[52px] sm:text-[64px] md:text-[74px] xl:text-[66px] min-[1400px]:text-[76px] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#0C0C0C]">
          LET’S <span aria-hidden="true">✳</span>
          <br />
          CREATE
          <br />
          SOMETHING
          <br />
          VISIBLE.
        </h2>

        <p className="text-[14px] md:text-[15px] font-medium leading-[1.5] tracking-[-0.01em] text-[#0C0C0C]/90 max-w-[330px]">
          Have a printing requirement or an advertising idea? Let’s talk and bring your
          vision to life.
        </p>

        <div className="flex flex-wrap items-center gap-5 pt-1">
          <a
            href={BUSINESS_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[15px] md:text-[16px] font-semibold tracking-[-0.02em] text-[#0C0C0C] border-b border-[#0C0C0C] pb-1 hover:gap-3.5 transition-all duration-200 whitespace-nowrap"
          >
            <span>GET IN TOUCH</span>
            <span aria-hidden="true">→→</span>
          </a>

          <a
            href={BUSINESS_CONTACT.emailHref}
            className="inline-flex items-center text-[13px] font-medium text-[#0C0C0C]/85 hover:text-[#0C0C0C] border-b border-[#0C0C0C]/40 pb-0.5 transition-colors whitespace-nowrap"
          >
            Send Email
          </a>
        </div>

        {/* Direct Business Contact Details */}
        <div className="pt-3 border-t border-[#0C0C0C]/15 space-y-1.5 text-[13px] font-medium text-[#0C0C0C]/90">
          <p className="font-semibold tracking-[-0.01em]">
            {BUSINESS_CONTACT.brandName}® · {BUSINESS_CONTACT.location}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={BUSINESS_CONTACT.phoneHref}
              className="hover:underline tabular-nums whitespace-nowrap font-semibold"
            >
              {BUSINESS_CONTACT.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="text-[11px] uppercase tracking-[0.04em] border border-[#0C0C0C]/35 px-1.5 py-0.5 cursor-pointer hover:bg-[#0C0C0C] hover:text-[#FF2222] transition-colors"
            >
              {copiedPhone ? 'Copied' : 'Copy No.'}
            </button>
          </div>
          <p className="truncate">
            <a href={BUSINESS_CONTACT.emailHref} className="hover:underline">
              {BUSINESS_CONTACT.email}
            </a>
          </p>
          <p>
            <a
              href={BUSINESS_CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Sanjay Flex Printing on Instagram (@sparrow_sanju789_)"
              className="inline-flex items-center gap-1.5 hover:underline font-medium"
            >
              <Instagram className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{BUSINESS_CONTACT.instagramHandle}</span>
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Minimal Footer */}
      <div className="pt-8 space-y-2.5">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] md:text-[13px] font-medium text-[#0C0C0C]">
            <a
              href={BUSINESS_CONTACT.phoneHref}
              className="hover:underline tabular-nums whitespace-nowrap"
            >
              {BUSINESS_CONTACT.phoneDisplay}
            </a>
            <a
              href={BUSINESS_CONTACT.emailHref}
              className="hover:underline whitespace-nowrap"
            >
              {BUSINESS_CONTACT.email}
            </a>
            <a
              href={BUSINESS_CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sanjay Flex Printing on Instagram"
              className="inline-flex items-center gap-1 hover:underline font-semibold whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS_CONTACT.instagramHandle}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.04em] text-[#0C0C0C] hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] md:text-[13px] font-medium text-[#0C0C0C]/85">
          <span>Thanks for visiting our creative world.</span>
          <span className="tabular-nums">© 2026</span>
        </div>
      </div>
    </footer>
  );
}
