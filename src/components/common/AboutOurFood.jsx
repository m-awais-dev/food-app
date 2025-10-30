import { motion } from "framer-motion";
import Burger from "/assets/images/burger.png";
import burgericon from "/assets/images/burgericon.png";
import about1 from "/assets/icons/about1.png";
import about2 from "/assets/icons/about2.png";

const AboutOurFood = () => {
  return (
    <section className="py-20 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="relative w-full md:w-1/2 flex justify-center"
      >
        <img
          src={Burger}
          alt="Burger"
          className="rounded-2xl w-[720px] h-auto object-cover"
        />
        <img
          src={burgericon}
          alt="Icon"
          className="absolute top-5 left-8 w-50 h-40 object-cover rounded-xl"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="absolute bottom-16 right-10 bg-primary text-white font-bold text-2xl rounded-xl -rotate-[30deg] w-[200px] h-[90px] flex items-center justify-center"
        >
          Since / 1985
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="w-full md:w-1/2 space-y-6"
      >
        <p className="text-primary font-semibold tracking-widest uppercase text-sm">
          About Our Food
        </p>

        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          Where Quality Meets Excellent Service.
        </h2>

        <p className="text-base md:text-lg leading-relaxed">
          It's the perfect dining experience where every dish is crafted with
          fresh, high-quality ingredients. Experience quick and efficient
          service that ensures your food is served fresh. It's the dining
          experience where every dish is crafted with fresh, high-quality
          ingredients.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
          <div className="flex items-start gap-4 group">
            <div className="p-3 rounded-full transition-all">
              <img
                src={about1}
                alt="Food Icon"
                className="w-24 h-24 object-contain pb-8"
              />
            </div>
            <div>
              <h4 className="font-semibold text-lg ">Super quality food</h4>
              <p className="text-sm">
                A team of dreamers and doers build unique interactive music and
                art.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div>
              <img
                src={about2}
                alt="Clock Icon"
                className="w-24 h-24 object-contain pb-8"
              />
            </div>
            <div>
              <h4 className="font-semibold text-lg ">Well reputation</h4>
              <p className="text-sm">
                A team of dreamers and doers build unique interactive music and
                art.
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-12 flex-wrap pt-6">
          <button className="bg-primary text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-black transition-all">
            MORE ABOUT US
          </button>
          <div>
            <h3 className="font-bold text-lg text-primary">BRENDON GARREY</h3>
            <p className="text-sm">
              Customer’s experience is our highest priority.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutOurFood;
