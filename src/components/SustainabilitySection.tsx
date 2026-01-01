import { Button } from "@/components/ui/button";
import { Leaf, Recycle, TreePine } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Carbon Neutral",
    description: "All our projects target net-zero carbon emissions",
  },
  {
    icon: Recycle,
    title: "Regenerative Materials",
    description: "Locally sourced and renewable building materials",
  },
  {
    icon: TreePine,
    title: "Biophilic Design",
    description: "Nature-integrated spaces for human wellbeing",
  },
];

const SustainabilitySection = () => {
  return (
    <section id="sustainability" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-black text-white relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-neutral-900" />

      {/* Grid pattern - hidden on mobile for performance */}
      <div className="hidden sm:block absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '48px 48px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium tracking-widest uppercase bg-white/10 border border-white/20 rounded-full text-white/80">
              <Leaf size={12} />
              Sustainability
            </span>

            <h2 className="mt-6 sm:mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight">
              Building for
              <span className="block font-semibold mt-1 sm:mt-2">Tomorrow</span>
            </h2>

            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-white/70 leading-relaxed font-light max-w-lg mx-auto lg:mx-0">
              Our sustainable design approach integrates ecological consciousness with
              architectural innovation for a better future.
            </p>

            {/* Feature List */}
            <div className="mt-8 sm:mt-12 space-y-4 sm:space-y-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="flex gap-4 sm:gap-5 items-start text-left"
                >
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                    <feature.icon size={18} className="text-white/80" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-medium text-white mb-0.5 sm:mb-1">{feature.title}</h4>
                    <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 sm:mt-12">
              <Button
                asChild
                className="bg-white text-black hover:bg-white/90 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-medium rounded-full btn-modern w-full sm:w-auto"
              >
                <a href="/projects">Explore Our Approach</a>
              </Button>
            </div>
          </div>

          {/* Visual Element - Simplified on mobile */}
          <div className="relative hidden lg:block">
            <div className="aspect-square max-w-md mx-auto">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-white/10 animate-pulse-soft" />

              {/* Middle ring */}
              <div className="absolute inset-8 rounded-full border border-white/10" />

              {/* Inner content */}
              <div className="absolute inset-16 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <Leaf size={48} className="mx-auto text-white/60 mb-4" />
                  <p className="text-sm font-medium text-white/80 tracking-wide">Sustainable</p>
                  <p className="text-xs text-white/50 mt-1">By Design</p>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute top-12 right-8 w-3 h-3 rounded-full bg-white/20 animate-float" />
              <div className="absolute bottom-16 left-4 w-2 h-2 rounded-full bg-white/30 animate-float" style={{ animationDelay: '-2s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;