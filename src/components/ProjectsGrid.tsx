import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    <section id="projects" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="pill animate-fade-in">Portfolio</span>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight animate-slide-up">
            Featured <span className="font-semibold">Projects</span>
          </h2>
          <p className="mt-6 text-lg text-black/60 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            A curated selection of our architectural works spanning residential,
            commercial, and sustainable design initiatives.
          </p>
        </div>

        {/* Section 1: Previous Project Images */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl md:text-3xl font-light text-black tracking-tight">
              Exterior <span className="font-medium">Elevations</span>
            </h3>
            <Button
              asChild
              variant="ghost"
              className="group text-black/60 hover:text-black hover:bg-transparent px-0"
            >
              <a href="/projects" className="flex items-center gap-2">
                <span className="text-sm font-medium">View All</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="relative overflow-hidden mask-fade-x">
            <div className="flex animate-scroll-left hover:pause">
              {duplicatedElevations.map((image, index) => (
                <div
                  key={`elevation-${index}`}
                  className="flex-shrink-0 w-[350px] md:w-[450px] lg:w-[550px] mr-5"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/5 group cursor-pointer">
                    <img
                      src={image}
                      alt={`Elevation ${(index % elevationImages.length) + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-white text-sm font-medium">
                        View Project
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-6 my-20">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
          <span className="text-xs font-medium tracking-widest uppercase text-black/30">Interiors</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        </div>

        {/* Section 2: Our Personal Favorites - Interiors */}
        <div>
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl md:text-3xl font-light text-black tracking-tight">
              Our Personal <span className="font-medium">Favorites</span>
            </h3>
            <Button
              asChild
              variant="ghost"
              className="group text-black/60 hover:text-black hover:bg-transparent px-0"
            >
              <a href="/projects" className="flex items-center gap-2">
                <span className="text-sm font-medium">Explore</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="relative overflow-hidden mask-fade-x">
            <div className="flex animate-scroll-right hover:pause">
              {duplicatedInteriors.map((image, index) => (
                <div
                  key={`interior-${index}`}
                  className="flex-shrink-0 w-[350px] md:w-[450px] lg:w-[550px] mr-5"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/5 group cursor-pointer">
                    <img
                      src={image}
                      alt={`Interior ${(index % interiorImages.length) + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-white text-sm font-medium">
                        View Project
                      </span>
                    </div>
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