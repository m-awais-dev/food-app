import React from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";

// ✅ Fetch restaurant menu data
const fetchMenuData = async () => {
  const res = await fetch("https://backend.mykaptaan.com/api/restaurant/6");
  if (!res.ok) throw new Error("Failed to fetch menu data");
  const data = await res.json();
  return data?.record?.menus || [];
};

const MenuSection = () => {
  const {
    data: menus = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["menus"],
    queryFn: fetchMenuData,
  });

  if (isLoading)
    return (
      <section className="py-20 text-center">
        <p className="text-gray-500">Loading menu...</p>
      </section>
    );

  if (isError)
    return (
      <section className="py-20 text-center">
        <p className="text-red-500">
          Error: {error.message || "Something went wrong"}
        </p>
      </section>
    );

  return (
    <section className="bg-[#f4f1ea] py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-16"
        >
          Our <span className="text-primary">Menu</span>
        </motion.h2>

        {menus.length === 0 ? (
          <p className="text-gray-500">No menu items available.</p>
        ) : (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center">
            {menus.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 w-full max-w-[300px]"
              >
                <img
                  src={
                    item.image
                      ? `https://backend.mykaptaan.com${item.image}`
                      : "/assets/images/no-image.png"
                  }
                  alt={item.name}
                  className="w-full h-[220px] object-cover"
                />

                <div className="p-6 text-left">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {item.description || "No description available."}
                  </p>

                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-primary">
                      Rs. {item.sale_price}
                    </span>
                    <button className="bg-primary text-white px-4 py-2 text-sm rounded-md hover:bg-black transition-all">
                      Order Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;
