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
    <section id="projects" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <span className="pill text-[10px] sm:text-xs">Portfolio</span>
          <h2 className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight">
            Featured <span className="font-semibold">Projects</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-black/60 max-w-2xl mx-auto font-light leading-relaxed px-2">
            A curated selection of our architectural works spanning residential,
            commercial, and sustainable design.
          </p>
        </div>

        {/* Section 1: Elevations */}
        <div className="mb-16 sm:mb-20 md:mb-24">
          <div className="flex items-center justify-between mb-6 sm:mb-8 md:mb-10 px-1">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-black tracking-tight">
              Exterior <span className="font-medium">Elevations</span>
            </h3>
            <Button
              asChild
              variant="ghost"
              className="group text-black/60 hover:text-black hover:bg-transparent px-0 text-sm"
            >
              <a href="/projects" className="flex items-center gap-1 sm:gap-2">
                <span className="text-xs sm:text-sm font-medium">View All</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="relative overflow-hidden -mx-4 sm:mx-0 sm:mask-fade-x">
            <div className="flex animate-scroll-left hover:pause pl-4 sm:pl-0">
              {duplicatedElevations.map((image, index) => (
                <div
                  key={`elevation-${index}`}
                  className="flex-shrink-0 w-[280px] sm:w-[350px] md:w-[450px] lg:w-[550px] mr-3 sm:mr-4 md:mr-5"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl bg-black/5 group cursor-pointer">
                    <img
                      src={image}
                      alt={`Elevation ${(index % elevationImages.length) + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    {/* Hover Overlay - Only on desktop */}
                    <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="hidden sm:block absolute bottom-0 left-0 right-0 p-5 md:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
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
        <div className="flex items-center gap-4 sm:gap-6 my-12 sm:my-16 md:my-20 px-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
          <span className="text-[10px] sm:text-xs font-medium tracking-widest uppercase text-black/30">Interiors</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        </div>

        {/* Section 2: Interiors */}
        <div>
          <div className="flex items-center justify-between mb-6 sm:mb-8 md:mb-10 px-1">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-black tracking-tight">
              Our <span className="font-medium">Favorites</span>
            </h3>
            <Button
              asChild
              variant="ghost"
              className="group text-black/60 hover:text-black hover:bg-transparent px-0 text-sm"
            >
              <a href="/projects" className="flex items-center gap-1 sm:gap-2">
                <span className="text-xs sm:text-sm font-medium">Explore</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="relative overflow-hidden -mx-4 sm:mx-0 sm:mask-fade-x">
            <div className="flex animate-scroll-right hover:pause pl-4 sm:pl-0">
              {duplicatedInteriors.map((image, index) => (
                <div
                  key={`interior-${index}`}
                  className="flex-shrink-0 w-[280px] sm:w-[350px] md:w-[450px] lg:w-[550px] mr-3 sm:mr-4 md:mr-5"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl bg-black/5 group cursor-pointer">
                    <img
                      src={image}
                      alt={`Interior ${(index % interiorImages.length) + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    {/* Hover Overlay - Only on desktop */}
                    <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="hidden sm:block absolute bottom-0 left-0 right-0 p-5 md:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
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