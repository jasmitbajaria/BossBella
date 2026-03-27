import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white px-6 md:px-10 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="font-heading text-3xl mb-4">
              Boss<span className="text-[#C49A6C]">Bella</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Premium workwear designed for modern women who want to feel
              confident, stylish, and unstoppable every day.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-5">
              Shop
            </h3>
            <ul className="space-y-3">
              {["Shirts", "Pants", "Combos", "Cart"].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-gray-300 text-sm hover:text-[#C49A6C] transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-5">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p>
                📧{" "}
                <a href="mailto:support@bossbella.in" className="hover:text-[#C49A6C] transition-colors">
                  support@bossbella.in
                </a>
              </p>
              <p>📞 +91 98765 43210</p>
              <p>📍 Mumbai, Maharashtra, India</p>
            </div>
          </div>
        </div>

        {/* Divider + Copyright */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 BossBella. All rights reserved.</p>
          <p>Crafted with ♥ for the modern woman.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
