import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { FeaturedProject, OtherWorkItem } from '../data/projects';
import { BUSINESS_CONTACT } from '../data/services';

export type ModalSelection =
  | { type: 'featured'; data: FeaturedProject }
  | { type: 'other'; data: OtherWorkItem }
  | null;

interface ProjectModalProps {
  selection: ModalSelection;
  onClose: () => void;
}

export default function ProjectModal({ selection, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!selection) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selection, onClose]);

  if (!selection) return null;

  const isFeatured = selection.type === 'featured';
  const title = isFeatured ? selection.data.title : selection.data.name;
  const image = isFeatured ? selection.data.image : selection.data.previewImage;
  const year = isFeatured ? selection.data.year : `(${selection.data.year})`;

  const whatsappUrl = `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello Sanjay Flex Printing, I am interested in a quote similar to "${title}".`
  )}`;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[960px] max-h-[90vh] overflow-y-auto bg-[#0C0C0C] border border-white/15 grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-white text-[#0C0C0C] flex items-center justify-center hover:bg-[#FF2222] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Column */}
        <div className="relative h-[300px] md:h-auto min-h-[340px] bg-[#141414]">
          <img
            src={image}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Specification Column */}
        <div className="p-6 md:p-9 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 text-[13px] font-medium text-white/55 tabular-nums mb-2">
              {isFeatured && <span>PROJECT {selection.data.number}</span>}
              <span>{year}</span>
            </div>

            <h3 className="text-[28px] md:text-[34px] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-white mb-4">
              {title}
            </h3>

            <p className="text-[14px] md:text-[15px] leading-[1.6] text-white/70 mb-6">
              {isFeatured ? selection.data.summary : selection.data.description}
            </p>

            {isFeatured ? (
              <div className="border-t border-white/12 divide-y divide-white/12 text-[13px]">
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-white/45">Category</span>
                  <span className="text-white text-right">
                    {selection.data.categories.join(' · ')}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-white/45">Location</span>
                  <span className="text-white text-right">{selection.data.location}</span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-white/45">Material</span>
                  <span className="text-white text-right">{selection.data.substrate}</span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-white/45">Dimensions</span>
                  <span className="text-white text-right tabular-nums">
                    {selection.data.dimensions}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-white/45">Finish</span>
                  <span className="text-white text-right">{selection.data.finish}</span>
                </div>
              </div>
            ) : (
              <div className="border-t border-white/12 divide-y divide-white/12 text-[13px]">
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-white/45">Services</span>
                  <span className="text-white text-right">{selection.data.services}</span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-white/45">Specifications</span>
                  <span className="text-white text-right">{selection.data.specs}</span>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-white/12 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FF2222] text-[#0C0C0C] px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.02em] hover:bg-white transition-colors whitespace-nowrap"
            >
              <span>Request Print Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={BUSINESS_CONTACT.phoneHref}
              className="inline-flex items-center px-4 py-2.5 border border-white/20 text-[13px] font-medium text-white hover:border-white transition-colors whitespace-nowrap tabular-nums"
            >
              Call {BUSINESS_CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
