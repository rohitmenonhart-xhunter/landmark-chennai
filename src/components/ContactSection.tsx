import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20 animate-slide-up">
          <div className="inline-block px-4 py-2 mb-6 text-xs font-medium tracking-widest uppercase text-black/60 border border-black/20 rounded-full">
            Contact Us
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-black mb-8 tracking-tight">
            Get In <span className="font-medium">Touch</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Main Contact Info */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-black rounded-full mb-8">
              <Phone className="w-10 h-10 text-white" />
            </div>
            <a 
              href="tel:7550000805" 
              className="text-4xl md:text-5xl font-light text-black hover:text-black/80 transition-colors duration-300 block mb-12 tracking-tight"
            >
              7550000805
            </a>
            <p className="text-sm text-black/50 mb-12">Call us for free consultancy</p>
          </div>

          {/* Company Info */}
          <div className="space-y-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-black text-white p-12 border-2 border-black">
              <h3 className="text-2xl font-light mb-6 tracking-tight">We Are Constructors</h3>
              <p className="text-lg text-white/90 leading-relaxed mb-8">
                We have built <span className="font-medium">50+ commercial buildings</span> and{" "}
                <span className="font-medium">200+ houses</span> in and across Tamil Nadu.
              </p>
            </div>

            <div className="bg-white border-2 border-black p-12">
              <h3 className="text-2xl font-light mb-6 tracking-tight text-black">Free Consultancy</h3>
              <p className="text-lg text-black/80 leading-relaxed mb-8">
                We provide <span className="font-medium">free consultancy</span>. Try reaching out to{" "}
                <a href="tel:7550000805" className="font-medium text-black underline hover:text-black/80">
                  7550000805
                </a>
                . Our experts will come to you and provide guidance on your next dream project.
              </p>
              <Button 
                asChild
                className="bg-black text-white hover:bg-black/90 px-10 py-6 text-base font-medium rounded-none border-2 border-black"
              >
                <a href="tel:7550000805">Call Now</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

