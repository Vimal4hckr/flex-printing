import { useState } from 'react';
import { STUDIO_GALLERY_ITEMS } from '../data/services';

export default function StudioGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = STUDIO_GALLERY_ITEMS[activeIndex];

  return (
    <section
      id="gallery"
      aria-label="Inside Our Printing World"
      className="w-full xl:w-auto xl:h-screen shrink-0 bg-[#0C0C0C] flex flex-col xl:flex-row items-stretch xl:items-center px-4 md:px-8 xl:px-[44px] min-[1400px]:px-[64px] py-12 xl:py-0 gap-10 xl:gap-12 min-[1400px]:gap-16 border-t xl:border-t-0 border-white/10"
    >
      {/* Tall Vertical Studio Showcase Image */}
      <div className="w-full xl:w-[360px] min-[1400px]:w-[420px] h-[58svh] md:h-[64svh] xl:h-[540px] min-[1400px]:h-[620px] shrink-0 overflow-hidden bg-[#141414] relative">
        {STUDIO_GALLERY_ITEMS.map((item, idx) => (
          <img
            key={item.id}
            src={item.image}
            alt={`${item.number}. ${item.title} — ${item.subtitle}`}
            referrerPolicy="no-referrer"
            style={{ objectPosition: item.objectPosition }}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out ${
              idx === activeIndex
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-[1.03] pointer-events-none'
            }`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-white/70 tabular-nums">
            {activeItem.number}. {activeItem.title}
          </p>
          <p className="text-[13px] font-medium text-white/95 mt-0.5 leading-snug">
            {activeItem.caption}
          </p>
        </div>
      </div>

      {/* Right Interactive World Index */}
      <div className="w-full xl:w-[420px] min-[1400px]:w-[480px] shrink-0 flex flex-col justify-center">
        <p className="text-[14px] font-medium text-white tracking-[-0.01em] mb-4">
          (Inside Our Printing World)
        </p>

        <p className="text-[14px] md:text-[15px] font-medium leading-[1.6] tracking-[-0.01em] text-white/62 mb-4">
          Great printing begins with creativity, curiosity and an eye for detail. Explore
          the machines, materials, colours and finished creations behind our work.
        </p>
        <p className="text-[13px] font-medium leading-[1.55] tracking-[-0.01em] text-white/45 mb-8">
          Select or hover any craft pillar below to inspect our Coimbatore studio floor:
        </p>

        <div className="w-full">
          {STUDIO_GALLERY_ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`w-full py-3.5 text-left flex items-center justify-between cursor-pointer transition-all duration-200 focus:outline-none focus-visible:text-white ${
                  isActive
                    ? 'border-t-2 border-white text-white'
                    : 'border-t border-white/14 text-white/25 hover:text-white/75'
                }`}
              >
                <span className="text-[15px] md:text-[16px] font-medium tracking-[-0.01em]">
                  <span className="tabular-nums mr-2">{item.number}.</span>
                  {item.title}
                </span>
                <span
                  className={`text-[12px] transition-opacity duration-200 ${
                    isActive ? 'opacity-90' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                >
                  ●
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
