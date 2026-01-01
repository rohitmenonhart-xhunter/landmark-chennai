import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowUpRight } from "lucide-react";

const values = [
  { title: "Innovation", description: "Pushing boundaries while maintaining functionality" },
  { title: "Sustainability", description: "Eco-friendly solutions in every project" },
  { title: "Collaboration", description: "Working closely with clients and stakeholders" },
  { title: "Quality", description: "Highest standards in design and execution" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="pt-24 sm:pt-32 pb-12 sm:pb-20">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-24">
          <div className="text-center">
            <span className="pill text-[10px] sm:text-xs">About Us</span>
            <h1 className="mt-6 sm:mt-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-black tracking-tight">
              About <span className="font-semibold">Landmark</span>
            </h1>
          </div>
        </section>

        {/* Intro Text */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-24">
          <p className="text-lg sm:text-xl md:text-2xl text-black/70 font-light leading-relaxed text-center">
            Landmark Chennai is a forward-thinking construction company dedicated to creating
            spaces that harmoniously blend innovation, sustainability, and human experience.
          </p>
        </section>

        {/* Philosophy & Team Grid */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Philosophy Card */}
            <div className="card-modern p-6 sm:p-10 md:p-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-black mb-4 sm:mb-6 tracking-tight">
                Our Philosophy
              </h2>
              <p className="text-sm sm:text-base text-black/60 leading-relaxed">
                We believe architecture should serve both function and inspiration. Our designs
                emerge from a deep understanding of our clients' needs, site context, and
                environmental responsibility.
              </p>
            </div>

            {/* Team Card */}
            <div className="card-modern p-6 sm:p-10 md:p-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-black mb-4 sm:mb-6 tracking-tight">
                Our Team
              </h2>
              <p className="text-sm sm:text-base text-black/60 leading-relaxed">
                Our diverse team brings together expertise in architecture, urban planning,
                interior design, and sustainable technologies. We foster a collaborative
                environment where creativity thrives.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-black text-white p-6 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl">
              <h3 className="text-lg sm:text-xl font-medium text-white/80 mb-3 sm:mb-4 tracking-tight">Experience</h3>
              <p className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-3 sm:mb-4">14+ Years</p>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Our portfolio spans residential, commercial, and cultural projects across Tamil Nadu.
              </p>
            </div>

            <div className="bg-neutral-50 p-6 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl">
              <h3 className="text-lg sm:text-xl font-medium text-black/60 mb-3 sm:mb-4 tracking-tight">Our Approach</h3>
              <p className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black mb-3 sm:mb-4">250+ Projects</p>
              <p className="text-sm sm:text-base text-black/60 leading-relaxed">
                Combining traditional principles with cutting-edge technology.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-black tracking-tight">
              Our <span className="font-semibold">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border border-black/5 hover:border-black/20 hover:bg-black/[0.02] transition-all duration-300"
              >
                <h3 className="text-sm sm:text-base md:text-lg font-semibold text-black mb-2 sm:mb-3">{value.title}</h3>
                <p className="text-xs sm:text-sm text-black/60 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-10 sm:mt-16">
            <a
              href="/projects"
              className="inline-flex items-center gap-2 text-black font-medium hover:gap-3 transition-all"
            >
              <span>View our projects</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;