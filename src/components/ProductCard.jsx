import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-400 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden h-72 bg-[#F5F0EB]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
        />
        {/* Quick-add overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-heading text-base font-semibold text-[#1A1A1A] mb-1 leading-snug">
          {product.name}
        </h3>
        <p className="text-[#C49A6C] font-semibold text-sm mb-4">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-auto w-full bg-[#1A1A1A] text-white text-xs tracking-widest uppercase py-2.5 rounded-lg hover:bg-[#C49A6C] transition-colors duration-300 font-medium"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
