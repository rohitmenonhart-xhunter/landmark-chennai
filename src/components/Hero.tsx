import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-white grain">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, black 1px, transparent 1px),
              linear-gradient(to bottom, black 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Animated Gradient Orbs - Hidden on mobile for performance */}
      <div className="hidden sm:block absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-black/[0.02] to-transparent rounded-full blur-3xl animate-float-slow" />
      <div className="hidden sm:block absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-black/[0.03] to-transparent rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '-4s' }} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 sm:space-y-8">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 sm:px-5 sm:py-2 bg-black/[0.03] border border-black/10 rounded-full animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            <span className="w-1.5 h-1.5 bg-black rounded-full animate-pulse-soft" />
            <span className="text-[10px] sm:text-xs font-medium tracking-widest uppercase text-black/60">
              Est. 2010 • Chennai
            </span>
          </div>

          {/* Main Headline */}
          <h1
            className="text-[2.5rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-black tracking-tight animate-slide-up"
            style={{ animationDelay: '0.4s' }}
          >
            We build
            <span className="block mt-1 sm:mt-2">
              <span className="font-semibold">dreams</span> into
            </span>
            <span className="block mt-1 sm:mt-2">
              <span className="relative inline-block">
                reality
                <span className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-0.5 sm:h-1 bg-black animate-draw-line" style={{ animationDelay: '1s' }} />
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="max-w-xl mx-auto text-base sm:text-lg md:text-xl text-black/60 font-light leading-relaxed px-2 animate-fade-in"
            style={{ animationDelay: '0.7s' }}
          >
            Premier construction company crafting exceptional spaces
            across Tamil Nadu since 2010.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4 sm:pt-6 animate-fade-in"
            style={{ animationDelay: '0.9s' }}
          >
            <Button
              asChild
              size="lg"
              className="bg-black text-white hover:bg-black/90 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-medium rounded-full btn-modern shadow-lg w-full sm:w-auto"
            >
              <a href="/projects">View Our Work</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white border-2 border-black/10 text-black hover:border-black hover:bg-black hover:text-white px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-medium rounded-full transition-all duration-300 w-full sm:w-auto"
            >
              <a href="tel:7550000805">Free Consultation</a>
            </Button>
          </div>

          {/* Stats Row */}
          <div
            className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-16 pt-10 sm:pt-16 animate-fade-in"
            style={{ animationDelay: '1.1s' }}
          >
            {[
              { value: '50+', label: 'Commercial' },
              { value: '200+', label: 'Residential' },
              { value: '14+', label: 'Years' },
            ].map((stat, index) => (
              <div key={index} className="text-center min-w-[70px]">
                <div className="text-2xl sm:text-3xl md:text-4xl font-semibold text-black tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-black/50 font-medium uppercase tracking-wider mt-0.5 sm:mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Hidden on very small screens */}
      <div className="hidden sm:block absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 animate-fade-in" style={{ animationDelay: '1.3s' }}>
        <div className="flex flex-col items-center gap-2 sm:gap-3 group cursor-pointer">
          <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.25em] uppercase text-black/40">
            Scroll
          </span>
          <div className="w-7 h-10 sm:w-8 sm:h-12 rounded-full border border-black/20 flex items-start justify-center p-2 group-hover:border-black/40 transition-colors">
            <ArrowDown size={12} className="text-black/40 animate-bounce-subtle" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;