import { Search, X, Filter } from 'lucide-react';
import type { Region, HistoricalPeriod } from '@/data/locations';
import { regions, periods, artStyles } from '@/data/locations';

export interface FilterState {
  search: string;
  region: Region | 'All';
  period: HistoricalPeriod | 'All';
  artStyle: string | 'All';
}

interface SearchFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  resultCount: number;
}

export default function SearchFilters({ filters, onChange, resultCount }: SearchFiltersProps) {
  const update = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });
  const hasActiveFilters =
    filters.search !== '' ||
    filters.region !== 'All' ||
    filters.period !== 'All' ||
    filters.artStyle !== 'All';

  return (
    <div className="bg-parchment-50/80 backdrop-blur-sm rounded-2xl border border-sandstone-200/60 p-5 shadow-sm">
      {/* Search bar */}
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          placeholder="Search by location name..."
          className="w-full pl-12 pr-4 py-3 bg-white/70 border border-sandstone-200 rounded-full text-ink-800 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-sandstone-400 focus:border-transparent transition-all"
        />
        {filters.search && (
          <button
            onClick={() => update({ search: '' })}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Filter row */}
      <div className="flex items-start gap-2 mb-3">
        <div className="flex items-center gap-1.5 text-ink-500 text-sm font-medium pt-2.5 shrink-0">
          <Filter className="w-4 h-4" />
          <span className="hidden sm:inline">Filters</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
          <SelectField
            label="Region"
            value={filters.region}
            options={['All', ...regions]}
            onChange={(v) => update({ region: v as Region | 'All' })}
          />
          <SelectField
            label="Period"
            value={filters.period}
            options={['All', ...periods]}
            onChange={(v) => update({ period: v as HistoricalPeriod | 'All' })}
          />
          <SelectField
            label="Art Style"
            value={filters.artStyle}
            options={['All', ...artStyles]}
            onChange={(v) => update({ artStyle: v })}
          />
        </div>
      </div>

      {/* Result count + clear */}
      <div className="flex items-center justify-between pt-2 border-t border-sandstone-200/50">
        <span className="text-sm text-ink-500">
          Showing <span className="font-semibold text-ink-800">{resultCount}</span>{' '}
          {resultCount === 1 ? 'location' : 'locations'}
        </span>
        {hasActiveFilters && (
          <button
            onClick={() => onChange({ search: '', region: 'All', period: 'All', artStyle: 'All' })}
            className="text-sm text-maroon-600 hover:text-maroon-700 font-medium transition-colors flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function SelectField({ label, value, options, onChange }: SelectFieldProps) {
  return (
    <label className="relative block">
      <span className="absolute left-3 top-1.5 text-[10px] uppercase tracking-wider text-ink-400 font-semibold pointer-events-none">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none bg-white/70 border border-sandstone-200 rounded-lg pt-6 pb-2 pl-3 pr-8 text-ink-800 text-sm focus:outline-none focus:ring-2 focus:ring-sandstone-400 focus:border-transparent transition-all cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <svg
        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 pointer-events-none"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </label>
  );
}
