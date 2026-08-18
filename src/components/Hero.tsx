import { MapPin, Compass } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink-900">
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-sandstone-900 to-maroon-900" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(196,130,58,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(169,51,47,0.3) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(43,163,150,0.15) 0%, transparent 60%)',
        }}
      />

      {/* Decorative pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M30 0l30 30-30 30L0 30z" fill="none" stroke="%23f5e9d6" stroke-width="1"/%3E%3Ccircle cx="30" cy="30" r="8" fill="none" stroke="%23f5e9d6" stroke-width="1"/%3E%3C/svg%3E")',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in">
          <div className="h-px w-12 bg-sandstone-400" />
          <Compass className="w-6 h-6 text-sandstone-400" />
          <div className="h-px w-12 bg-sandstone-400" />
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-parchment-50 leading-[1.05] tracking-tight animate-fade-in-up">
          Interactive Art Map
          <span className="block text-sandstone-300 italic font-normal mt-2">
            of India
          </span>
        </h1>

        <p className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-parchment-200/80 font-light leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.15s', animationFillMode: 'both' }}>
          Journey through five millennia of artistic heritage. Explore the caves,
          temples, courts, and studios that shaped the visual soul of a
          civilization.
        </p>

        <div className="mt-10 flex items-center justify-center animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
          <button
            onClick={onExplore}
            className="group relative px-8 py-4 bg-sandstone-500 text-ink-50 font-medium rounded-full overflow-hidden transition-all duration-300 hover:bg-sandstone-400 hover:shadow-2xl hover:shadow-sandstone-500/30 hover:-translate-y-0.5"
          >
            <span className="relative z-10 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Explore the Map
            </span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in" style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-sandstone-400 to-transparent" />
      </div>
    </section>
  );
}
