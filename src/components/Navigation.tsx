import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
            ? 'glass py-3 md:py-4 shadow-lg'
            : 'bg-transparent py-4 md:py-6'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <NavLink to="/" className="group" onClick={() => setIsOpen(false)}>
              <h1 className={`text-lg sm:text-xl md:text-2xl font-semibold tracking-tight transition-colors duration-300`}>
                Landmark
                <span className="font-light ml-1">Chennai</span>
              </h1>
            </NavLink>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 xl:gap-10">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  className={({ isActive }) =>
                    `relative text-sm font-medium tracking-wide transition-all duration-300 hover-underline ${isActive
                      ? 'text-black'
                      : 'text-black/60 hover:text-black'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <Button
                asChild
                className="bg-black text-white hover:bg-black/90 px-5 xl:px-6 py-2.5 text-sm font-medium rounded-full btn-modern"
              >
                <a href="tel:7550000805">Get in Touch</a>
              </Button>
            </div>

            {/* Mobile: Phone + Menu */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href="tel:7550000805"
                className="p-2.5 rounded-full bg-black text-white hover:bg-black/90 transition-colors"
                aria-label="Call us"
              >
                <Phone size={18} />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 rounded-full hover:bg-black/5 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X size={22} className="text-black" />
                ) : (
                  <Menu size={22} className="text-black" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Full-screen Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-white lg:hidden transition-all duration-500 ease-out ${isOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible'
          }`}
      >
        <div className="flex flex-col h-full pt-24 pb-8 px-6">
          {/* Nav Links */}
          <div className="flex-1 flex flex-col justify-center space-y-2">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) =>
                  `text-3xl sm:text-4xl font-light tracking-tight py-3 transition-all duration-300 ${isActive
                    ? 'text-black font-medium'
                    : 'text-black/50 hover:text-black'
                  } ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`
                }
                style={{ transitionDelay: isOpen ? `${150 + index * 75}ms` : '0ms' }}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Bottom CTA */}
          <div
            className={`transition-all duration-500 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            style={{ transitionDelay: isOpen ? '450ms' : '0ms' }}
          >
            <div className="text-center mb-4">
              <p className="text-sm text-black/50 mb-2">Free Consultation</p>
              <a
                href="tel:7550000805"
                className="text-2xl font-light text-black tracking-wide"
              >
                755 000 0805
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;