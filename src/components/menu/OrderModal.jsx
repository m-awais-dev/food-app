import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const OrderModal = ({ item, onClose, onAddToCart }) => {
  const [selectedFlavour, setSelectedFlavour] = useState("");
  const [extras, setExtras] = useState({
    ketchup: false,
    topping: false,
  });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  if (!item) return null;

  const handleAddClick = () => {
    const selectedOptions = {
      flavour: selectedFlavour || null,
      extras,
    };
    onAddToCart(selectedOptions);
    onClose();
  };
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        onClick={handleOverlayClick}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-7 relative overflow-y-auto max-h-[90vh]"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-4 text-black hover:text-primary cursor-pointer text-xl font-bold"
          >
            ✕
          </button>
          <img
            src={
              item.image
                ? `https://backend.mykaptaan.com${item.image}`
                : "/assets/images/no-image.png"
            }
            alt={item.name}
            className="w-full h-72 object-cover rounded-2xl mb-5"
          />
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              {item.name}
            </h2>
            <div className="flex items-center justify-center gap-3 my-6">
              <span className="flex-1 h-[2px] bg-gray-300"></span>
              <span className="bg-black text-white px-6 py-2 rounded-full font-semibold text-base shadow-sm">
                Rs. {item.sale_price}
              </span>
              <span className="flex-1 h-[2px] bg-gray-300"></span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              {item.description ||
                "Freshly prepared and served with premium ingredients."}
            </p>
          </div>
          {item.flavours && item.flavours.length > 0 && (
            <div className="mb-7">
              <label className="block font-semibold text-gray-800 mb-3">
                Choose Flavour
              </label>
              <div className="grid grid-cols-2 gap-3">
                {item.flavours.map((flavour) => (
                  <div
                    key={flavour.id}
                    onClick={() => setSelectedFlavour(flavour.name)}
                    className={`border rounded-xl p-3 flex flex-col items-center cursor-pointer transition-all ${
                      selectedFlavour === flavour.name
                        ? "border-primary ring-2 ring-primary/50 bg-primary/10"
                        : "border-gray-300 hover:border-primary/60"
                    }`}
                  >
                    <img
                      src={`https://backend.mykaptaan.com${flavour.image}`}
                      alt={flavour.name}
                      className="w-14 h-14 object-cover rounded-full mb-2"
                    />
                    <span className="text-sm font-medium text-gray-800">
                      {flavour.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="mb-8">
            <label className="block font-semibold text-gray-800 mb-3">
              Add Extras
            </label>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={extras.ketchup}
                  onChange={() =>
                    setExtras((prev) => ({ ...prev, ketchup: !prev.ketchup }))
                  }
                  className="accent-primary w-4 h-4"
                />
                <span className="text-gray-700 text-sm">Ketchup</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={extras.topping}
                  onChange={() =>
                    setExtras((prev) => ({ ...prev, topping: !prev.topping }))
                  }
                  className="accent-primary w-4 h-4"
                />
                <span className="text-gray-700 text-sm">Extra Topping</span>
              </label>
            </div>
          </div>
          <div className="flex justify-between gap-4 mt-5">
            <button
              onClick={onClose}
              className="w-1/2 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleAddClick}
              className="w-1/2 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all"
            >
              Add to Cart
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default OrderModal;
