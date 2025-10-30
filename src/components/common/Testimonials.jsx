import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Piter Bowman",
    designation: "Business CEO & Co Founder",
    review:
      "THANK YOU FOR DINNER LAST NIGHT. IT WAS AMAZING!! I HAVE TO SAY IT'S THE BEST MEAL I HAVE HAD IN QUITE SOME TIME. WILL DEFINITELY BE SEEING MORE NEXT YEAR.",
  },
  {
    name: "John Smith",
    designation: "Restaurant Manager",
    review:
      "The food was beyond expectations! Everything was cooked perfectly, the flavors were on point, and the presentation was beautiful.",
  },
  {
    name: "Emily Johnson",
    designation: "Chef Blogger",
    review:
      "Amazing experience! The attention to detail and the quality of the ingredients really made every dish stand out.",
  },
];

const Testimonials = () => {
  return (
    <section className="relative bg-[#f4f1ea] py-36 flex flex-col items-center justify-center">
      <div className="relative w-full max-w-5xl text-center px-6">
        <Swiper
          modules={[Navigation]}
          slidesPerView={1}
          loop={true}
          navigation={{
            nextEl: ".swiper-next-btn",
            prevEl: ".swiper-prev-btn",
          }}
          className="overflow-hidden"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <motion.div
                className="flex flex-col items-center justify-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2">
                  {t.name}
                </h3>
                <p className="text-gray-600 text-base mb-6">{t.designation}</p>
                <p className="text-2xl md:text-3xl italic leading-snug max-w-4xl mb-6">
                  {t.review}
                </p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={18} fill="#f39c12" stroke="#f39c12" />
                  ))}
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <button
          className="swiper-prev-btn absolute left-0 md:-left-20 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-[#f4ecf8] rounded-full shadow flex items-center justify-center hover:bg-[#7b47e3] hover:text-white transition-all"
          aria-label="Previous"
        >
          <ChevronLeft size={26} />
        </button>

        <button
          className="swiper-next-btn absolute right-0 md:-right-20 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-[#f4ecf8] rounded-full shadow flex items-center justify-center hover:bg-[#5c32b8] hover:text-white transition-all"
          aria-label="Next"
        >
          <ChevronRight size={26} />
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
