import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import PizzaImg from "/assets/images/pizza.webp"; 

const ContactInfo = () => {
  return (
    <section className="py-16 px-6 md:px-12 flex justify-center overflow-hidden relative">
      <div className="rounded-3xl max-w-6xl w-full flex flex-col md:flex-row items-center justify-between relative">
        
    
        <div className="w-full md:w-1/2 p-10 space-y-8 z-10">
          <div className="flex items-start gap-4">
            <div className="bg-primary rounded-full p-4 flex items-center justify-center">
              <FaEnvelope className="text-black text-xl" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 uppercase text-sm">
                CHAT TO US
              </h4>
              <p className="text-gray-600 text-sm">
                Our friendly team is here to help.
              </p>
              <p className="text-primary font-medium text-sm">hi@ourcompany.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-primary rounded-full p-4 flex items-center justify-center">
              <FaMapMarkerAlt className="text-black text-xl" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 uppercase text-sm">
                OFFICE
              </h4>
              <p className="text-gray-600 text-sm">
                Come say hello at our office HQ.
              </p>
              <p className="text-gray-600 text-sm leading-snug">
                121 Rock Street, 21 Avenue. <br />
                New York, NY 92103-9000
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-primary rounded-full p-4 flex items-center justify-center">
              <FaPhoneAlt className="text-black text-xl" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 uppercase text-sm">
                PHONE
              </h4>
              <p className="text-gray-600 text-sm">Mon–Fri from 8am to 5pm</p>
              <p className="text-primary font-medium text-sm">
                +1 (555) 000-000
              </p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex w-1/2 justify-center items-center relative">
          <motion.img
            src={PizzaImg}
            alt="Pizza"
            className="absolute w-100 opacity-90  right-0"
            initial={{ opacity: 0, x: 150 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.8 }}
          />
          <motion.img
            src={PizzaImg}
            alt="Pizza"
            className="absolute w-100 opacity-90  right-20"
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 2.2 }}
          />
          <motion.img
            src={PizzaImg}
            alt="Pizza"
            className="absolute w-100 opacity-90 right-40"
            initial={{ opacity: 0, x: 250 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 2.5 }}
          />
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
