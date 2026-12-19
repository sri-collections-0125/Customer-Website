import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { AvailabilityStatus, FilterState } from '../types/product';
import type { ColorOption } from '../utils/filters';
import { DEFAULT_FILTERS } from '../utils/filters';
import { FilterPanel } from './FilterPanel';

interface MobileFilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  appliedFilters: FilterState;
  onApply: (next: FilterState) => void;
  colors: ColorOption[];
  fabrics: string[];
  statuses: AvailabilityStatus[];
  priceBounds: { min: number; max: number };
}

export function MobileFilterSheet({
  isOpen,
  onClose,
  appliedFilters,
  onApply,
  colors,
  fabrics,
  statuses,
  priceBounds,
}: MobileFilterSheetProps) {
  const [draft, setDraft] = useState<FilterState>(appliedFilters);

  useEffect(() => {
    if (isOpen) {
      setDraft(appliedFilters);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, appliedFilters]);

  if (!isOpen) return null;

  const handleReset = () => {
    setDraft(DEFAULT_FILTERS);
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end bg-[#2C332B]/50 backdrop-blur-sm animate-fade-in lg:hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Filter products"
    >
      <div
        className="flex max-h-[85vh] w-full flex-col overflow-hidden rounded-t-3xl bg-[#FAEDCD] shadow-2xl border-t border-[#71816D]/25 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#71816D]/20 px-5 py-4">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#2C332B]">
              Filters
            </h3>
            <p className="text-xs text-[#566054]">
              Refine by price, color, fabric & availability
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="rounded-full bg-[#D8E2DC] p-2 text-[#2C332B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto subtle-scroll px-5 py-5">
          <FilterPanel
            filters={draft}
            onChange={setDraft}
            colors={colors}
            fabrics={fabrics}
            statuses={statuses}
            priceBounds={priceBounds}
          />
        </div>

        {/* Sticky Footer */}
        <div className="grid grid-cols-2 gap-3 border-t border-[#71816D]/20 bg-[#FAEDCD] px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-[#71816D]/40 bg-[#D8E2DC]/70 py-3 text-sm font-semibold text-[#2C332B] transition-colors active:bg-[#D8E2DC]"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="rounded-full bg-[#71816D] py-3 text-sm font-semibold text-[#FAEDCD] shadow-sm transition-colors active:bg-[#546350]"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}

