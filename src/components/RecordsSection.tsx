import { Button } from "@/components/ui/button";

const RecordsSection = () => {
  return (
    <section id="records" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20 animate-slide-up">
          <div className="inline-block px-4 py-2 mb-6 text-xs font-medium tracking-widest uppercase text-black/60 border border-black/20 rounded-full">
            Services
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-black mb-6 tracking-tight">
            Exclusive <span className="font-medium">Services</span>
          </h2>
        </div>

        {/* Records Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 3D Rendering */}
          <div className="group animate-scale-in">
            <div className="bg-white border-2 border-black/10 hover:border-black overflow-hidden transition-all duration-500 hover:shadow-2xl">
              {/* Visual */}
              <div className="aspect-[16/10] bg-black flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-white/10 rounded-full mb-6 mx-auto flex items-center justify-center border border-white/20 backdrop-blur-sm">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <p className="text-sm text-white/80 font-medium tracking-wide">3D Rendering</p>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-10">
                <h3 className="text-3xl font-light text-black mb-4 tracking-tight">3D Rendering</h3>
                <p className="text-black/70 mb-8 leading-relaxed text-base">
                  Our architectural podcast exploring the intersection of design, 
                  sustainability, and innovation. Join us for conversations with leading 
                  architects, urban planners, and design thinkers.
                </p>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-black/60">Latest Episode:</span>
                  <span className="text-sm font-medium text-black">"Future Cities: Designing for Climate Resilience"</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Walkthrough */}
          <div className="group animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white border-2 border-black/10 hover:border-black overflow-hidden transition-all duration-500 hover:shadow-2xl">
              {/* Visual */}
              <div className="aspect-[16/10] bg-black flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-white/10 rounded-full mb-6 mx-auto flex items-center justify-center border border-white/20 backdrop-blur-sm">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                  <p className="text-sm text-white/80 font-medium tracking-wide">3D Walkthrough</p>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-10">
                <h3 className="text-3xl font-light text-black mb-4 tracking-tight">3D Walkthrough</h3>
                <p className="text-black/70 mb-8 leading-relaxed text-base">
                  A collection of essays and reflections on contemporary architecture, 
                  exploring the philosophical and practical aspects of spatial design 
                  in the 21st century.
                </p>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-black/60">Published:</span>
                  <span className="text-sm font-medium text-black">2024 • Editora Arquitetura</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecordsSection;