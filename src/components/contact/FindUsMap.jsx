import { motion } from "framer-motion";

const FindUsMap = () => {
  return (
    <section className="py-16 px-6 md:px-12 flex flex-col items-center">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Find Us on Google Maps
      </motion.h2>

      <motion.div
        className="w-full max-w-6xl h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-lg"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
      >
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d42111.090530413036!2d74.17853803058496!3d31.46661655019355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3918fe0b957c5a59%3A0xab0e804aaf9b7f71!2sPark%20View%20City%20Lahore%20Park%20View%2C%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1761663471002!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </motion.div>
    </section>
  );
};

export default FindUsMap;
