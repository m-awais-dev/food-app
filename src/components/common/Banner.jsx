import { useLocation, useNavigate } from "react-router-dom";

const Banner = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPage =
    location.pathname === "/"
      ? "Home"
      : location.pathname.replace("/", "").charAt(0).toUpperCase() +
        location.pathname.slice(2);

  if (location.pathname === "/") return null;

  return (
    <section
      className="relative bg-center bg-no-repeat  flex flex-col items-center h-[40vh] justify-center text-white py-32"
      style={{ backgroundImage: "url('/assets/images/banner.jpg')" }}
    >
      <div className="absolute inset-0"></div>
      <div className="relative z-10 text-center">
        <h1 className="text-7xl font-bold mb-4">{currentPage}</h1>
        <p className="text-2xl mt-8 flex items-center justify-center gap-2">
          <span
            onClick={() => navigate("/")}
            className="cursor-pointer text-primary transition"
          >
            HomePage
          </span>
          <span className="text-[#ffb937] mx-2">&gt;</span>
          <span className="text-primary">{currentPage}</span>
        </p>
      </div>
    </section>
  );
};

export default Banner;
