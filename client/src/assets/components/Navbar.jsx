import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-600 border-b text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between py-5">
          <Link
            to="/"
            className="text-2xl font-bold text-white"
          >
            NextGen Softworks
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-4 md:mt-0">
            <Link
              to="/"
              className="hover:text-black transition"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="hover:text-black transition"
            >
              About
            </Link>

            <Link
              to="/services"
              className="hover:text-black transition"
            >
              Services
            </Link>

            <Link
              to="/portfolio"
              className="hover:text-black transition"
            >
              Portfolio
            </Link>

            <Link
              to="/contact"
              className="hover:text-black transition"
            >
              Contact
            </Link>

            <Link
              to="/booking"
              className="hover:text-black transition"
            >
              Booking
            </Link>

            <Link
              to="/quote"
              className="bg-black hover:bg-white hover:text-black px-5 py-2 rounded-lg font-medium transition"
            >
              Get Quote
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;