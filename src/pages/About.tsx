import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-white py-32 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20 animate-slide-up">
          <div className="inline-block px-4 py-2 mb-6 text-xs font-medium tracking-widest uppercase text-black/60 border border-black/20 rounded-full">
            About Us
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight text-black mb-8 tracking-tight">
            About <span className="font-medium">Landmark Chennai</span>
          </h1>
        </div>
        
        <div className="space-y-16">
          <div className="animate-fade-in">
            <p className="text-xl text-black/80 mb-8 leading-relaxed">
              Landmark Chennai is a forward-thinking architectural practice dedicated to creating
              spaces that harmoniously blend innovation, sustainability, and human experience.
              Founded with a vision to transform the built environment, we approach each project
              as an opportunity to push boundaries while respecting context and tradition.
            </p>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl md:text-4xl font-light text-black mt-16 mb-8 tracking-tight">Our Philosophy</h2>
            <p className="text-lg text-black/70 mb-6 leading-relaxed">
              We believe architecture should serve both function and inspiration. Our designs
              emerge from a deep understanding of our clients' needs, site context, and
              environmental responsibility. Every project is an exploration of space, light,
              and materials, crafted to create meaningful experiences.
            </p>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl md:text-4xl font-light text-black mt-16 mb-8 tracking-tight">Our Team</h2>
            <p className="text-lg text-black/70 mb-6 leading-relaxed">
              Our diverse team brings together expertise in architecture, urban planning,
              interior design, and sustainable technologies. We foster a collaborative
              environment where creativity thrives and innovation is constant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <div className="bg-black text-white p-10 border-2 border-black animate-scale-in">
              <h3 className="text-2xl font-light text-white mb-6 tracking-tight">Experience</h3>
              <p className="text-white/80 leading-relaxed">
                With over a decade of experience in architectural design, our portfolio
                spans residential, commercial, and cultural projects across the globe.
              </p>
            </div>

            <div className="bg-white border-2 border-black p-10 animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-light text-black mb-6 tracking-tight">Approach</h3>
              <p className="text-black/70 leading-relaxed">
                We combine traditional architectural principles with cutting-edge
                technology and sustainable practices to create future-proof designs.
              </p>
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-3xl md:text-4xl font-light text-black mt-16 mb-10 tracking-tight">Our Values</h2>
            <ul className="list-none space-y-6 text-black/70">
              <li className="flex items-start gap-4">
                <span className="font-medium text-black min-w-[120px]">Innovation:</span>
                <span>Pushing boundaries while maintaining functionality</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="font-medium text-black min-w-[120px]">Sustainability:</span>
                <span>Incorporating eco-friendly solutions in every project</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="font-medium text-black min-w-[120px]">Collaboration:</span>
                <span>Working closely with clients and stakeholders</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="font-medium text-black min-w-[120px]">Quality:</span>
                <span>Maintaining the highest standards in design and execution</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;