import Icon1 from "/assets/icons/icon1.png";
import Icon2 from "/assets/icons/icon2.png";
import Icon3 from "/assets/icons/icon3.png";
import BgImage from "/assets/images/featurebg.png"; 

const FeaturesSection = () => {
  const features = [
    {
      icon: Icon1,
      title: "SUPER QUALITY FOOD",
      desc: "A team of dreamers and doers building unique interactive music and art.",
    },
    {
      icon: Icon2,
      title: "FRESH & HEALTHY",
      desc: "Delivering fresh and hygienic meals prepared with love and care.",
    },
    {
      icon: Icon3,
      title: "FAST DELIVERY",
      desc: "Quick and reliable delivery to keep your cravings satisfied on time.",
    },
    {
      icon: Icon1,
      title: "EXPERIENCED CHEFS",
      desc: "Passionate chefs crafting delicious flavors in every dish served.",
    },
  ];

  return (
    <section
      className="relative bg-cover bg-center mx-16 mt-10 py-20 px-6 bg-[#212121] rounded-3xl"
      style={{
        backgroundImage: `url(${BgImage})`,
      }}
    >
      <div className="absolute inset-0 "></div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center text-white">
        {features.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-4  rounded-2xl p-6"
          >
            <img src={item.icon} alt={item.title} className="w-16 h-16" />
            <h3 className="text-xl font-bold uppercase tracking-wide">
              {item.title}
            </h3>
            <p className="text-sm text-gray-200">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
