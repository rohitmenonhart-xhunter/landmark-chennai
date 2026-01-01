import { Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-neutral-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="pill text-[10px] sm:text-xs">Contact</span>
          <h2 className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight">
            Let's <span className="font-semibold">Talk</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-black/60 max-w-md mx-auto font-light leading-relaxed px-2">
            Ready to start your project? We offer free consultancy.
          </p>
        </div>

        {/* Main Contact Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-14 shadow-xl shadow-black/5">
            {/* Phone Icon */}
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black flex items-center justify-center animate-pulse-soft">
                <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
            </div>

            {/* Phone Number */}
            <a
              href="tel:7550000805"
              className="block text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight hover:text-black/70 transition-colors duration-300 mb-3 sm:mb-4"
            >
              755 000 0805
            </a>

            <p className="text-center text-black/50 text-xs sm:text-sm mb-8 sm:mb-10">
              Call us for free consultancy
            </p>

            {/* CTA Button */}
            <div className="flex justify-center">
              <Button
                asChild
                size="lg"
                className="bg-black text-white hover:bg-black/90 px-8 sm:px-10 py-5 sm:py-6 text-sm sm:text-base font-medium rounded-full btn-modern shadow-lg w-full sm:w-auto"
              >
                <a href="tel:7550000805">Call Now</a>
              </Button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 sm:gap-4 my-8 sm:my-10">
              <div className="flex-1 h-px bg-black/10" />
              <span className="text-[10px] sm:text-xs font-medium tracking-wider uppercase text-black/30">or visit us</span>
              <div className="flex-1 h-px bg-black/10" />
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
              <div className="flex items-start gap-3 sm:gap-4 p-4 rounded-xl sm:rounded-2xl bg-neutral-50">
                <MapPin size={18} className="text-black/40 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-black mb-0.5 sm:mb-1">Our Office</p>
                  <p className="text-xs sm:text-sm text-black/60 leading-relaxed">
                    282, CHT Road, Avadi<br />Chennai 600054
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4 p-4 rounded-xl sm:rounded-2xl bg-neutral-50">
                <Clock size={18} className="text-black/40 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-black mb-0.5 sm:mb-1">Working Hours</p>
                  <p className="text-xs sm:text-sm text-black/60 leading-relaxed">
                    Mon - Sat: 9AM - 6PM<br />Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats below card */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 mt-6 sm:mt-10">
            <div className="text-center p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white">
              <div className="text-2xl sm:text-3xl font-semibold text-black mb-0.5 sm:mb-1">50+</div>
              <p className="text-xs sm:text-sm text-black/50">Commercial Buildings</p>
            </div>
            <div className="text-center p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white">
              <div className="text-2xl sm:text-3xl font-semibold text-black mb-0.5 sm:mb-1">200+</div>
              <p className="text-xs sm:text-sm text-black/50">Houses Built</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
