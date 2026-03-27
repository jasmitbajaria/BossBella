import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";

const PageBanner = ({ title, subtitle }) => (
  <div className="bg-[#F5F0EB] py-14 px-6 md:px-10 mb-14">
    <div className="max-w-7xl mx-auto">
      <p className="text-[#C49A6C] uppercase tracking-[0.3em] text-xs font-semibold mb-2">
        BossBella Collection
      </p>
      <h1 className="font-heading text-5xl text-[#1A1A1A]">{title}</h1>
      {subtitle && <p className="text-gray-500 mt-3 text-base">{subtitle}</p>}
    </div>
  </div>
);

const Shirts = () => {
  const shirts = products.filter((p) => p.category === "shirts");

  return (
    <>
      <PageBanner
        title="Shirts"
        subtitle="Refined silhouettes for the boardroom and beyond."
      />
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <ProductGrid products={shirts} />
      </div>
    </>
  );
};

export default Shirts;
