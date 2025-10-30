import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer className="bg-[#f4f1ea] py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          <div>
            <h3 className="mb-3 text-xl font-semibold text-gray-900">
              We believe it has the power to do amazing things.
            </h3>
            <p className="text-gray-700 text-lg">
              Interested in working with us?
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-lg">
              <li>
                <Link to="/" className="hover:text-primary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-primary transition">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition">
                  About Company
                </Link>
              </li>
              <li>
                <Link to="/branches" className="hover:text-primary transition">
                  Branches
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-1 text-xl">Contact Info</h4>
            <p className="text-gray-700">Address:</p>
            <p className="text-gray-700 mb-4">Lahore, Pakistan</p>
            <p className="mb-1 font-semibold">Hours:</p>
            <p>9.30am – 6.30pm</p>
            <p>Monday to Friday</p>
            <p className="font-semibold mt-4">24/7 Support Center</p>
          </div>
        </div>
      </footer>

      <div className="border-t border-gray-300 py-6 text-center bg-black text-white text-sm md:text-base">
        © Copyright{" "}
        <span className="text-primary">{new Date().getFullYear()}</span>. All
        Rights Reserved.
      </div>
    </>
  );
};

export default Footer;
