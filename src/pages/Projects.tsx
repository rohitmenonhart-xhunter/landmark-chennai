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
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
          <div className="text-center animate-slide-up">
            <span className="pill">Portfolio</span>
            <h1 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight">
              All <span className="font-semibold">Projects</span>
            </h1>
            <p className="mt-6 text-lg text-black/60 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
              A comprehensive collection of our architectural works and interior designs
            </p>
          </div>
        </section>

        {/* Elevations Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl md:text-3xl font-light text-black tracking-tight">
              Exterior <span className="font-medium">Elevations</span>
            </h2>
            <span className="text-sm text-black/40">{elevationImages.length} projects</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {elevationImages.map((image, index) => (
              <div
                key={`elevation-${index}`}
                className="group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative overflow-hidden rounded-2xl bg-neutral-100">
                  <div className="aspect-[4/3]">
                    <img
                      src={image}
                      alt={`Elevation ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-white text-sm font-medium">
                      Project {index + 1}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
          <div className="flex items-center gap-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
          </div>
        </div>

        {/* Interiors Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-light text-black tracking-tight">
                Our Personal <span className="font-medium">Favorites</span>
              </h2>
              <p className="text-sm text-black/50 mt-1">Interior Designs</p>
            </div>
            <span className="text-sm text-black/40">{interiorImages.length} projects</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {interiorImages.map((image, index) => (
              <div
                key={`interior-${index}`}
                className="group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${(index + elevationImages.length) * 0.05}s` }}
              >
                <div className="relative overflow-hidden rounded-2xl bg-neutral-100">
                  <div className="aspect-[4/3]">
                    <img
                      src={image}
                      alt={`Interior ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-white text-sm font-medium">
                      Interior {index + 1}
                    </span>
                  </div>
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