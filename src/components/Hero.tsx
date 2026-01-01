import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white grain">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, black 1px, transparent 1px),
              linear-gradient(to bottom, black 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }}
        />
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-black/[0.02] to-transparent rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-black/[0.03] to-transparent rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '-4s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-5 py-2 bg-black/[0.03] border border-black/10 rounded-full animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            <span className="w-1.5 h-1.5 bg-black rounded-full animate-pulse-soft" />
            <span className="text-xs font-medium tracking-widest uppercase text-black/60">
              Est. 2010 • Chennai
            </span>
          </div>

          {/* Main Headline */}
          <h1
            className="text-5xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-light text-black leading-[0.95] tracking-tight animate-slide-up"
            style={{ animationDelay: '0.4s' }}
          >
            We build
            <span className="block mt-2">
              <span className="font-semibold">dreams</span> into
            </span>
            <span className="block mt-2">
              <span className="relative inline-block">
                reality
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-black animate-draw-line" style={{ animationDelay: '1s' }} />
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="max-w-2xl mx-auto text-lg md:text-xl text-black/60 font-light leading-relaxed animate-fade-in"
            style={{ animationDelay: '0.7s' }}
          >
            Premier construction company crafting exceptional spaces
            across Tamil Nadu since 2010. Your vision, our expertise.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center pt-6 animate-fade-in"
            style={{ animationDelay: '0.9s' }}
          >
            <Button
              asChild
              size="lg"
              className="bg-black text-white hover:bg-black/90 px-8 py-6 text-base font-medium rounded-full btn-modern shadow-lg"
            >
              <a href="/projects">View Our Work</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white border-2 border-black/10 text-black hover:border-black hover:bg-black hover:text-white px-8 py-6 text-base font-medium rounded-full transition-all duration-300"
            >
              <a href="tel:7550000805">Free Consultation</a>
            </Button>
          </div>

          {/* Stats Row */}
          <div
            className="flex flex-wrap justify-center gap-8 md:gap-16 pt-16 animate-fade-in"
            style={{ animationDelay: '1.1s' }}
          >
            {[
              { value: '50+', label: 'Commercial' },
              { value: '200+', label: 'Residential' },
              { value: '14+', label: 'Years' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-semibold text-black tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm text-black/50 font-medium uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in" style={{ animationDelay: '1.3s' }}>
        <div className="flex flex-col items-center gap-3 group cursor-pointer">
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-black/40">
            Scroll
          </span>
          <div className="w-8 h-12 rounded-full border border-black/20 flex items-start justify-center p-2 group-hover:border-black/40 transition-colors">
            <ArrowDown size={14} className="text-black/40 animate-bounce-subtle" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;