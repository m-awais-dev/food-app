import React, { useState } from "react";
import { motion } from "framer-motion";
import { useCartDispatch } from "../../context/CartContext";
import OrderModal from "./OrderModal";

const MenuCard = ({ item }) => {
  const dispatch = useCartDispatch();
  const [showModal, setShowModal] = useState(false);

  const handleAdd = () => {
    setShowModal(true);
  };

  const handleAddToCart = (selectedOptions) => {
    const payload = {
      id: item.id,
      name: item.name,
      price: item.sale_price,
      image: item.image ? `https://backend.mykaptaan.com${item.image}` : null,
      ...selectedOptions,
    };

    dispatch({ type: "ADD_ITEM", payload });
    setShowModal(false);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-t-full rounded-b-3xl shadow-md overflow-hidden flex flex-col transition-transform hover:-translate-y-2 hover:shadow-xl duration-300"
      >
        <div className="w-full h-40 sm:h-48 md:h-52 overflow-hidden">
          <img
            src={
              item.image
                ? `https://backend.mykaptaan.com${item.image}`
                : "/assets/images/no-image.png"
            }
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-5 flex flex-col flex-grow justify-between">
          <div className="text-center">
            <h4 className="font-semibold text-lg sm:text-xl text-gray-900 mb-3">
              {item.name}
            </h4>

            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-primary border-1.5"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-black text-white px-4 py-1 rounded-full font-semibold text-sm sm:text-base">
                  Rs. {item.sale_price}
                </span>
              </div>
            </div>

            {item.is_toping === 1 && (
              <p className="text-primary font-medium mb-2">
                Topping available +Rs. {item.toping_price}
              </p>
            )}

            <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
              {item.description || "Freshly prepared with the best ingredients."}
            </p>
          </div>

          <button
            onClick={handleAdd}
            className="mt-5 bg-primary text-white py-2.5 rounded-full font-semibold text-sm sm:text-base flex cursor-pointer items-center justify-center gap-2 hover:bg-primary/90 transition-all duration-300"
          >
            Order Now
          </button>
        </div>
      </motion.div>

      {showModal && (
        <OrderModal
          item={item}
          onClose={() => setShowModal(false)}
          onAddToCart={handleAddToCart}
        />
      )}
    </>
  );
};

export default MenuCard;
