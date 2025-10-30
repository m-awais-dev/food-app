import { motion } from "framer-motion";
import TodaySpecialBg from "/assets/images/todayspecialbg.png";
import { FaTruckFast } from "react-icons/fa6";
import TodayBest from "/assets/images/todaybest.png";
import TodaySpecialImg from "/assets/images/todayspecial.png";
import CenterIcon from "/assets/icons/centericon.png";

const TodaySpecial = () => {
  return (
    <section className="relative bg-[#f4f1ea] py-16 flex justify-center items-center overflow-hidden">
      <div
        className="relative bg-cover bg-center p-8 w-full max-w-7xl flex h-[465px] flex-col md:flex-row items-center justify-between rounded-3xl"
        style={{
          backgroundImage: `url(${TodaySpecialBg})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <motion.div
          initial={{ x: -150, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center md:text-left text-white"
        >
          <h2 className="text-2xl md:text-4xl font-bold uppercase">
            Today’s
            <br /> <span className="text-6xl">Special</span>
          </h2>
          <h3 className="text-2xl md:text-4xl font-extrabold mt-2">
            BEEF <span className="text-primary">BURGER</span>
          </h3>
          <button className="bg-[#e53533] hover:bg-[#ffb937] text-white flex items-center justify-center md:justify-start gap-2 px-6 py-3 rounded-md cursor-pointer mx-auto md:mx-0 transition-all duration-800 ease-in-out mt-6">
            <FaTruckFast className="text-white" size={22} />
            Get Started
          </button>
        </motion.div>

        <motion.div
          initial={{ y: -80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex justify-center my-6 md:my-0"
        >
          <img
            src={CenterIcon}
            alt="Special Icon"
            className="w-20 md:w-24 h-auto object-contain"
          />
        </motion.div>

        <motion.div
          initial={{ x: 150, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-end gap-6 relative"
        >
          <img
            src={TodayBest}
            alt="Today Best"
            className="w-[260px] md:w-[260px] h-auto object-contain"
          />
          <img
            src={TodaySpecialImg}
            alt="Today Special Dish"
            className="w-[200px] md:w-[300px] h-auto object-contain translate-x-4"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default TodaySpecial;
