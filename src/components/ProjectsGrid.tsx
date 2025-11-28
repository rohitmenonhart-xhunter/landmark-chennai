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

const ProjectsGrid = () => {
  // Duplicate images for seamless infinite scroll
  const duplicatedElevations = [...elevationImages, ...elevationImages];
  const duplicatedInteriors = [...interiorImages, ...interiorImages];

  return (
    <section id="projects" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20 animate-slide-up">
          <div className="inline-block px-4 py-2 mb-6 text-xs font-medium tracking-widest uppercase text-black/60 border border-black/20 rounded-full">
            Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-black mb-6 tracking-tight">
            Featured <span className="font-medium">Projects</span>
          </h2>
          <p className="text-lg text-black/70 max-w-2xl mx-auto leading-relaxed">
            A selection of our most recent architectural works spanning residential, 
            cultural, and sustainable design initiatives.
          </p>
        </div>

        {/* Section 1: Previous Project Images */}
        <div className="mb-24">
          <h3 className="text-2xl md:text-3xl font-light text-black mb-12 tracking-tight text-center">
            Previous Projects
          </h3>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-left">
              {duplicatedElevations.map((image, index) => (
                <div
                  key={`elevation-${index}`}
                  className="flex-shrink-0 w-[400px] md:w-[500px] lg:w-[600px] mr-6"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black/5 border border-black/10 group cursor-pointer hover:border-black transition-all duration-300">
                    <img
                      src={image}
                      alt={`Elevation ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: Our Personal Favorites - Interiors */}
        <div>
          <h3 className="text-2xl md:text-3xl font-light text-black mb-12 tracking-tight text-center">
            Our Personal Favorites
          </h3>
          <p className="text-center text-black/60 mb-8 text-sm uppercase tracking-widest">Interiors</p>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-right">
              {duplicatedInteriors.map((image, index) => (
                <div
                  key={`interior-${index}`}
                  className="flex-shrink-0 w-[400px] md:w-[500px] lg:w-[600px] mr-6"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black/5 border border-black/10 group cursor-pointer hover:border-black transition-all duration-300">
                    <img
                      src={image}
                      alt={`Interior ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;