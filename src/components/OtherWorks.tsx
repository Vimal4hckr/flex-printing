import { useState, type MouseEvent } from 'react';
import { OTHER_WORKS, type OtherWorkItem } from '../data/projects';

interface OtherWorksProps {
  onSelectWork: (item: OtherWorkItem) => void;
}

export default function OtherWorks({ onSelectWork }: OtherWorksProps) {
  const [hoveredItem, setHoveredItem] = useState<OtherWorkItem | null>(null);
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPreviewPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="other-works"
      aria-label="Other Works"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredItem(null)}
      className="w-full xl:w-[1180px] min-[1400px]:w-[1440px] xl:h-screen shrink-0 bg-[#0C0C0C] px-4 md:px-8 xl:px-[48px] min-[1400px]:px-[64px] pt-20 xl:pt-[100px] pb-16 xl:pb-[36px] flex flex-col justify-between relative"
    >
      <div className="w-full">
        <h3 className="text-[34px] md:text-[44px] min-[1400px]:text-[50px] font-bold uppercase tracking-[-0.03em] leading-none text-white mb-10 md:mb-12">
          OTHER WORKS
        </h3>

        {/* Directory Table Header */}
        <div className="grid grid-cols-[1.5fr_0.5fr_1fr] md:grid-cols-[2fr_0.8fr_1.4fr] gap-4 pb-3.5 border-b border-white/14 text-[12px] md:text-[13px] font-medium text-white/45 tracking-[-0.01em]">
          <span>NAME</span>
          <span>YEAR</span>
          <span className="text-right md:text-left">SERVICES</span>
        </div>

        {/* Directory Rows */}
        <div className="divide-y divide-white/12 border-b border-white/12">
          {OTHER_WORKS.map((work) => {
            const isHovered = hoveredItem?.id === work.id;
            return (
              <button
                key={work.id}
                type="button"
                onClick={() => onSelectWork(work)}
                onMouseEnter={() => setHoveredItem(work)}
                onFocus={() => setHoveredItem(work)}
                className="w-full grid grid-cols-[1.5fr_0.5fr_1fr] md:grid-cols-[2fr_0.8fr_1.4fr] gap-4 py-4 md:py-[18px] text-left items-center cursor-pointer transition-colors duration-200 hover:bg-white/[0.03] focus:outline-none focus-visible:bg-white/[0.05] group"
              >
                <span
                  className={`text-[13px] md:text-[15px] font-medium uppercase tracking-[-0.01em] transition-all duration-200 truncate pr-2 ${
                    isHovered
                      ? 'text-white translate-x-1.5'
                      : 'text-white/90 group-hover:text-white'
                  }`}
                >
                  {work.name}
                </span>
                <span className="text-[13px] md:text-[15px] font-medium tabular-nums text-white/80">
                  {work.year}
                </span>
                <span className="text-[12px] md:text-[15px] font-medium text-white/75 text-right md:text-left truncate">
                  {work.services}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle Bottom Index Caption */}
      <div className="hidden xl:flex items-center justify-between pt-4 text-[12px] font-medium text-white/40 tracking-[-0.01em]">
        <span>COIMBATORE PRINT ARCHIVE</span>
        <span className="tabular-nums">08 PROJECTS</span>
      </div>

      {/* Desktop Floating Hover Preview Image */}
      {hoveredItem && (
        <div
          className="hidden xl:block pointer-events-none absolute z-30 w-[220px] h-[275px] overflow-hidden border border-white/15 bg-[#141414] shadow-2xl transition-opacity duration-200"
          style={{
            left: `${Math.min(Math.max(previewPos.x + 28, 40), 960)}px`,
            top: `${Math.min(Math.max(previewPos.y - 140, 96), 540)}px`,
          }}
          aria-hidden="true"
        >
          <img
            src={hoveredItem.previewImage}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </section>
  );
}
