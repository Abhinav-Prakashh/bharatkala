import { Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-parchment-200/70 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sandstone-400 to-maroon-600 flex items-center justify-center">
              <Compass className="w-5 h-5 text-parchment-50" />
            </div>
            <div>
              <div className="font-display text-xl font-semibold text-parchment-50">
                Art Map of India
              </div>
              <div className="text-xs text-parchment-200/50">
                Exploring India's artistic heritage
              </div>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <a href="#map" className="hover:text-sandstone-300 transition-colors">Map</a>
            <a href="#about" className="hover:text-sandstone-300 transition-colors">About</a>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-ink-700/50 text-center text-xs text-parchment-200/40">
          <p>
            An educational project celebrating the artistic traditions of India.
            Images via Pexels photographers. Map data &copy; OpenStreetMap contributors.
          </p>
        </div>
      </div>
    </footer>
  );
}
