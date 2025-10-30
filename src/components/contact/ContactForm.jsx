import { motion } from "framer-motion";

const ContactForm = () => {
  return (
    <section className="py-16 px-6 md:px-12 flex justify-center">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-lg p-8 md:p-12">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Get in Touch
        </motion.h2>
        <form className="space-y-6">
          <div className="relative">
            <input
              type="text"
              id="name"
              required
              className="peer w-full border-b-2 border-gray-300 text-gray-900 bg-transparent py-3 placeholder-transparent focus:outline-none focus:border-primary"
              placeholder="Your Name"
            />
            <label
              htmlFor="name"
              className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-primary"
            >
              Your Name
            </label>
          </div>
          <div className="relative">
            <input
              type="email"
              id="email"
              required
              className="peer w-full border-b-2 border-gray-300 text-gray-900 bg-transparent py-3 placeholder-transparent focus:outline-none focus:border-primary"
              placeholder="Your Email"
            />
            <label
              htmlFor="email"
              className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-primary"
            >
              Your Email
            </label>
          </div>
          <div className="relative">
            <input
              type="text"
              id="subject"
              className="peer w-full border-b-2 border-gray-300 text-gray-900 bg-transparent py-3 placeholder-transparent focus:outline-none focus:border-primary"
              placeholder="Subject"
            />
            <label
              htmlFor="subject"
              className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-primary"
            >
              Subject
            </label>
          </div>
          <div className="relative">
            <textarea
              id="message"
              rows="5"
              required
              className="peer w-full border-b-2 border-gray-300 text-gray-900 bg-transparent py-3 placeholder-transparent focus:outline-none focus:border-primary resize-none"
              placeholder="Your Message"
            ></textarea>
            <label
              htmlFor="message"
              className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-primary"
            >
              Your Message
            </label>
          </div>

          <motion.button
            type="submit"
            className="w-full bg-primary cursor-pointer font-semibold py-3 rounded-full shadow-md hover:bg-[#f9c800] transition duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Send Message
          </motion.button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
