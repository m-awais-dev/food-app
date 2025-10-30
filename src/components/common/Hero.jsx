import { motion } from "framer-motion";
import { FaTruckFast } from "react-icons/fa6";
// import HeroBanner from "/assets/images/herobanner.png";

const Hero = () => {
  return (
    <>
      <section className="relative flex items-center justify-center h-[90vh] px-6 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/video/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/70"></div>

        <motion.div
          className="relative z-10 text-center max-w-xl px-4"
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-primary font-semibold uppercase tracking-wide text-[18px] mb-2"
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Crispy, Every Bite Taste
          </motion.p>

          <motion.h1
            className="text-[42px] md:text-[64px] font-extrabold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Awesome Fried <br /> Chicken
          </motion.h1>

          <motion.button
            className="bg-primary text-white flex items-center justify-center gap-2 px-6 py-3 rounded-md cursor-pointer mx-auto transition-all duration-500 hover:bg-[#ffb937]"
            initial={{ opacity: 0, y: 60 }}  // 👈 bottom to top
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <FaTruckFast size={22} />
            Get Started
          </motion.button>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
