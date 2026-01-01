import { NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    navigation: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
      { name: "Projects", href: "/projects" },
      { name: "Contact", href: "/contact" },
    ],
    social: [
      { name: "Instagram", href: "#" },
      { name: "LinkedIn", href: "#" },
      { name: "Facebook", href: "#" },
    ],
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 sm:py-16 md:py-20 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 lg:gap-8">
            {/* Brand & Description - Full width on mobile */}
            <div className="col-span-2 md:col-span-4 lg:col-span-5 mb-4 md:mb-0">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight mb-4 sm:mb-6">
                Landmark<span className="font-light ml-1">Chennai</span>
              </h3>
              <p className="text-white/60 leading-relaxed mb-6 sm:mb-8 max-w-md text-sm sm:text-base">
                We have built <span className="text-white font-medium">50+ commercial buildings</span> and <span className="text-white font-medium">200+ houses</span> across Tamil Nadu.
              </p>
              <a
                href="tel:7550000805"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
              >
                <span className="text-xl sm:text-2xl font-light tracking-wide">755 000 0805</span>
              </a>
            </div>

            {/* Navigation Links */}
            <div className="col-span-1 lg:col-span-2 lg:col-start-8">
              <h4 className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-white/40 mb-4 sm:mb-6">
                Navigation
              </h4>
              <ul className="space-y-2.5 sm:space-y-4">
                {links.navigation.map((link) => (
                  <li key={link.name}>
                    <NavLink
                      to={link.href}
                      className="text-white/70 hover:text-white transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div className="col-span-1 lg:col-span-2">
              <h4 className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-white/40 mb-4 sm:mb-6">
                Connect
              </h4>
              <ul className="space-y-2.5 sm:space-y-4">
                {links.social.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors duration-300 text-sm group"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Address - Full width on smallest mobile, side by side with social on larger */}
            <div className="col-span-2 md:col-span-1 lg:col-span-2 mt-4 md:mt-0">
              <h4 className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-white/40 mb-4 sm:mb-6">
                Location
              </h4>
              <address className="not-italic text-sm text-white/60 leading-relaxed">
                282, CHT Road<br />
                Avadi, Chennai<br />
                Tamil Nadu 600054
              </address>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-5 sm:py-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-white/40 text-center sm:text-left">
            © {currentYear} Landmark Chennai. All rights reserved.
          </p>
          <p className="text-[10px] sm:text-xs text-white/30">
            Crafted by <a href="#" className="hover:text-white/50 transition-colors">mockello</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;