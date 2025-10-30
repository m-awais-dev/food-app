import React from "react";
import { useCart, useCartDispatch } from "../../context/CartContext";
import { RiDeleteBin5Line } from "react-icons/ri";

const CartSidebar = () => {
  const { items } = useCart() || { items: [] };
  const dispatch = useCartDispatch();

  const total = items.reduce(
    (sum, item) => sum + item.qty * Number(item.price || 0),
    0
  );

  return (
    <aside className="bg-white border rounded-xl p-4 shadow-lg w-full lg:w-100 flex flex-col">
      <h4 className="font-semibold mb-4 text-lg">Your Cart</h4>

      {items.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-gray-600">
          Cart is empty
        </div>
      ) : (
        <ul className="space-y-3 flex-1 pr-2 pb-3">
          {items.map((item) => {
            const basePrice = Number(item.sale_price || item.price || 0);
            const toppingPrice =
              item.is_toping && item.toping_price
                ? Number(item.toping_price)
                : 0;
            const finalPrice = basePrice + toppingPrice;

            return (
              <li
                key={item.id}
                className="flex items-center gap-3 border-b pb-2"
              >
                <img
                  src={item.image || "/assets/images/no-image.png"}
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded"
                />

                <div className="flex-1">
                  <div className="font-medium text-sm">{item.name}</div>

                  <div className="text-xs text-gray-500">
                    Rs. {basePrice}
                    {item.is_toping ? (
                      <span className="text-primary ml-1">
                        + Rs.{toppingPrice} (topping)
                      </span>
                    ) : null}
                  </div>

                  <div className="text-xs text-gray-700 mt-1">
                    Total: Rs. {finalPrice * item.qty}
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        dispatch({ type: "DECREMENT", payload: item.id })
                      }
                      className="px-2 py-1 border rounded hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="font-medium">{item.qty}</span>
                    <button
                      onClick={() =>
                        dispatch({ type: "INCREMENT", payload: item.id })
                      }
                      className="px-2 py-1 border rounded hover:bg-gray-100"
                    >
                      +
                    </button>
                    <RiDeleteBin5Line
                      onClick={() =>
                        dispatch({ type: "REMOVE", payload: item.id })
                      }
                      className="text-primary cursor-pointer w-5 h-5 ml-1"
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-3 pt-3 border-t">
        <div className="flex justify-between font-bold text-base mb-2">
          <span>Total</span>
          <span>Rs. {total}</span>
        </div>
      </div>

      {/* 🧾 Delivery Form */}
      <form className="mt-2 p-3 rounded-lg space-y-3">
        <h5 className="font-semibold text-gray-700 mb-2">Delivery Details</h5>

        {[
          "Full Name",
          "Phone Number",
          "Email Address",
          "City",
          "Postal Code",
        ].map((placeholder, i) => (
          <input
            key={i}
            type="text"
            placeholder={placeholder}
            className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        ))}

        <textarea
          placeholder="Full Delivery Address"
          rows={3}
          className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        ></textarea>

        <textarea
          placeholder="Delivery Instructions (optional)"
          rows={2}
          className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        ></textarea>

        <button
          type="button"
          className="w-full bg-primary cursor-pointer text-white py-2 rounded hover:bg-[#ffb937] duration-500 transition-all"
        >
          Confirm Order
        </button>
      </form>
    </aside>
  );
};

export default CartSidebar;
