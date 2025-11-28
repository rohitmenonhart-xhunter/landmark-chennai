import { Button } from "@/components/ui/button";

const SustainabilitySection = () => {
  return (
    <section id="sustainability" className="py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Content */}
          <div className="animate-slide-up">
            <div className="inline-block px-4 py-2 bg-white/10 text-white text-xs font-medium tracking-widest uppercase rounded-full mb-8 border border-white/20">
              Sustainability
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-white mb-8 tracking-tight">
              Building for{" "}
              <span className="font-medium">Tomorrow</span>
            </h2>
            <p className="text-lg text-white/80 mb-10 leading-relaxed">
              Our sustainable design approach integrates ecological consciousness with 
              architectural innovation. We believe in creating spaces that not only serve 
              their immediate purpose but contribute to a more sustainable future for 
              generations to come.
            </p>
            <div className="space-y-5 mb-10">
              <div className="flex items-start space-x-4">
                <div className="w-1.5 h-1.5 bg-white rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-white/90">
                  <span className="font-medium text-white">Carbon Neutral Design:</span> 
                  {" "}All our projects target net-zero carbon emissions
                </p>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-1.5 h-1.5 bg-white rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-white/90">
                  <span className="font-medium text-white">Regenerative Materials:</span>
                  {" "}Locally sourced and renewable building materials
                </p>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-1.5 h-1.5 bg-white rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-white/90">
                  <span className="font-medium text-white">Biophilic Integration:</span>
                  {" "}Nature-integrated spaces for human wellbeing
                </p>
              </div>
            </div>
            <Button className="bg-white text-black hover:bg-white/90 px-8 py-6 text-base font-medium rounded-none border-2 border-white">
              Explore Sustainable Projects
            </Button>
          </div>

          {/* Visual Element */}
          <div className="relative animate-scale-in">
            <div className="aspect-[4/3] bg-white/5 border border-white/10 overflow-hidden backdrop-blur-sm">
              <div className="w-full h-full bg-gradient-to-br from-white/10 via-white/5 to-transparent flex items-center justify-center">
                <div className="text-center">
                  <div className="w-28 h-28 bg-white/10 rounded-full mb-6 mx-auto flex items-center justify-center border border-white/20 backdrop-blur-sm">
                    <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-sm text-white/80 font-medium tracking-wide">Sustainable Design Philosophy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;