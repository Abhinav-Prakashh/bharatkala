import { useState, useMemo, useRef, useCallback } from 'react';
import { Map as MapIcon, ChevronDown } from 'lucide-react';
import Hero from '@/components/Hero';
import IndiaMap from '@/components/IndiaMap';
import SearchFilters, { type FilterState } from '@/components/SearchFilters';
import DetailPanel from '@/components/DetailPanel';
import { artLocations, type ArtLocation } from '@/data/locations';

export default function App() {
  const [selected, setSelected] = useState<ArtLocation | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    region: 'All',
    period: 'All',
    artStyle: 'All',
  });

  const mapSectionRef = useRef<HTMLElement>(null);

  const handleSelect = useCallback((location: ArtLocation) => {
    setSelected(location);
  }, []);

  const handleExplore = useCallback(() => {
    mapSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const filteredLocations = useMemo(() => {
    return artLocations.filter((loc) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (!loc.name.toLowerCase().includes(q) && !loc.state.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (filters.region !== 'All' && loc.region !== filters.region) return false;
      if (filters.period !== 'All' && loc.period !== filters.period) return false;
      if (filters.artStyle !== 'All' && loc.artStyle !== filters.artStyle) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-parchment-50 text-ink-800 font-sans">
      <Hero onExplore={handleExplore} />

      {/* Map section */}
      <section
        id="map"
        ref={mapSectionRef}
        className="py-16 md:py-24 bg-gradient-to-b from-parchment-50 to-sandstone-50 relative scroll-mt-0"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px w-10 bg-sandstone-400" />
              <span className="text-sandstone-600 text-sm font-semibold uppercase tracking-widest">
                Discover
              </span>
              <div className="h-px w-10 bg-sandstone-400" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink-800">
              Explore the Heritage Map
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-ink-500 text-lg leading-relaxed">
              Click any marker to reveal the artistic story of that place — its
              history, style, and masterpieces.
            </p>
          </div>

          {/* Search + Filters */}
          <div className="mb-6 max-w-5xl mx-auto">
            <SearchFilters
              filters={filters}
              onChange={setFilters}
              resultCount={filteredLocations.length}
            />
          </div>

          {/* Map + Detail layout */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Map container */}
            <div className="flex-1 w-full relative">
              <div className="relative h-[600px] lg:h-[calc(100vh-3rem)] rounded-2xl overflow-hidden shadow-xl border border-sandstone-200/50">
                <IndiaMap
                  locations={filteredLocations}
                  onSelect={handleSelect}
                  selectedId={selected?.id ?? null}
                />
              </div>

              {/* Empty state overlay */}
              {filteredLocations.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center bg-parchment-50/80 backdrop-blur-sm rounded-2xl">
                  <div className="text-center px-6">
                    <MapIcon className="w-12 h-12 text-sandstone-400 mx-auto mb-3" />
                    <p className="font-display text-xl text-ink-700 font-semibold">
                      No locations match your filters
                    </p>
                    <p className="text-ink-500 mt-1">Try adjusting your search criteria.</p>
                  </div>
                </div>
              )}

              {/* Hint chip */}
              {filteredLocations.length > 0 && !selected && (
                <div className="absolute bottom-4 left-4 bg-ink-900/70 backdrop-blur-sm text-parchment-100 text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 animate-fade-in pointer-events-none">
                  <ChevronDown className="w-3.5 h-3.5" />
                  Click a marker to explore
                </div>
              )}
            </div>

            {/* Detail panel */}
            <DetailPanel location={selected} onClose={() => setSelected(null)} />
          </div>
        </div>
      </section>

    </div>
  );
}
