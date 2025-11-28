import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center animate-fade-in">
        <h1 className="text-8xl md:text-9xl font-extralight text-black mb-6 tracking-tight">404</h1>
        <p className="text-xl text-black/70 mb-8">Oops! Page not found</p>
        <a href="/" className="inline-block px-8 py-4 bg-black text-white hover:bg-black/90 transition-all duration-300 border-2 border-black font-medium">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
