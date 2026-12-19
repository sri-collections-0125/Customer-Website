import { Check } from 'lucide-react';
import type {
  AvailabilityStatus,
  DiscountRangeOption,
  FilterState,
} from '../types/product';
import type { ColorOption } from '../utils/filters';
import { formatINR } from '../utils/format';

interface FilterPanelProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  colors: ColorOption[];
  fabrics: string[];
  statuses: AvailabilityStatus[];
  priceBounds: { min: number; max: number };
}

const DISCOUNT_OPTIONS: { label: string; value: DiscountRangeOption }[] = [
  { label: 'All Items', value: 'all' },
  { label: '10% & Above', value: '10' },
  { label: '15% & Above', value: '15' },
  { label: '20% & Above', value: '20' },
];

export function FilterPanel({
  filters,
  onChange,
  colors,
  fabrics,
  statuses,
  priceBounds,
}: FilterPanelProps) {
  const toggleColor = (color: string) => {
    const exists = filters.colors.includes(color);
    onChange({
      ...filters,
      colors: exists
        ? filters.colors.filter((c) => c !== color)
        : [...filters.colors, color],
    });
  };

  const toggleFabric = (fabric: string) => {
    const exists = filters.fabrics.includes(fabric);
    onChange({
      ...filters,
      fabrics: exists
        ? filters.fabrics.filter((f) => f !== fabric)
        : [...filters.fabrics, fabric],
    });
  };

  const toggleStatus = (status: AvailabilityStatus) => {
    const exists = filters.availability.includes(status);
    onChange({
      ...filters,
      availability: exists
        ? filters.availability.filter((s) => s !== status)
        : [...filters.availability, status],
    });
  };

  return (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h4 className="mb-3 font-serif text-lg font-semibold text-[#2C332B]">
          Price Range
        </h4>
        <div className="grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-[#566054]">
              Min (₹)
            </span>
            <input
              type="number"
              min={0}
              step={100}
              placeholder={String(priceBounds.min)}
              value={filters.minPrice ?? ''}
              onChange={(e) => {
                const raw = e.target.value;
                onChange({
                  ...filters,
                  minPrice: raw === '' ? null : Math.max(0, Number(raw)),
                });
              }}
              className="w-full rounded-xl border border-[#71816D]/30 bg-[#FAEDCD] px-3 py-2 text-sm text-[#2C332B] placeholder:text-[#566054]/60 focus:border-[#71816D] focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-[#566054]">
              Max (₹)
            </span>
            <input
              type="number"
              min={0}
              step={100}
              placeholder={String(priceBounds.max)}
              value={filters.maxPrice ?? ''}
              onChange={(e) => {
                const raw = e.target.value;
                onChange({
                  ...filters,
                  maxPrice: raw === '' ? null : Math.max(0, Number(raw)),
                });
              }}
              className="w-full rounded-xl border border-[#71816D]/30 bg-[#FAEDCD] px-3 py-2 text-sm text-[#2C332B] placeholder:text-[#566054]/60 focus:border-[#71816D] focus:outline-none"
            />
          </label>
        </div>
        <div className="mt-3">
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={250}
            value={filters.maxPrice ?? priceBounds.max}
            onChange={(e) => {
              const val = Number(e.target.value);
              onChange({
                ...filters,
                maxPrice: val >= priceBounds.max ? null : val,
              });
            }}
            className="sage-slider w-full cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[11px] text-[#566054]">
            <span>{formatINR(priceBounds.min)}</span>
            <span>Up to {formatINR(filters.maxPrice ?? priceBounds.max)}</span>
          </div>
        </div>
      </div>

      {/* Color Swatches */}
      {colors.length > 0 && (
        <div className="border-t border-[#71816D]/15 pt-5">
          <h4 className="mb-3 font-serif text-lg font-semibold text-[#2C332B]">
            Color
          </h4>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => {
              const selected = filters.colors.includes(color.name);
              const isLight =
                color.hex.toLowerCase() === '#e8dec8' ||
                color.hex.toLowerCase() === '#faedcd';
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => toggleColor(color.name)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    selected
                      ? 'border-[#546350] bg-[#71816D] text-[#FAEDCD] shadow-sm'
                      : 'border-[#71816D]/25 bg-[#FAEDCD]/80 text-[#2C332B] hover:border-[#71816D]'
                  }`}
                >
                  <span
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#2C332B]/20"
                    style={{ backgroundColor: color.hex }}
                  >
                    {selected && (
                      <Check
                        className={`h-2.5 w-2.5 ${
                          isLight ? 'text-[#2C332B]' : 'text-white'
                        }`}
                        strokeWidth={3}
                      />
                    )}
                  </span>
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Fabric / Material */}
      {fabrics.length > 0 && (
        <div className="border-t border-[#71816D]/15 pt-5">
          <h4 className="mb-3 font-serif text-lg font-semibold text-[#2C332B]">
            Fabric / Material
          </h4>
          <div className="space-y-2">
            {fabrics.map((fabric) => {
              const selected = filters.fabrics.includes(fabric);
              return (
                <label
                  key={fabric}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-[#2C332B]"
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleFabric(fabric)}
                    className="h-4 w-4 rounded border-[#71816D]/40 accent-[#71816D]"
                  />
                  <span>{fabric}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Availability */}
      {statuses.length > 0 && (
        <div className="border-t border-[#71816D]/15 pt-5">
          <h4 className="mb-3 font-serif text-lg font-semibold text-[#2C332B]">
            Availability
          </h4>
          <div className="space-y-2">
            {statuses.map((status) => {
              const selected = filters.availability.includes(status);
              return (
                <label
                  key={status}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-[#2C332B]"
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleStatus(status)}
                    className="h-4 w-4 rounded border-[#71816D]/40 accent-[#71816D]"
                  />
                  <span>{status}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Discount Range */}
      <div className="border-t border-[#71816D]/15 pt-5">
        <h4 className="mb-3 font-serif text-lg font-semibold text-[#2C332B]">
          Discount
        </h4>
        <div className="space-y-2">
          {DISCOUNT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-[#2C332B]"
            >
              <input
                type="radio"
                name="discount-range"
                checked={filters.discountMin === opt.value}
                onChange={() => onChange({ ...filters, discountMin: opt.value })}
                className="h-4 w-4 accent-[#71816D]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

