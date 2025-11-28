const Footer = () => {
  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Studio Info */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-light mb-8 tracking-tight">Landmark Chennai</h3>
            <p className="text-white/80 mb-6 leading-relaxed max-w-md text-base">
              We are constructors. We have built <span className="font-medium text-white">50+ commercial buildings</span> and{" "}
              <span className="font-medium text-white">200+ houses</span> in and across Tamil Nadu.
            </p>
            <p className="text-white/80 mb-8 leading-relaxed max-w-md text-base">
              We provide <span className="font-medium text-white">free consultancy</span>. Our experts will come to you and provide guidance on your next dream project.
            </p>
            <div className="space-y-2 text-sm text-white/70">
              <p>282, CHT road Avadi, Chennai 600054</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest mb-8 text-white/60">Contact</h4>
            <div className="space-y-4">
              <a 
                href="tel:7550000805" 
                className="block text-lg font-medium text-white hover:text-white/80 transition-colors duration-300"
              >
                7550000805
              </a>
            </div>
          </div>

          {/* Follow */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest mb-8 text-white/60">Follow</h4>
            <div className="space-y-4">
              <a 
                href="#" 
                className="block text-sm text-white/80 hover:text-white transition-colors duration-300"
              >
                Instagram
              </a>
              <a 
                href="#" 
                className="block text-sm text-white/80 hover:text-white transition-colors duration-300"
              >
                LinkedIn
              </a>
              <a 
                href="#" 
                className="block text-sm text-white/80 hover:text-white transition-colors duration-300"
              >
                Behance
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <p className="text-sm text-white/60 mb-4 md:mb-0">
            © 2025 Landmark Chennai. All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            Website designed by mockello
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;