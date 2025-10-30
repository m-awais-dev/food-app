import AboutOurFood from "../components/common/AboutOurFood";
import Hero from "../components/common/Hero";
import Testimonials from "../components/common/Testimonials";
import TodaySpecial from "../components/common/TodaySpecial";
import Welcome from "../components/common/Welcome";
import FeaturesSection from "../components/home/FeaturesSection";


const Home = () => {
  return (
    <>
    <Hero />
    <Welcome />
    <FeaturesSection />
    <AboutOurFood />
    <TodaySpecial />
    <Testimonials />
    </>
  );
};

export default Home;
