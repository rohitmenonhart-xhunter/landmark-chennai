import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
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

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'glass py-4 shadow-lg'
          : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <NavLink to="/" className="group">
            <h1 className={`text-xl md:text-2xl font-semibold tracking-tight transition-colors duration-300 ${scrolled ? 'text-black' : 'text-black'
              }`}>
              Landmark
              <span className="font-light ml-1">Chennai</span>
            </h1>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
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
              className="bg-black text-white hover:bg-black/90 px-6 py-2.5 text-sm font-medium rounded-full btn-modern"
            >
              <a href="tel:7550000805">Get in Touch</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-full hover:bg-black/5 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={24} className="text-black" />
            ) : (
              <Menu size={24} className="text-black" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${isOpen ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="glass rounded-2xl p-6 space-y-1">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) =>
                  `block px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 ${isActive
                    ? 'bg-black text-white'
                    : 'text-black/70 hover:text-black hover:bg-black/5'
                  }`
                }
                onClick={() => setIsOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4">
              <Button
                asChild
                className="w-full bg-black text-white hover:bg-black/90 py-3 text-base font-medium rounded-xl"
              >
                <a href="tel:7550000805">Get in Touch</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;