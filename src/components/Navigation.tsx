import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-black/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-semibold tracking-tight text-black">Landmark Chennai</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-10">
              <NavLink to="/" className={({ isActive }) =>
                `text-sm font-medium transition-all duration-300 tracking-wide ${isActive ? "text-black border-b-2 border-black pb-1" : "text-black/60 hover:text-black"}`
              }>
                Home
              </NavLink>
              <NavLink to="/about" className={({ isActive }) =>
                `text-sm font-medium transition-all duration-300 tracking-wide ${isActive ? "text-black border-b-2 border-black pb-1" : "text-black/60 hover:text-black"}`
              }>
                About
              </NavLink>
              <a href="/projects" className="text-sm font-medium transition-all duration-300 tracking-wide text-black/60 hover:text-black">
                Projects
              </a>
              <NavLink to="/contact" className={({ isActive }) =>
                `text-sm font-medium transition-all duration-300 tracking-wide ${isActive ? "text-black border-b-2 border-black pb-1" : "text-black/60 hover:text-black"}`
              }>
                Contact
              </NavLink>

          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-black/10">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-3 text-base font-medium text-black/70 hover:text-black hover:bg-black/5 transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;