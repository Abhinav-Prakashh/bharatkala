import { ScrollText, Layers, Globe2, Palette } from 'lucide-react';

const features = [
  {
    icon: ScrollText,
    title: 'Five Millennia of Heritage',
    body: 'From the Indus Valley seals to contemporary installations, trace the unbroken thread of Indian artistic expression.',
  },
  {
    icon: Layers,
    title: 'Diverse Traditions',
    body: 'Explore mural, miniature, sculpture, textile, and performance traditions from every region of the subcontinent.',
  },
  {
    icon: Globe2,
    title: 'Cultural Crossroads',
    body: 'Discover how trade, religion, and empire shaped a uniquely syncretic visual culture across millennia.',
  },
  {
    icon: Palette,
    title: 'Living Craft',
    body: 'Many of these traditions are still practiced today by artisan families preserving techniques passed down generations.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-parchment-100 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Ccircle cx="30" cy="30" r="20" fill="none" stroke="%23854427" stroke-width="1"/%3E%3Ccircle cx="30" cy="30" r="10" fill="none" stroke="%23854427" stroke-width="1"/%3E%3C/svg%3E")',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-px w-10 bg-sandstone-400" />
              <span className="text-sandstone-600 text-sm font-semibold uppercase tracking-widest">
                About
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink-800 leading-tight">
              A Living Tradition of
              <span className="block italic text-sandstone-600 font-normal">Artistic Heritage</span>
            </h2>
            <p className="mt-6 text-ink-600 text-lg leading-relaxed">
              Indian art is not a museum of dead objects — it is a living,
              breathing tradition. The same brushstrokes that adorned the Ajanta
              caves two thousand years ago are still being painted in the
              studios of Shantiniketan today.
            </p>
            <p className="mt-4 text-ink-600 leading-relaxed">
              This interactive map invites you to explore ten of the most
              significant centers of Indian art — places where dynasties,
              religions, and cultures converged to create works of astonishing
              beauty and spiritual depth.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-sandstone-200/50 hover:border-sandstone-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sandstone-400 to-sandstone-600 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-parchment-50" />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink-800 mb-1.5">
                  {f.title}
                </h3>
                <p className="text-ink-500 text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
