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

      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-6 lg:px-8 mb-24">
          <div className="text-center animate-slide-up">
            <span className="pill">About Us</span>
            <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-light text-black tracking-tight">
              About <span className="font-semibold">Landmark</span>
            </h1>
          </div>
        </section>

        {/* Intro Text */}
        <section className="max-w-4xl mx-auto px-6 lg:px-8 mb-24">
          <p className="text-xl md:text-2xl text-black/70 font-light leading-relaxed text-center animate-fade-in">
            Landmark Chennai is a forward-thinking construction company dedicated to creating
            spaces that harmoniously blend innovation, sustainability, and human experience.
            Founded with a vision to transform the built environment, we approach each project
            as an opportunity to push boundaries while respecting context and tradition.
          </p>
        </section>

        {/* Philosophy & Team Grid */}
        <section className="max-w-6xl mx-auto px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Philosophy Card */}
            <div className="card-modern p-10 md:p-12 animate-scale-in">
              <h2 className="text-2xl md:text-3xl font-medium text-black mb-6 tracking-tight">
                Our Philosophy
              </h2>
              <p className="text-black/60 leading-relaxed">
                We believe architecture should serve both function and inspiration. Our designs
                emerge from a deep understanding of our clients' needs, site context, and
                environmental responsibility. Every project is an exploration of space, light,
                and materials, crafted to create meaningful experiences.
              </p>
            </div>

            {/* Team Card */}
            <div className="card-modern p-10 md:p-12 animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-2xl md:text-3xl font-medium text-black mb-6 tracking-tight">
                Our Team
              </h2>
              <p className="text-black/60 leading-relaxed">
                Our diverse team brings together expertise in architecture, urban planning,
                interior design, and sustainable technologies. We foster a collaborative
                environment where creativity thrives and innovation is constant.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-6xl mx-auto px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-black text-white p-10 md:p-14 rounded-3xl animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-xl font-medium text-white/80 mb-4 tracking-tight">Experience</h3>
              <p className="text-4xl md:text-5xl font-semibold text-white mb-4">14+ Years</p>
              <p className="text-white/60 leading-relaxed">
                Over a decade of experience in architectural design. Our portfolio
                spans residential, commercial, and cultural projects across Tamil Nadu.
              </p>
            </div>

            <div className="bg-neutral-50 p-10 md:p-14 rounded-3xl animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-xl font-medium text-black/60 mb-4 tracking-tight">Our Approach</h3>
              <p className="text-4xl md:text-5xl font-semibold text-black mb-4">250+ Projects</p>
              <p className="text-black/60 leading-relaxed">
                We combine traditional architectural principles with cutting-edge
                technology and sustainable practices to create future-proof designs.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light text-black tracking-tight animate-slide-up">
              Our <span className="font-semibold">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group p-8 rounded-2xl border border-black/5 hover:border-black/20 hover:bg-black/[0.02] transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-semibold text-black mb-3">{value.title}</h3>
                <p className="text-sm text-black/60 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '0.5s' }}>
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