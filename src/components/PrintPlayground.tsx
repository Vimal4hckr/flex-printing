import { useEffect, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { PlaygroundItem } from '../data/playground';
import { BUSINESS_CONTACT } from '../data/services';
import Playground3DCanvas from './Playground3DCanvas';

interface PrintPlaygroundProps {
  onGoHome: () => void;
}

export default function PrintPlayground({ onGoHome }: PrintPlaygroundProps) {
  const [selectedItem, setSelectedItem] = useState<PlaygroundItem | null>(null);
  const [hoveredItem, setHoveredItem] = useState<PlaygroundItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Close modal on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedItem) {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedItem]);

  const whatsappInquiry = selectedItem
    ? `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        `Hello Sanjay Flex Printing, I saw "${selectedItem.title}" (${selectedItem.number}) in the Print Playground and would like to explore something similar.`
      )}`
    : BUSINESS_CONTACT.whatsappHref;

  return (
    <div
      className={`fixed inset-0 w-screen h-[100svh] bg-[#000000] text-white overflow-hidden select-none touch-none ${
        isDragging ? 'cursor-grabbing' : hoveredItem ? 'cursor-pointer' : 'cursor-grab'
      }`}
      aria-label="Print Playground — Interactive 3D Exhibition Space"
    >
      {/* Fullscreen Three.js 3D Exhibition Canvas */}
      <Playground3DCanvas
        modalOpen={Boolean(selectedItem)}
        onSelectItem={setSelectedItem}
        onHoverItem={setHoveredItem}
        onDraggingChange={setIsDragging}
      />

      {/* Minimal Bottom-Center Editorial Overlay */}
      <div
        data-playground-ui="true"
        className="fixed inset-x-0 bottom-0 z-30 pt-16 pb-7 md:pb-9 px-16 sm:px-5 bg-gradient-to-t from-[#000000] via-[#000000]/85 to-transparent pointer-events-none flex flex-col items-center text-center"
      >
        {/* Reserved non-shifting hovered card readout */}
        <p
          aria-live="polite"
          className={`h-5 mb-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase tabular-nums transition-opacity duration-200 whitespace-nowrap overflow-hidden text-ellipsis max-w-full ${
            hoveredItem && !selectedItem ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {hoveredItem ? (
            <>
              <span className="text-[#FF2222]">{hoveredItem.number}</span>
              <span className="text-white/45"> · </span>
              <span className="text-white">{hoveredItem.title}</span>
              <span className="hidden sm:inline text-white/55"> — {hoveredItem.category}</span>
            </>
          ) : null}
        </p>

        <h1 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65 mb-1.5">
          PRINT PLAYGROUND®
        </h1>
        <p className="text-[14px] md:text-[15px] font-medium tracking-[-0.01em] leading-[1.45] text-white max-w-[440px]">
          An experimental space of printing ideas, creative explorations and visual
          experiments.
        </p>
        <p className="hidden sm:block text-[12px] md:text-[13px] font-medium tracking-[-0.01em] text-white/55 mt-1 max-w-[460px]">
          A visual playground of printing experiments, creative concepts, materials and
          ideas.
        </p>

        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[14px] md:text-[15px] font-medium tracking-[-0.01em] text-white pointer-events-auto">
          <span className="text-white/80">MOVE OR DRAG TO EXPLORE</span>
          <span className="text-white/55">or</span>
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-white border-b border-white pb-0.5 hover:text-[#FF2222] hover:border-[#FF2222] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>SEND ME HOME</span>
            <span aria-hidden="true">→→</span>
          </button>
        </div>
      </div>

      {/* Enlarged Experiment Detail Modal (No backdrop-blur over WebGL canvas) */}
      {selectedItem && (
        <div
          data-playground-ui="true"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8 cursor-default"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto bg-[#0C0C0C] border border-white/15 grid grid-cols-1 md:grid-cols-[1.25fr_1fr]"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close experiment viewer"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 bg-white text-[#0C0C0C] flex items-center justify-center hover:bg-[#FF2222] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-[#141414] min-h-[300px] max-h-[65vh] md:max-h-[82vh] flex items-center justify-center overflow-hidden">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#FF2222] tabular-nums mb-2">
                  EXPERIMENT {selectedItem.number} · {selectedItem.category}
                </p>
                <h2 className="text-[24px] md:text-[30px] font-bold uppercase leading-[1.04] tracking-[-0.03em] text-white mb-4">
                  {selectedItem.title}
                </h2>
                <p className="text-[14px] leading-[1.6] text-white/70 mb-5">
                  {selectedItem.note}
                </p>

                <div className="border-t border-white/12 pt-3 text-[13px]">
                  <p className="text-white/45 mb-1">Material & Technique</p>
                  <p className="text-white font-medium">{selectedItem.medium}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/12 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappInquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#FF2222] text-[#0C0C0C] px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.03em] hover:bg-white transition-colors whitespace-nowrap"
                >
                  <span>Print This Concept</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2.5 border border-white/20 text-[12px] font-medium uppercase tracking-[0.03em] text-white hover:border-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Back to Canvas
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
