import { Button } from "@/components/ui/button";
import { Leaf, Recycle, TreePine } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Carbon Neutral",
    description: "All our projects target net-zero carbon emissions through sustainable practices",
  },
  {
    icon: Recycle,
    title: "Regenerative Materials",
    description: "Locally sourced and renewable building materials for minimal environmental impact",
  },
  {
    icon: TreePine,
    title: "Biophilic Design",
    description: "Nature-integrated spaces designed for human wellbeing and connection",
  },
];

const SustainabilitySection = () => {
  return (
    <section id="sustainability" className="section-padding bg-black text-white relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-neutral-900" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '48px 48px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium tracking-widest uppercase bg-white/10 border border-white/20 rounded-full text-white/80 animate-fade-in">
              <Leaf size={12} />
              Sustainability
            </span>

            <h2 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight animate-slide-up">
              Building for
              <span className="block font-semibold mt-2">Tomorrow</span>
            </h2>

            <p className="mt-8 text-lg text-white/70 leading-relaxed font-light animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Our sustainable design approach integrates ecological consciousness with
              architectural innovation. We create spaces that serve their immediate purpose
              while contributing to a sustainable future.
            </p>

            {/* Feature List */}
            <div className="mt-12 space-y-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="flex gap-5 group animate-fade-in"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                    <feature.icon size={20} className="text-white/80" />
                  </div>
                  <div>
                    <h4 className="text-base font-medium text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-white/60 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              asChild
              className="mt-12 bg-white text-black hover:bg-white/90 px-8 py-6 text-base font-medium rounded-full btn-modern animate-fade-in"
              style={{ animationDelay: '0.6s' }}
            >
              <a href="/projects">Explore Our Approach</a>
            </Button>
          </div>

          {/* Visual Element */}
          <div className="relative animate-scale-in" style={{ animationDelay: '0.4s' }}>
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
              <div className="absolute top-1/2 -right-2 w-4 h-4 rounded-full bg-white/10 animate-float" style={{ animationDelay: '-1s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;