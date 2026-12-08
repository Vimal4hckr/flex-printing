import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HERO_SERVICES } from '../data/services';
import ServicesMarquee from './ServicesMarquee';
import CursorImageTrail from './CursorImageTrail';

interface HeroProps {
  ready: boolean;
  onExploreProjects: () => void;
}

export default function Hero({ ready, onExploreProjects }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ready || !heroRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="w-full xl:w-screen min-h-[100svh] xl:h-screen shrink-0 bg-[#000000] pt-[92px] pb-[20px] px-4 md:px-5 flex flex-col justify-between relative overflow-hidden"
    >
      <CursorImageTrail containerRef={heroRef} ready={ready} />

      {/* Top-Right Services Matrix + Continuous Marquee */}
      <div className="relative z-10 w-full flex flex-col items-end gap-5">
        <div className="hero-stagger w-full md:w-auto flex flex-row items-start justify-end gap-8 md:gap-14 xl:pr-4">
          <p className="text-[13px] md:text-[14px] font-medium text-white/90 tracking-[-0.01em] whitespace-nowrap shrink-0">
            (Services)
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-[13px] md:text-[14px] font-medium text-white/60 tracking-[-0.01em] leading-[1.45]">
            {HERO_SERVICES.map((service) => (
              <span key={service} className="whitespace-nowrap">
                {service}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-stagger w-full max-w-full xl:max-w-[680px] xl:pr-4">
          <ServicesMarquee />
        </div>
      </div>

      {/* Bottom Oversized Editorial Typography + Bottom Metadata Row */}
      <div className="relative z-10 w-full flex flex-col justify-end pt-10">
        {/* Line 1 + Location */}
        <div className="hero-stagger flex flex-col xl:flex-row xl:flex-wrap xl:items-start gap-1 xl:gap-5">
          <h1 className="text-[46px] sm:text-[66px] md:text-[92px] xl:text-[116px] min-[1400px]:text-[126px] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-white">
            HI, SANJAY<sup className="text-[0.52em] align-super font-bold">®</sup>{' '}
            <span className="inline-flex items-start gap-2.5 md:gap-4 xl:inline">
              <span>HERE</span>
              <span className="xl:hidden inline-flex flex-col pt-1 md:pt-2 text-[11px] md:text-[13px] font-medium normal-case leading-[1.2] tracking-[-0.01em] text-white/90">
                <span>From</span>
                <span>Coimbatore</span>
                <span>Tamil Nadu</span>
              </span>
            </span>
          </h1>
          <div className="hidden xl:block pt-2 text-[14px] font-medium leading-[1.25] tracking-[-0.01em] text-white/90 shrink-0">
            <p>From</p>
            <p>Coimbatore</p>
            <p>Tamil Nadu</p>
          </div>
        </div>

        {/* Line 2: (CREATIVE) → PRINTING */}
        <div className="hero-stagger flex flex-wrap items-center gap-2 md:gap-4 mt-1">
          <span className="text-[46px] sm:text-[68px] md:text-[96px] xl:text-[116px] min-[1400px]:text-[126px] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-white">
            (CREATIVE)
          </span>
          <svg
            viewBox="0 0 88 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[36px] h-[30px] sm:w-[52px] sm:h-[42px] md:w-[70px] md:h-[58px] xl:w-[84px] xl:h-[68px] text-white shrink-0"
            aria-hidden="true"
          >
            <path
              d="M4 36H78M78 36L48 6M78 36L48 66"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
          <span className="text-[46px] sm:text-[68px] md:text-[96px] xl:text-[116px] min-[1400px]:text-[126px] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-white">
            PRINTING
          </span>
        </div>

        {/* Bottom Metadata Row */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 pt-5 md:pt-6">
          <div className="flex items-center gap-4 text-[13px] md:text-[14px] font-medium tracking-[-0.01em] text-white/90">
            <span className="tabular-nums">VOLUME 01. ©26</span>
            <span className="hidden sm:inline text-white/45" aria-hidden="true">
              —
            </span>
            <span className="hidden sm:inline text-white/65">
              We transform creative ideas into impactful printed visuals.
            </span>
          </div>

          <button
            type="button"
            onClick={onExploreProjects}
            className="relative z-30 text-[13px] md:text-[14px] font-medium tracking-[-0.01em] text-white/95 hover:text-[#FF2222] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="hidden xl:inline">HEADING THIS WAY →</span>
            <span className="xl:hidden">FEATURED PROJECTS BELOW ↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
