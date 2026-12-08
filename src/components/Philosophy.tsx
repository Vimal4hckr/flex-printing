import { useEffect, useRef, useState } from 'react';

export default function Philosophy() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const el = imageWrapRef.current;
    if (!el || revealed) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      const inX = rect.left < window.innerWidth * 0.92 && rect.right > 0;
      const inY = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
      if (inX && inY) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);

    const onScroll = () => {
      if (checkVisible()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [revealed]);

  return (
    <section
      id="philosophy"
      aria-label="Our Philosophy"
      className="w-full xl:w-auto xl:h-screen shrink-0 bg-[#0C0C0C] flex flex-col xl:flex-row border-t xl:border-t-0 xl:border-l border-white/10"
    >
      {/* Large Full-Height Studio Photograph */}
      <div
        ref={imageWrapRef}
        className="relative w-full h-[65svh] md:h-[70svh] xl:w-[500px] min-[1400px]:w-[600px] xl:h-screen shrink-0 overflow-hidden bg-[#0C0C0C]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,255,255,0.06)_0%,rgba(12,12,12,0)_68%)]"
        />
        <img
          src="/assets/aistudio/image_35661abb.png"
          alt="Sanjay Flex Printing founder studio portrait"
          referrerPolicy="no-referrer"
          className={`relative w-full h-full object-cover object-top will-change-transform transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.06]'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0C0C0C] to-transparent"
        />
      </div>

      {/* Editorial Statement & Philosophy Copy */}
      <div className="w-full xl:w-[620px] min-[1400px]:w-[740px] xl:h-screen shrink-0 px-4 md:px-8 xl:px-[52px] min-[1400px]:px-[72px] py-16 xl:pt-[100px] xl:pb-[44px] flex flex-col justify-between gap-12">
        <h3 className="text-[34px] sm:text-[42px] md:text-[48px] min-[1400px]:text-[56px] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-white max-w-[660px]">
          WE BRING YOUR BRAND’S VISION TO LIFE THROUGH CREATIVE PRINTING.
        </h3>

        <div className="max-w-[460px] space-y-5">
          <p className="text-[14px] font-medium text-white tracking-[-0.01em]">
            (Our Philosophy)
          </p>
          <p className="text-[14px] md:text-[15px] font-medium leading-[1.6] tracking-[-0.01em] text-white/62">
            Every print has a purpose. Every design carries a message. At Sanjay Flex
            Printing, we believe powerful visuals create lasting impressions.
          </p>
          <p className="text-[14px] md:text-[15px] font-medium leading-[1.6] tracking-[-0.01em] text-white/62">
            From everyday promotional materials to large-scale commercial advertising, we
            turn creative ideas into high-quality printed experiences — combining
            creativity, printing technology and attention to detail to make every project
            stand out.
          </p>
        </div>
      </div>
    </section>
  );
}
