import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Modern Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, black 1px, transparent 0)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      {/* Animated Gradient Orbs */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-black/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-black/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
        <div className="animate-slide-up">
          <div className="inline-block px-4 py-2 mb-8 text-xs font-medium tracking-widest uppercase text-black/60 border border-black/20 rounded-full">
            Landmark Chennai
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight text-black leading-[1.1] mb-8 tracking-tight">
            We are <span className="font-medium bg-black text-white px-2 py-1">constructors</span>{" "}
            building <span className="font-normal relative">
              dreams
              <span className="absolute bottom-2 left-0 right-0 h-px bg-black/20"></span>
            </span>{" "}
            across <span className="font-medium">Tamil Nadu</span> with{" "}
            <span className="font-normal italic text-black/80">expertise and excellence</span>.
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-16 animate-fade-in">
            <Button 
              size="lg"
              variant="outline"
              className="bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300 px-10 py-6 text-base font-medium rounded-none"
            >
              View Projects
            </Button>
            <Button 
              size="lg"
              className="bg-black text-white hover:bg-black/90 px-10 py-6 text-base font-medium rounded-none shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Modern Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-fade-in">
        <div className="flex flex-col items-center gap-2">
          <div className="w-px h-20 bg-gradient-to-b from-black/40 to-transparent"></div>
          <div className="w-1 h-1 bg-black rounded-full animate-bounce"></div>
          <p className="text-xs text-black/60 uppercase tracking-[0.2em] mt-2">Scroll</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;