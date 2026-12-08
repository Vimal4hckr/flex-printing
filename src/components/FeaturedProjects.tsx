import { useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, type FeaturedProject } from '../data/projects';

interface FeaturedProjectsProps {
  onSelectProject: (project: FeaturedProject) => void;
}

export default function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="projects"
      aria-label="Selected Print Works"
      className="w-full xl:w-auto xl:h-screen shrink-0 bg-[#0C0C0C] flex flex-col xl:flex-row xl:pl-[92px] min-[1400px]:pl-[100px] relative"
    >
      {/* Subtle Desktop Gutter Section Label */}
      <div className="hidden xl:flex flex-col justify-between items-center w-[92px] min-[1400px]:w-[100px] h-screen py-24 absolute left-0 top-0 border-r border-white/10 pointer-events-none select-none">
        <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-white/45 [writing-mode:vertical-rl] rotate-180">
          SELECTED PRINT WORKS
        </span>
        <span className="text-[11px] font-medium tabular-nums text-white/35">01—05</span>
      </div>

      {/* Mobile / Tablet Section Title */}
      <div className="xl:hidden px-4 md:px-6 pt-16 pb-6 border-t border-white/10">
        <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-white/55">
          (SELECTED PRINT WORKS)
        </p>
      </div>

      {FEATURED_PROJECTS.map((project) => {
        const isHovered = hoveredId === project.id;

        return (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
            onMouseMove={handleMouseMove}
            className="group relative w-full xl:w-[384px] min-[1400px]:w-[504px] xl:h-screen shrink-0 text-left border-b xl:border-b-0 xl:border-r border-white/12 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF2222] bg-[#0C0C0C] flex flex-col justify-between"
          >
            {/* Mobile/Tablet Top Category Rows */}
            <div className="xl:hidden w-full px-4 md:px-6 pt-4 pb-2 bg-[#0C0C0C] z-10">
              <div className="py-3 border-t border-white/14 text-[14px] font-medium text-white/85">
                {project.categories[0]}
              </div>
              <div className="py-3 border-t border-white/14 text-[14px] font-medium text-white/85">
                {project.categories[1]}
              </div>
            </div>

            {/* Full-bleed Photograph Layer */}
            <div className="relative xl:absolute inset-0 w-full h-[64svh] sm:h-[70svh] xl:h-full overflow-hidden bg-[#141414]">
              <img
                src={project.image}
                alt={`${project.title} — ${project.categories.join(', ')}`}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                  isHovered
                    ? 'xl:opacity-95 xl:scale-[1.04]'
                    : 'opacity-100 xl:opacity-[0.24] xl:scale-100'
                }`}
              />
              {/* Editorial Scrim */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isHovered
                    ? 'bg-gradient-to-b from-black/55 via-black/25 to-black/75'
                    : 'bg-gradient-to-b from-black/45 via-black/20 to-black/75 xl:from-black/70 xl:via-black/50 xl:to-black/85'
                }`}
              />

              {/* Mobile / Tablet Overlay Content */}
              <div className="xl:hidden absolute inset-0 p-5 md:p-7 flex flex-col justify-between z-10">
                <div className="flex items-start justify-between">
                  <span className="text-[76px] md:text-[96px] font-medium leading-none tracking-[-0.04em] tabular-nums text-white">
                    {project.number}
                  </span>
                  <span
                    className="w-12 h-12 rounded-full bg-white text-[#FF2222] flex items-center justify-center shadow-lg"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
                <div>
                  <p className="text-[13px] font-medium text-white/85 tabular-nums mb-1.5">
                    {project.year}
                  </p>
                  <h2 className="text-[38px] md:text-[52px] font-bold uppercase leading-[0.96] tracking-[-0.03em] text-white whitespace-pre-line">
                    {project.shortTitle}
                  </h2>
                </div>
              </div>
            </div>

            {/* Desktop Full-Height Typography Overlay */}
            <div className="hidden xl:flex relative z-10 w-full h-full px-7 min-[1400px]:px-9 pt-[92px] pb-7 flex-col justify-between">
              <span className="text-[84px] min-[1400px]:text-[108px] font-medium leading-none tracking-[-0.04em] tabular-nums text-white transition-transform duration-500 group-hover:translate-y-1">
                {project.number}
              </span>

              <div className="my-auto pt-6">
                <p className="text-[14px] font-medium text-white/80 tabular-nums mb-2">
                  {project.year}
                </p>
                <h2 className="text-[34px] min-[1400px]:text-[44px] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-white whitespace-pre-line">
                  {project.shortTitle}
                </h2>
              </div>

              <div className="w-full">
                <div className="py-3.5 border-t border-white/18 text-[14px] font-medium text-white/90 tracking-[-0.01em]">
                  {project.categories[0]}
                </div>
                <div className="py-3.5 border-t border-white/18 text-[14px] font-medium text-white/90 tracking-[-0.01em]">
                  {project.categories[1]}
                </div>
              </div>
            </div>

            {/* Desktop Floating Circular "VIEW" Cursor */}
            {isHovered && (
              <div
                className="hidden xl:flex pointer-events-none absolute z-30 w-[72px] h-[72px] rounded-full bg-white text-[#FF2222] items-center justify-center text-[12px] font-bold tracking-[0.04em] uppercase shadow-2xl -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
                style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
                aria-hidden="true"
              >
                VIEW
              </div>
            )}
          </button>
        );
      })}
    </section>
  );
}
