import React from "react";
import { motion } from "framer-motion";

// Import your images
import Service1 from "/assets/images/service1.png";
import Service2 from "/assets/images/service2.png";
import Service3 from "/assets/images/service3.png";

const services = [
  {
    id: 1,
    image: Service1,
    title: "Fresh Ingredients",
    description:
      "We use only the freshest and highest quality ingredients in all our dishes.",
  },
  {
    id: 2,
    image: Service2,
    title: "Fast Delivery",
    description:
      "Enjoy hot and delicious food delivered to your doorstep in no time.",
  },
  {
    id: 3,
    image: Service3,
    title: "Authentic Taste",
    description:
      "Experience the true flavors crafted with passion by our expert chefs.",
  },
];

const HowWeServe = () => {
  return (
    <section className="bg-[#f4f1ea] py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16">
          How We Serve
        </h2>

        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="group flex flex-col items-center text-center transition-all duration-300 w-full max-w-[340px]"
              initial={{ opacity: 0, y: -50 }} // 👈 from top to bottom
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <div>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-[280px] object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="text-2xl font-semibold text-gray-800 mt-6 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-gray-600 text-base mt-4 group-hover:text-primary transition-colors duration-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeServe;
