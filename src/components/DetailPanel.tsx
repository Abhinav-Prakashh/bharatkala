import { useState, useEffect } from 'react';
import { X, MapPin, Palette, Users, Sparkles, ChevronRight } from 'lucide-react';
import type { ArtLocation } from '@/data/locations';

interface DetailPanelProps {
  location: ArtLocation | null;
  onClose: () => void;
}

export default function DetailPanel({ location, onClose }: DetailPanelProps) {
  const [activeImage, setActiveImage] = useState(0);

  // Reset gallery when location changes
  useEffect(() => {
    setActiveImage(0);
  }, [location?.id]);

  if (!location) {
    return (
      <aside className="hidden lg:block sticky top-6 w-[420px] shrink-0 h-[calc(100vh-3rem)] bg-parchment-50/60 rounded-2xl border border-sandstone-200/50 flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-sandstone-100 flex items-center justify-center mb-4">
            <MapPin className="w-7 h-7 text-sandstone-400" />
          </div>
          <h3 className="font-display text-xl font-semibold text-ink-700">
            Select a location
          </h3>
          <p className="text-ink-500 text-sm mt-2 leading-relaxed">
            Click any marker on the map to discover its artistic heritage,
            history, and masterpieces.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <>
      {/* Mobile overlay backdrop */}
      <div
        className="fixed inset-0 bg-ink-900/40 backdrop-blur-sm z-40 lg:hidden"
        onClick={onClose}
      />

      <aside className="fixed lg:sticky top-0 lg:top-6 right-0 z-50 lg:z-10 w-full sm:w-[440px] lg:w-[420px] h-screen lg:h-[calc(100vh-3rem)] bg-parchment-50 shadow-2xl lg:rounded-2xl overflow-hidden animate-slide-in-right flex flex-col">
        {/* Hero image with gradient overlay */}
        <div className="relative h-56 sm:h-64 shrink-0">
          <img
            src={location.gallery[activeImage] ?? location.image}
            alt={location.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ink-900/40 backdrop-blur-sm text-parchment-50 flex items-center justify-center hover:bg-ink-900/70 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Location badge */}
          <div className="absolute bottom-4 left-5 right-5">
            <div className="flex items-center gap-1.5 text-parchment-200/90 text-sm mb-1">
              <MapPin className="w-4 h-4" />
              {location.state} · {location.region} India
            </div>
            <h2 className="font-display text-3xl font-semibold text-parchment-50 leading-tight">
              {location.name}
            </h2>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Thumbnail strip */}
          {location.gallery.length > 1 && (
            <div className="flex gap-2">
              {location.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 h-16 rounded-lg overflow-hidden shrink-0 transition-all ${
                    activeImage === i
                      ? 'ring-2 ring-sandstone-500 ring-offset-2 ring-offset-parchment-50'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            <Tag icon={<Palette className="w-3.5 h-3.5" />} label={location.artStyle} />
            <Tag label={location.period} />
          </div>

          {/* Overview */}
          <Section title="Historical Overview">
            <p className="text-ink-700 leading-relaxed text-[15px]">{location.overview}</p>
          </Section>

          {/* Significance */}
          <Section title="Cultural Significance">
            <div className="flex gap-3">
              <Sparkles className="w-5 h-5 text-sandstone-500 shrink-0 mt-0.5" />
              <p className="text-ink-700 leading-relaxed text-[15px]">{location.significance}</p>
            </div>
          </Section>

          {/* Artists */}
          <Section title="Famous Artists & Patrons" icon={<Users className="w-4 h-4" />}>
            <ul className="space-y-2">
              {location.artists.map((artist) => (
                <li
                  key={artist}
                  className="flex items-center gap-2 text-ink-700 text-[15px]"
                >
                  <ChevronRight className="w-4 h-4 text-sandstone-500 shrink-0" />
                  {artist}
                </li>
              ))}
            </ul>
          </Section>

          {/* Notable artworks */}
          <Section title="Notable Artworks">
            <div className="grid grid-cols-1 gap-2">
              {location.notableArtworks.map((work) => (
                <div
                  key={work}
                  className="flex items-center gap-3 px-3 py-2.5 bg-sandstone-50 rounded-lg border border-sandstone-200/50 text-ink-700 text-sm"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-maroon-500 shrink-0" />
                  {work}
                </div>
              ))}
            </div>
          </Section>
        </div>
      </aside>
    </>
  );
}

function Tag({ label, icon }: { label: string; icon?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sandstone-100 text-sandstone-800 rounded-full text-xs font-medium border border-sandstone-200">
      {icon}
      {label}
    </span>
  );
}

function Section({
  title,
  children,
  icon,
}: {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink-800 mb-2.5">
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
}
