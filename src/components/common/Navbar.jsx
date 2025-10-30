import { useState } from "react";
import { GiHamburgerMenu, GiAlarmClock, GiPhone } from "react-icons/gi";
import { IoClose, IoLocationOutline, IoMailOpenOutline } from "react-icons/io5";
import { Link, useLocation } from "react-router-dom";
import logo from "/assets/images/logo.png";

const Navbar = () => {
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false);
  const [isBrandInfoOpen, setIsBrandInfoOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "About", path: "/about" },
    { name: "Branches", path: "/branches" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-35 h-18 object-cover" />
        </div>

        
        <nav className="hidden md:flex gap-8 font-semibold relative">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative pb-1 transition-all duration-300 ${
                  isActive
                    ? "text-[#e53533]"
                    : "text-gray-800 hover:text-[#e53533]"
                } group`}
              >
                {link.name}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-[#e53533] transition-all duration-500 ease-in-out ${
                    isActive
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <button className="bg-black text-white px-4 py-2 rounded-md cursor-pointer hover:bg-primary duration-700 ease-in-out transition">
            Order Now
          </button>
          <button
            onClick={() => setIsBrandInfoOpen(true)}
            className="hidden md:block p-2"
          >
            <GiHamburgerMenu size={30} className="cursor-pointer" />
          </button>
          <button
            className="md:hidden p-2"
            onClick={() => setIsNavMenuOpen(true)}
          >
            <GiHamburgerMenu size={30} className="cursor-pointer" />
          </button>
        </div>
      </div>


      <div
        className={`fixed top-0 right-0 h-full w-100 bg-white shadow-2xl z-50 p-8 flex flex-col justify-between transform transition-transform duration-500 ease-in-out border-l-2 border-primary ${
          isBrandInfoOpen ? "translate-x-0" : "translate-x-full"
        } hidden md:flex`}
      >
        <div>
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <img src={logo} alt="Logo" className="w-35 h-18 object-cover" />
            <button
              onClick={() => setIsBrandInfoOpen(false)}
              className="p-2 bg-black text-white rounded-full cursor-pointer"
            >
              <IoClose size={25} />
            </button>
          </div>

          <p className="text-gray-600 leading-relaxed">
            This involves interactions between a business and its customers.
            It's about meeting customers' needs and resolving their problems.
            Effective customer service is crucial.
          </p>

          <div className="mt-6 space-y-3 text-gray-700">
            <h3 className="font-semibold text-lg mb-2">Contact Info</h3>

            <div className="flex items-center gap-3">
              <GiPhone size={18} className="text-[#e53533]" />
              <p>+92 300 1234567</p>
            </div>

            <div className="flex items-center gap-3">
              <IoMailOpenOutline size={18} className="text-[#e53533]" />
              <p>info@stonebakepizza.com</p>
            </div>

            <div className="flex items-center gap-3">
              <IoLocationOutline size={18} className="text-[#e53533]" />
              <p>Main Boulevard, Lahore, Pakistan</p>
            </div>

            <div className="flex items-center gap-3">
              <GiAlarmClock size={18} className="text-[#e53533]" />
              <p>Mon–Fri, 09am – 05pm</p>
            </div>

            <button className="bg-black cursor-pointer text-white px-10 py-4 mt-4 hover:bg-primary transition-all duration-700 ease-in-out rounded-md">
              Order Now
            </button>
          </div>
        </div>
      </div>

      {isBrandInfoOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:block hidden"
          onClick={() => setIsBrandInfoOpen(false)}
        ></div>
      )}

    
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 p-6 transform transition-transform duration-500 ease-in-out ${
          isNavMenuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button
            onClick={() => setIsNavMenuOpen(false)}
            className="p-2 bg-black text-white rounded-full cursor-pointer"
          >
            <IoClose size={25} />
          </button>
        </div>

        <ul className="flex flex-col gap-6 text-gray-700">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsNavMenuOpen(false)}
              className="hover:text-[#e53533] text-lg transition"
            >
              {link.name}
            </Link>
          ))}
        </ul>
      </div>

      
      {isNavMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsNavMenuOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Navbar;
