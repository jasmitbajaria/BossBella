import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);

  return (
    <>
      {/* Banner */}
      <div className="bg-[#F5F0EB] py-14 px-6 md:px-10 mb-14">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#C49A6C] uppercase tracking-[0.3em] text-xs font-semibold mb-2">
            Your Selection
          </p>
          <h1 className="font-heading text-5xl text-[#1A1A1A]">Shopping Cart</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-10 pb-24">
        {cart.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-gray-400 text-6xl mb-6">🛍️</p>
            <h2 className="font-heading text-3xl text-[#1A1A1A] mb-3">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
            <Link
              to="/"
              className="inline-block bg-black text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-[#C49A6C] transition-colors duration-300 rounded-sm"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-10">
            {/* Items */}
            <div className="md:col-span-2 space-y-5">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-5 border border-gray-100 rounded-2xl p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-xl flex-shrink-0 bg-[#F5F0EB]"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading text-base font-semibold text-[#1A1A1A]">
                        {item.name}
                      </h3>
                      <p className="text-[#C49A6C] text-sm font-semibold mt-1">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="self-start text-xs text-gray-400 hover:text-red-400 transition-colors mt-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-[#F5F0EB] rounded-2xl p-6 h-fit sticky top-24">
              <h2 className="font-heading text-2xl mb-6 text-[#1A1A1A]">Order Summary</h2>
              <div className="space-y-3 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal ({cart.length} item{cart.length > 1 ? "s" : ""})</span>
                  <span>₹{total.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold text-[#1A1A1A] text-base">
                  <span>Total</span>
                  <span>₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>
              <button className="w-full bg-black text-white py-3.5 text-sm tracking-widest uppercase rounded-lg hover:bg-[#C49A6C] transition-colors duration-300 font-medium mb-3">
                Checkout
              </button>
              <button
                onClick={clearCart}
                className="w-full text-xs text-gray-400 hover:text-red-400 transition-colors py-1"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
