import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Elevation images from public/elevations folder
const elevationImages = [
  "/elevations/elevations (1).jpg",
  "/elevations/elevations (2).jpg",
  "/elevations/elevations (3).jpg",
  "/elevations/elevations (4).jpg",
  "/elevations/elevations (5).jpg",
  "/elevations/elevations (6).jpg",
  "/elevations/elevations (7).jpg",
  "/elevations/elevations (8).jpg",
  "/elevations/elevations (9).jpg",
  "/elevations/elevations (10).jpg",
  "/elevations/elevations (11).jpg",
  "/elevations/elevations (12).jpg",
  "/elevations/elevations (13).jpg",
];

// Interior images from public/interior folder
const interiorImages = [
  "/interior/interior (1).jpg",
  "/interior/interior (2).jpg",
  "/interior/interior (3).jpg",
  "/interior/interior (4).jpg",
  "/interior/interior (5).jpg",
  "/interior/interior (6).jpg",
  "/interior/interior (7).jpg",
];

const Projects = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-32 pb-20">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
          <div className="text-center animate-slide-up">
            <div className="inline-block px-4 py-2 mb-6 text-xs font-medium tracking-widest uppercase text-black/60 border border-black/20 rounded-full">
              Portfolio
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-black mb-6 tracking-tight">
              All <span className="font-medium">Projects</span>
            </h1>
            <p className="text-lg text-black/70 max-w-2xl mx-auto leading-relaxed">
              A comprehensive collection of our architectural works and interior designs
            </p>
          </div>
        </div>

        {/* Elevations Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-32">
          <h2 className="text-3xl md:text-4xl font-light text-black mb-12 tracking-tight text-center">
            Previous Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {elevationImages.map((image, index) => (
              <div
                key={`elevation-${index}`}
                className="group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative overflow-hidden bg-black/5 border border-black/10 hover:border-black transition-all duration-300">
                  <img
                    src={image}
                    alt={`Elevation ${index + 1}`}
                    className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                    style={{ display: 'block' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interiors Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-black mb-4 tracking-tight">
              Our Personal Favorites
            </h2>
            <p className="text-sm uppercase tracking-widest text-black/60">Interiors</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interiorImages.map((image, index) => (
              <div
                key={`interior-${index}`}
                className="group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${(index + elevationImages.length) * 0.05}s` }}
              >
                <div className="relative overflow-hidden bg-black/5 border border-black/10 hover:border-black transition-all duration-300">
                  <img
                    src={image}
                    alt={`Interior ${index + 1}`}
                    className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                    style={{ display: 'block' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;