import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";
import { Link } from "react-router-dom";

const categories = [
  { label: "Shirts", path: "/shirts", image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&q=80" },
  { label: "Pants", path: "/pants", image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4647?w=600&q=80" },
  { label: "Combos", path: "/combos", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80" },
];

const Home = () => {
  return (
    <>
      <Hero />

      {/* Category Tiles */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <p className="text-[#C49A6C] uppercase tracking-[0.3em] text-xs font-semibold mb-3 text-center">
          Browse by Category
        </p>
        <h2 className="font-heading text-4xl text-center text-[#1A1A1A] mb-12">
          Shop the Collection
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.label}
              to={cat.path}
              className="group relative rounded-2xl overflow-hidden h-72 block"
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-end p-6">
                <div>
                  <h3 className="font-heading text-white text-3xl">{cat.label}</h3>
                  <span className="text-[#C49A6C] text-xs uppercase tracking-widest font-medium mt-1 inline-block">
                    Shop Now →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <p className="text-[#C49A6C] uppercase tracking-[0.3em] text-xs font-semibold mb-3 text-center">
          Fresh Picks
        </p>
        <h2 className="font-heading text-4xl text-center text-[#1A1A1A] mb-12">
          New Arrivals
        </h2>
        <ProductGrid products={products.slice(0, 8)} />
      </section>
    </>
  );
};

export default Home;
