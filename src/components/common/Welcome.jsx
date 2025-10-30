import { motion } from "framer-motion";
import leftImage from "/assets/images/leftimage.png";
import rightImage from "/assets/images/rightimage.png";

const Welcome = () => {
  return (
    <section className="relative bg-[#f4f1ea] py-24 overflow-hidden flex flex-col items-center justify-center">
      <div className="relative w-full max-w-5xl text-center px-6">
        {/* Side images for desktop only */}
        <motion.img
          src={leftImage}
          alt="Left Pizza"
          className="hidden lg:block absolute -left-40 top-1/2 -translate-y-1/2 w-[200px] xl:w-[260px]"
          initial={{ x: -150, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
        />
        <motion.img
          src={rightImage}
          alt="Right Pizza"
          className="hidden lg:block absolute -right-40 top-1/2 -translate-y-1/2 w-[200px] xl:w-[260px]"
          initial={{ x: 150, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Welcome to Stone Bake Pizza
          </h2>
          <p className="text-lg md:text-xl leading-relaxed">
            Founded in 1982 we bring pizza slice by slice to the next level!
            Unique branding and being in the pizza industry is the formula to
            our success. We do understand what people want and convert desires
            to unique experiences of taste. Freshness, originality, and quality
            are only a small part of our priorities. Affordable costs, located
            almost anywhere you go, amazing online operational system to order
            food in one click. Easy to navigate pre-order options and amazing
            options for corporate parties! At Pizza Time we care about you
            because you are the one who makes us special!
          </p>
        </div>

        {/* Bottom images for mobile & tablet */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-10 mt-16 lg:hidden">
          <motion.img
            src={leftImage}
            alt="Left Pizza"
            className="w-[200px] sm:w-[220px] md:w-[240px]"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          />
          <motion.img
            src={rightImage}
            alt="Right Pizza"
            className="w-[200px] sm:w-[220px] md:w-[240px]"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          />
        </div>
      </div>
    </section>
  );
};

export default Welcome;
