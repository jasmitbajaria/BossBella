import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-[88vh] bg-[#F5F0EB] overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full bg-[#E8D5C4] opacity-60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[-60px] w-[300px] h-[300px] rounded-full bg-[#C49A6C] opacity-20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 min-h-[88vh] flex items-center">
        <div className="w-full grid md:grid-cols-2 gap-12 py-20 items-center">
          {/* Text */}
          <div>
            <p className="text-[#C49A6C] uppercase tracking-[0.3em] text-xs font-semibold mb-6">
              New Collection · 2026
            </p>
            <h1 className="font-heading text-5xl md:text-6xl leading-tight text-[#1A1A1A] mb-6">
              Power Dressing<br />for Modern<br />
              <span className="italic text-[#C49A6C]">Women</span>
            </h1>
            <p className="text-gray-500 text-lg mb-10 max-w-md leading-relaxed">
              Elegant workwear designed for confidence, comfort, and every boardroom moment.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                to="/shirts"
                className="bg-black text-white px-8 py-3.5 text-sm tracking-widest uppercase font-medium hover:bg-[#C49A6C] transition-colors duration-300 rounded-sm"
              >
                Shop Now
              </Link>
              <Link
                to="/combos"
                className="border border-black text-black px-8 py-3.5 text-sm tracking-widest uppercase font-medium hover:bg-black hover:text-white transition-colors duration-300 rounded-sm"
              >
                View Combos
              </Link>
            </div>
          </div>

          {/* Hero images */}
          <div className="hidden md:grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden h-80 mt-10 bg-[#E8D5C4]">
              <img
                src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80"
                alt="Fashion model in formal wear"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="rounded-xl overflow-hidden h-80 bg-[#E8D5C4]">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80"
                alt="Fashion model in elegant outfit"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
