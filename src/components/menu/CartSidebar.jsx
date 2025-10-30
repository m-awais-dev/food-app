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
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 border-b pb-2">
              <img
                src={item.image || "/assets/images/no-image.png"}
                alt={item.name}
                className="w-12 h-12 object-cover rounded"
              />

              <div className="flex-1">
                <div className="font-medium text-sm">{item.name}</div>
                <div className="text-xs text-gray-500">Rs. {item.price}</div>
              </div>

              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2">
                  <RiDeleteBin5Line
                    onClick={() =>
                      dispatch({ type: "REMOVE", payload: item.id })
                    }
                    className="text-primary cursor-pointer w-5 h-5 mt-1"
                  />
                  <button
                    onClick={() =>
                      dispatch({ type: "DECREMENT", payload: item.id })
                    }
                    className="px-2 py-1 border rounded"
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() =>
                      dispatch({ type: "INCREMENT", payload: item.id })
                    }
                    className="px-2 py-1 border rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 pt-3">
        <div className="flex justify-between font-bold text-base mb-2">
          <span>Total</span>
          <span>Rs. {total}</span>
        </div>
      </div>

      {/* Simple static form (no functions or logic) */}
      <form className="mt-2 p-3 rounded-lg space-y-3">
        <h5 className="font-semibold text-gray-700 mb-2">Delivery Details</h5>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />

        <input
          type="text"
          placeholder="City"
          className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />

        <input
          type="text"
          placeholder="Postal Code"
          className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />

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
