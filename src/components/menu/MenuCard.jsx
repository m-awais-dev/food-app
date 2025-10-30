import React from "react";
import { motion } from "framer-motion";
import { useCartDispatch } from "../../context/CartContext";

const MenuCard = ({ item }) => {
  const dispatch = useCartDispatch();

  const handleAdd = () => {
    const payload = {
      id: item.id,
      name: item.name,
      price: item.sale_price,
      image: item.image ? `https://backend.mykaptaan.com${item.image}` : null,
    };
    dispatch({ type: "ADD_ITEM", payload });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-primary/10 rounded-2xl shadow-md overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image */}
      <div className="w-full h-56 overflow-hidden">
        <img
          src={
            item.image
              ? `https://backend.mykaptaan.com${item.image}`
              : "/assets/images/no-image.png"
          }
          alt={item.name}
          className="w-full h-full object-cover rounded-t-2xl"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-lg">{item.name}</h4>
            <span className="font-bold text-base">
              Rs. {item.sale_price}
            </span>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2">
            {item.description || "Freshly prepared with the best ingredients."}
          </p>
        </div>

        {/* Button */}
        <button
          onClick={handleAdd}
          className="mt-4 bg-primary text-white py-2 rounded-full font-semibold flex cursor-pointer items-center justify-center gap-2 hover:bg-primary/90 transition-all"
        >
          Order Now
        </button>
      </div>
    </motion.div>
  );
};

export default MenuCard;
