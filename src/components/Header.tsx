interface HeaderProps {
  scrollProgress: number;
  isRightOverRed: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenPlayground: () => void;
}

export default function Header({
  scrollProgress,
  isRightOverRed,
  onNavigate,
  onOpenPlayground,
}: HeaderProps) {
  const percentage = Math.min(100, Math.max(0, Math.round(scrollProgress * 100)));
  const rightInkClass = isRightOverRed
    ? 'text-[#0C0C0C] hover:text-[#0C0C0C]/70'
    : 'text-white hover:text-white/70';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[72px] px-4 md:px-5 flex items-center justify-between pointer-events-none">
      {/* Left Cluster: Geometric Brand Mark + Progress Percentage */}
      <div className="flex items-center gap-6 md:gap-12 pointer-events-auto">
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          aria-label="Sanjay Flex Printing — Back to start"
          className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2222] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
        >
          <img
            src="/assets/aistudio/image_43abc391.png"
            alt="Sanjay Flex Printing logo"
            referrerPolicy="no-referrer"
            className="h-11 md:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </button>

        <div className="hidden md:flex items-center text-[14px] font-medium tracking-[-0.01em] text-white/95 whitespace-nowrap shrink-0">
          <span>Progress</span>
          <span className="ml-1.5 tabular-nums">({percentage}%)</span>
        </div>
      </div>

      {/* Right Cluster: Availability + Clean Editorial Nav Links */}
      <div
        className={`flex items-center gap-4 md:gap-6 xl:gap-7 pointer-events-auto transition-colors duration-200 ${
          isRightOverRed ? 'text-[#0C0C0C]' : 'text-white'
        }`}
      >
        <div className="hidden xl:flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0">
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${
              isRightOverRed ? 'bg-[#0C0C0C]' : 'bg-white'
            }`}
            aria-hidden="true"
          />
          <span>OPEN FOR PRINT ORDERS</span>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-3 sm:gap-4 md:gap-5 text-[12px] sm:text-[13px] md:text-[14px] font-medium tracking-[-0.01em]"
        >
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-current after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 ${rightInkClass}`}
          >
            Our Work
          </button>
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className={`hidden sm:inline-flex relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-current after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 ${rightInkClass}`}
          >
            Print Gallery
          </button>
          <a
            href="/playground"
            onClick={(e) => {
              e.preventDefault();
              onOpenPlayground();
            }}
            className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-current after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 ${rightInkClass}`}
          >
            Print Playground
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-current after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 ${rightInkClass}`}
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}
