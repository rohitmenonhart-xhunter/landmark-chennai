import { Box, Video, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Box,
    title: "3D Rendering",
    description: "Photorealistic architectural visualizations that bring your vision to life before construction begins.",
    tag: "Visualization",
  },
  {
    icon: Video,
    title: "3D Walkthrough",
    description: "Immersive virtual tours allowing you to experience every corner of your future space.",
    tag: "Experience",
  },
];

const RecordsSection = () => {
  return (
    <section id="services" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 md:mb-20">
          <span className="pill text-[10px] sm:text-xs">Services</span>
          <h2 className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight">
            Exclusive <span className="font-semibold">Services</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-black/60 max-w-xl mx-auto font-light leading-relaxed px-2">
            Premium visualization services to help you experience your project before it's built.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group card-modern p-6 sm:p-8 md:p-10 cursor-pointer active:scale-[0.98] transition-transform"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5 sm:mb-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-black flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <service.icon size={20} className="text-white sm:w-6 sm:h-6" />
                </div>
                <span className="text-[10px] sm:text-xs font-medium tracking-wider uppercase text-black/40 px-2.5 sm:px-3 py-1 bg-black/5 rounded-full">
                  {service.tag}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-black mb-3 sm:mb-4 tracking-tight">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-black/60 leading-relaxed mb-6 sm:mb-8">
                {service.description}
              </p>

              {/* Link */}
              <div className="flex items-center gap-2 text-black/60 group-hover:text-black transition-colors">
                <span className="text-sm font-medium">Learn more</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 md:mt-20 text-center">
          <p className="text-black/50 text-sm mb-3 sm:mb-4">Need something custom?</p>
          <a
            href="tel:7550000805"
            className="inline-flex items-center gap-2 text-black font-medium hover:gap-3 transition-all text-base sm:text-lg"
          >
            <span>Let's discuss your project</span>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default RecordsSection;