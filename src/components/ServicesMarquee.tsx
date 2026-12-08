import { MARQUEE_ITEMS } from '../data/services';

export default function ServicesMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="w-full overflow-hidden border-y border-white/10 py-2.5 select-none"
      aria-label="Printing Services Marquee"
    >
      <div className="animate-marquee flex items-center">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center shrink-0 text-[11px] md:text-[12px] font-medium tracking-[0.06em] uppercase text-white/55 whitespace-nowrap"
          >
            <span className="px-3 md:px-4">{item}</span>
            <span className="text-[#FF2222]" aria-hidden="true">
              ✳
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
